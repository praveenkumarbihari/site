import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/network/api_providers.dart';
import '../../../shared/models/home_section.dart';
import '../data/track_repository.dart';

final trackRepositoryProvider = Provider<TrackRepository>((ref) {
  return TrackRepository(ref.watch(apiClientProvider));
});

final homeFeedProvider = FutureProvider<List<HomeSection>>((ref) async {
  return ref.watch(trackRepositoryProvider).getHomeFeed();
});
