import 'package:dio/dio.dart';
import '../config/app_config.dart';
import '../storage/token_storage.dart';

class ApiClient {
  ApiClient(this._tokenStorage) {
    _dio = Dio(BaseOptions(
      baseUrl: AppConfig.apiBaseUrl,
      connectTimeout: const Duration(seconds: 10),
      receiveTimeout: const Duration(seconds: 30),
      headers: {'Accept': 'application/json', 'Content-Type': 'application/json'},
    ));

    _dio.interceptors.add(InterceptorsWrapper(
      onRequest: (options, handler) async {
        final token = await _tokenStorage.getToken();
        if (token != null) {
          options.headers['Authorization'] = 'Bearer $token';
        }
        handler.next(options);
      },
    ));
  }

  final TokenStorage _tokenStorage;
  late final Dio _dio;

  Dio get dio => _dio;

  Future<Map<String, dynamic>> get(
    String path, {
    Map<String, dynamic>? queryParameters,
  }) async {
    final response = await _dio.get<Map<String, dynamic>>(
      path,
      queryParameters: queryParameters,
    );
    return response.data ?? {};
  }

  Future<Map<String, dynamic>> post(String path, {Map<String, dynamic>? data}) async {
    final response = await _dio.post<Map<String, dynamic>>(path, data: data);
    return response.data ?? {};
  }

  void _throwIfError(Map<String, dynamic> json) {
    if (json['success'] != true) {
      throw Exception(json['error']?['message'] ?? 'Request failed');
    }
  }

  Future<Map<String, dynamic>> getData(String path) async {
    final json = await get(path);
    _throwIfError(json);
    return json['data'] as Map<String, dynamic>? ?? {};
  }

  Future<List<dynamic>> getList(String path) async {
    final json = await get(path);
    _throwIfError(json);
    return json['data'] as List<dynamic>? ?? [];
  }

  Future<Map<String, dynamic>> postData(String path, {Map<String, dynamic>? data}) async {
    final json = await post(path, data: data);
    _throwIfError(json);
    return json['data'] as Map<String, dynamic>? ?? {};
  }
}
