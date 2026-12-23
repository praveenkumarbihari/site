class AppConfig {
  static const String appName = 'Mann';
  static const String tagline = 'Music is free. Artists aren\'t.';

  /// Backend API — override for staging/production builds.
  /// Android emulator: http://10.0.2.2:4000/api/v1
  /// iOS simulator: http://localhost:4000/api/v1
  static const String apiBaseUrl = String.fromEnvironment(
    'API_BASE_URL',
    defaultValue: 'http://10.0.2.2:4000/api/v1',
  );
}
