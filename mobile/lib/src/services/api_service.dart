class ApiService {
  static const String baseUrl = 'http://localhost:8080';

  static Map<String, String> _getHeaders(String? token) {
    return {
      'Content-Type': 'application/json',
      if (token != null) 'Authorization': 'Bearer $token',
    };
  }

  // Auth endpoints
  static Future<dynamic> register(String email, String password) async {
    final response = await http.post(
      Uri.parse('$baseUrl/register'),
      headers: _getHeaders(null),
      body: jsonEncode({
        'email': email,
        'password': password,
      }),
    );
    return _handleResponse(response);
  }

  static Future<dynamic> login(String email, String password) async {
    final response = await http.post(
      Uri.parse('$baseUrl/login'),
      headers: _getHeaders(null),
      body: jsonEncode({
        'email': email,
        'password': password,
      }),
    );
    return _handleResponse(response);
  }

  // Transaction endpoints
  static Future<List<Transaction>> getTransactions(String token) async {
    final response = await http.get(
      Uri.parse('$baseUrl/transactions'),
      headers: _getHeaders(token),
    );
    final data = _handleResponse(response);
    return (data['transactions'] as List)
        .map((json) => Transaction.fromJson(json))
        .toList();
  }

  static Future<dynamic> createTransaction(
    String token,
    Transaction transaction,
  ) async {
    final response = await http.post(
      Uri.parse('$baseUrl/transactions'),
      headers: _getHeaders(token),
      body: jsonEncode(transaction.toJson()),
    );
    return _handleResponse(response);
  }

  static Future<dynamic> deleteTransaction(String token, int id) async {
    final response = await http.delete(
      Uri.parse('$baseUrl/transactions/$id'),
      headers: _getHeaders(token),
    );
    return _handleResponse(response);
  }

  // Report endpoints
  static Future<Report> getReport(String token) async {
    final response = await http.get(
      Uri.parse('$baseUrl/reports'),
      headers: _getHeaders(token),
    );
    final data = _handleResponse(response);
    return Report.fromJson(data['report']);
  }

  static dynamic _handleResponse(http.Response response) {
    if (response.statusCode >= 200 && response.statusCode < 300) {
      return jsonDecode(response.body);
    } else {
      final error = jsonDecode(response.body);
      throw Exception(error['error'] ?? 'Something went wrong');
    }
  }
}