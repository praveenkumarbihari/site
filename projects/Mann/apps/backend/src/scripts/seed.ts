import { prisma } from '../lib/prisma';
import { putObject, ensureStorageReady } from '../lib/storage';
import { ensureAdminUser, ensureDemoListener } from '../services/auth.service';
import { TrackStatus, UserRole } from '../lib/constants';
import { config } from '../config';

const SAMPLE_MP3_URL =
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';

const DEMO_TRACKS = [
  { title: 'Midnight Drive', genre: 'Indie Pop', language: 'Hindi' },
  { title: 'City Lights', genre: 'Electronic', language: 'English' },
  { title: 'Monsoon Dreams', genre: 'Indie', language: 'Hindi' },
  { title: 'Late Night Lo-fi', genre: 'Lo-fi', language: 'English' },
  { title: 'Rising Sun', genre: 'Hip-Hop', language: 'Hindi' },
];

async function downloadSample(): Promise<Buffer> {
  const res = await fetch(SAMPLE_MP3_URL);
  if (!res.ok) throw new Error(`Failed to download sample MP3: ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

async function main() {
  await ensureStorageReady();

  const admin = await ensureAdminUser();
  console.log(`Admin: ${admin.email} (password: ${config.adminPassword})`);

  const demo = await ensureDemoListener();
  console.log(`Demo listener: ${demo.phone} (OTP: ${config.demoOtp})`);

  console.log('Downloading sample audio...');
  const audioBuffer = await downloadSample();

  let user = await prisma.user.findUnique({ where: { email: 'arjun@demo.mann' } });
  if (!user) {
    user = await prisma.user.create({
      data: {
        email: 'arjun@demo.mann',
        phone: '9000000002',
        name: 'Arjun Demo',
        passwordHash: 'demo-not-for-production',
        role: UserRole.ARTIST,
        preferredLanguages: JSON.stringify(['Hindi', 'English']),
        preferredGenres: JSON.stringify(['Indie Pop']),
      },
    });
  }

  let artist = await prisma.artist.findUnique({ where: { userId: user.id } });
  if (!artist) {
    artist = await prisma.artist.create({
      data: {
        userId: user.id,
        artistName: 'Arjun',
        bio: 'Independent artist from Delhi. Indie pop & lo-fi.',
        genres: JSON.stringify(['Indie Pop', 'Lo-fi']),
        languages: JSON.stringify(['Hindi', 'English']),
        location: 'Delhi, India',
      },
    });
  }

  console.log(`Artist: ${artist.artistName} (${artist.id})`);

  for (const demo of DEMO_TRACKS) {
    const existing = await prisma.track.findFirst({
      where: { artistId: artist.id, title: demo.title },
    });
    if (existing) {
      console.log(`  skip: ${demo.title}`);
      continue;
    }

    const track = await prisma.track.create({
      data: {
        artistId: artist.id,
        title: demo.title,
        genre: demo.genre,
        language: demo.language,
        creationType: 'HUMAN',
        rightsDeclaration: true,
        durationSeconds: 300,
        audioStorageKey: 'pending',
        status: TrackStatus.DRAFT,
      },
    });

    const storageKey = `audio/${artist.id}/${track.id}.mp3`;
    await putObject(storageKey, audioBuffer, 'audio/mpeg');

    await prisma.track.update({
      where: { id: track.id },
      data: {
        audioStorageKey: storageKey,
        status: TrackStatus.PUBLISHED,
        publishedAt: new Date(),
      },
    });

    console.log(`  created: ${demo.title} (${track.id})`);
  }

  console.log('Seed complete.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
