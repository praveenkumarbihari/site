import 'track.dart';

class HomeSection {
  const HomeSection({
    required this.id,
    required this.title,
    required this.items,
  });

  final String id;
  final String title;
  final List<Track> items;

  factory HomeSection.fromJson(Map<String, dynamic> json) {
    final itemsJson = json['items'] as List<dynamic>? ?? [];
    return HomeSection(
      id: json['id'] as String? ?? '',
      title: json['title'] as String? ?? '',
      items: itemsJson
          .map((e) => Track.fromJson(e as Map<String, dynamic>))
          .toList(),
    );
  }
}
