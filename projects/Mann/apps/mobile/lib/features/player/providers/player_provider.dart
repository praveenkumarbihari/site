import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:just_audio/just_audio.dart';
import '../../../shared/models/track.dart';
import '../../home/data/track_repository.dart';
import '../../home/providers/home_provider.dart';
import '../data/player_service.dart';

final playerServiceProvider = Provider<PlayerService>((ref) {
  final service = PlayerService();
  ref.onDispose(() => service.dispose());
  return service;
});

class PlayerState {
  const PlayerState({
    this.track,
    this.isPlaying = false,
    this.position = Duration.zero,
    this.duration = Duration.zero,
    this.isLoading = false,
    this.error,
  });

  final Track? track;
  final bool isPlaying;
  final Duration position;
  final Duration duration;
  final bool isLoading;
  final String? error;

  PlayerState copyWith({
    Track? track,
    bool? isPlaying,
    Duration? position,
    Duration? duration,
    bool? isLoading,
    String? error,
  }) {
    return PlayerState(
      track: track ?? this.track,
      isPlaying: isPlaying ?? this.isPlaying,
      position: position ?? this.position,
      duration: duration ?? this.duration,
      isLoading: isLoading ?? this.isLoading,
      error: error,
    );
  }
}

class PlayerController extends StateNotifier<PlayerState> {
  PlayerController(this._service, this._repository) : super(const PlayerState()) {
    _service.positionStream.listen((pos) {
      state = state.copyWith(position: pos);
      _maybeRecordListen(pos);
    });
    _service.durationStream.listen((dur) {
      if (dur != null) state = state.copyWith(duration: dur);
    });
    _service.playerStateStream.listen((ps) {
      state = state.copyWith(
        isPlaying: ps.playing,
        isLoading: ps.processingState == ProcessingState.loading ||
            ps.processingState == ProcessingState.buffering,
      );
    });
  }

  final PlayerService _service;
  final TrackRepository _repository;
  bool _listenRecorded = false;

  Future<void> playTrack(Track track) async {
    try {
      state = state.copyWith(isLoading: true, error: null, track: track);
      _listenRecorded = false;
      await _service.loadTrack(track);
      await _service.play();
    } catch (e) {
      state = state.copyWith(isLoading: false, error: e.toString());
    }
  }

  Future<void> togglePlayPause() => _service.togglePlayPause();
  Future<void> seek(Duration position) => _service.seek(position);

  void _maybeRecordListen(Duration position) {
    final track = state.track;
    if (track == null || _listenRecorded) return;

    final total = state.duration.inSeconds;
    if (total <= 0) return;

    final completion = position.inSeconds / total;
    if (completion >= 0.8 || position.inSeconds >= 30) {
      _listenRecorded = true;
      _repository.recordListenEvent(
        trackId: track.id,
        durationPlayedSeconds: position.inSeconds,
        completionPercentage: completion.clamp(0, 1),
      );
    }
  }
}

final playerControllerProvider =
    StateNotifierProvider<PlayerController, PlayerState>((ref) {
  return PlayerController(
    ref.watch(playerServiceProvider),
    ref.watch(trackRepositoryProvider),
  );
});
