import 'dart:convert';

import '../../../core/network/api_client.dart';
import '../../../core/storage/token_storage.dart';
import '../../../shared/models/user.dart';

class AuthRepository {
  AuthRepository(this._api, this._storage);

  final ApiClient _api;
  final TokenStorage _storage;

  Future<String?> sendOtp(String phone) async {
    final data = await _api.postData('/auth/otp/send', data: {'phone': phone});
    return data['demoHint'] as String?;
  }

  Future<AppUser> verifyOtp(String phone, String otp) async {
    final data = await _api.postData('/auth/otp/verify', data: {
      'phone': phone,
      'otp': otp,
    });

    final token = data['token'] as String;
    final userJson = data['user'] as Map<String, dynamic>;
    final user = AppUser.fromJson(userJson);

    await _storage.saveToken(token);
    await _storage.saveUserJson(jsonEncode(userJson));

    return user;
  }

  Future<AppUser?> loadStoredUser() async {
    final token = await _storage.getToken();
    final userJson = await _storage.getUserJson();
    if (token == null || userJson == null) return null;

    try {
      return AppUser.fromJson(jsonDecode(userJson) as Map<String, dynamic>);
    } catch (_) {
      return null;
    }
  }

  Future<void> logout() => _storage.clear();
}
