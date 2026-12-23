import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../home/providers/home_provider.dart';
import '../../../shared/models/track.dart';

final allTracksProvider = FutureProvider<List<Track>>((ref) async {
  return ref.watch(trackRepositoryProvider).getAllTracks();
});
