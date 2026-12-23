import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:mann/main.dart';

void main() {
  testWidgets('App launches onboarding', (WidgetTester tester) async {
    await tester.pumpWidget(const ProviderScope(child: MannApp()));
    await tester.pumpAndSettle();

    expect(find.text('Get started'), findsOneWidget);
  });
}
