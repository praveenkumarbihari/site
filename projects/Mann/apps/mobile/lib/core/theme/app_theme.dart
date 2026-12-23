import 'package:flutter/material.dart';

class AppTheme {
  static const _orange = Color(0xFFE8652A);
  static const _magenta = Color(0xFFD946A8);
  static const _background = Color(0xFF08080C);
  static const _surface = Color(0xFF12121A);
  static const _card = Color(0xFF16161F);

  static ThemeData get dark {
    return ThemeData(
      useMaterial3: true,
      brightness: Brightness.dark,
      scaffoldBackgroundColor: _background,
      colorScheme: const ColorScheme.dark(
        primary: _orange,
        secondary: _magenta,
        surface: _surface,
      ),
      appBarTheme: const AppBarTheme(
        backgroundColor: _background,
        elevation: 0,
        centerTitle: false,
      ),
      cardTheme: CardThemeData(
        color: _card,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
      ),
      filledButtonTheme: FilledButtonThemeData(
        style: FilledButton.styleFrom(
          backgroundColor: _orange,
          foregroundColor: Colors.white,
        ),
      ),
      sliderTheme: const SliderThemeData(
        activeTrackColor: _orange,
        thumbColor: _orange,
        inactiveTrackColor: Colors.white24,
      ),
    );
  }
}
