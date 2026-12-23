import '../../core/config/app_config.dart';

/// Mirrors @mann/shared TrackDto — keep in sync with docs/api-spec.md
class Track {
  const Track({
    required this.id,
    required this.artistId,
    required this.title,
    required this.artistName,
    required this.artworkUrl,
    required this.genre,
    required this.language,
    required this.durationSeconds,
    required this.creationType,
    required this.publishedAt,
  });

  final String id;
  final String artistId;
  final String title;
  final String artistName;
  final String artworkUrl;
  final String genre;
  final String language;
  final int durationSeconds;
  final String creationType;
  final String publishedAt;

  String get streamUrl => '${AppConfig.apiBaseUrl}/tracks/$id/stream';

  factory Track.fromJson(Map<String, dynamic> json) {
    return Track(
      id: json['id'] as String,
      artistId: json['artistId'] as String,
      title: json['title'] as String,
      artistName: json['artistName'] as String? ?? '',
      artworkUrl: json['artworkUrl'] as String? ?? '',
      genre: json['genre'] as String,
      language: json['language'] as String,
      durationSeconds: json['durationSeconds'] as int? ?? 0,
      creationType: json['creationType'] as String? ?? 'HUMAN',
      publishedAt: json['publishedAt'] as String? ?? '',
    );
  }
}
