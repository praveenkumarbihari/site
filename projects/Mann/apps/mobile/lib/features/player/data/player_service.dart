import 'package:just_audio/just_audio.dart';
import '../../../shared/models/track.dart';

class PlayerService {
  PlayerService() : _player = AudioPlayer();

  final AudioPlayer _player;
  Track? _currentTrack;

  Track? get currentTrack => _currentTrack;
  Stream<Duration> get positionStream => _player.positionStream;
  Stream<Duration?> get durationStream => _player.durationStream;
  Stream<PlayerState> get playerStateStream => _player.playerStateStream;
  bool get isPlaying => _player.playing;

  Future<void> loadTrack(Track track) async {
    _currentTrack = track;
    await _player.setUrl(track.streamUrl);
  }

  Future<void> play() => _player.play();
  Future<void> pause() => _player.pause();
  Future<void> togglePlayPause() => isPlaying ? pause() : play();
  Future<void> seek(Duration position) => _player.seek(position);

  Future<void> dispose() => _player.dispose();
}
