import '../../../core/network/api_client.dart';
import '../../../shared/models/home_section.dart';
import '../../../shared/models/track.dart';

class TrackRepository {
  TrackRepository(this._api);

  final ApiClient _api;

  Future<List<Track>> getAllTracks({int limit = 50, int offset = 0}) async {
    final response = await _api.get('/tracks', queryParameters: {
      'limit': limit,
      'offset': offset,
    });
    if (response['success'] != true) {
      throw Exception(response['error']?['message'] ?? 'Failed to load tracks');
    }
    final list = response['data'] as List<dynamic>? ?? [];
    return list.map((e) => Track.fromJson(e as Map<String, dynamic>)).toList();
  }

  Future<List<HomeSection>> getHomeFeed() async {
    final response = await _api.get('/home');
    if (response['success'] != true) {
      throw Exception(response['error']?['message'] ?? 'Failed to load home feed');
    }
    final data = response['data'] as Map<String, dynamic>? ?? {};
    final sectionsJson = data['sections'] as List<dynamic>? ?? [];
    return sectionsJson
        .map((e) => HomeSection.fromJson(e as Map<String, dynamic>))
        .toList();
  }

  Future<Track> getTrack(String id) async {
    final response = await _api.get('/tracks/$id');
    if (response['success'] != true) {
      throw Exception(response['error']?['message'] ?? 'Track not found');
    }
    return Track.fromJson(response['data'] as Map<String, dynamic>);
  }

  Future<void> recordListenEvent({
    required String trackId,
    required int durationPlayedSeconds,
    required double completionPercentage,
  }) async {
    try {
      await _api.post('/listen-events', data: {
        'trackId': trackId,
        'durationPlayedSeconds': durationPlayedSeconds,
        'completionPercentage': completionPercentage,
      });
    } catch (_) {
      // Non-blocking analytics
    }
  }
}
