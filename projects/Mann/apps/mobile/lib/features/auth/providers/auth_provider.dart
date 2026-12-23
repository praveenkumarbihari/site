import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/network/api_providers.dart';
import '../../../shared/models/user.dart';
import '../data/auth_repository.dart';

final authRepositoryProvider = Provider<AuthRepository>((ref) {
  return AuthRepository(
    ref.watch(apiClientProvider),
    ref.watch(tokenStorageProvider),
  );
});

class AuthState {
  const AuthState({this.user, this.isLoading = false});

  final AppUser? user;
  final bool isLoading;

  bool get isLoggedIn => user != null;

  AuthState copyWith({AppUser? user, bool? isLoading}) {
    return AuthState(
      user: user ?? this.user,
      isLoading: isLoading ?? this.isLoading,
    );
  }
}

class AuthController extends StateNotifier<AuthState> {
  AuthController(this._repo) : super(const AuthState(isLoading: true)) {
    _init();
  }

  final AuthRepository _repo;

  Future<void> _init() async {
    final user = await _repo.loadStoredUser();
    state = AuthState(user: user, isLoading: false);
  }

  Future<String?> sendOtp(String phone) => _repo.sendOtp(phone);

  Future<void> verifyOtp(String phone, String otp) async {
    state = state.copyWith(isLoading: true);
    try {
      final user = await _repo.verifyOtp(phone, otp);
      state = AuthState(user: user, isLoading: false);
    } catch (e) {
      state = state.copyWith(isLoading: false);
      rethrow;
    }
  }

  Future<void> logout() async {
    await _repo.logout();
    state = const AuthState(isLoading: false);
  }
}

final authControllerProvider =
    StateNotifierProvider<AuthController, AuthState>((ref) {
  return AuthController(ref.watch(authRepositoryProvider));
});
