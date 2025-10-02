import 'package:flutter/material.dart';
import 'package:shared_preferences.dart';
import 'package:google_sign_in/google_sign_in.dart';
import 'package:http/http.dart' as http;
import 'dart:convert';

class AuthProvider with ChangeNotifier {
  String? _token;
  bool get isAuthenticated => _token != null;

  Future<void> register(String email, String password) async {
    final response = await http.post(
      Uri.parse('http://localhost:8080/register'),
      headers: {'Content-Type': 'application/json'},
      body: json.encode({
        'email': email,
        'password': password,
      }),
    );

    if (response.statusCode != 201) {
      throw Exception(json.decode(response.body)['error']);
    }

    // After registration, login automatically
    await login(email, password);
  }

  Future<void> login(String email, String password) async {
    final response = await http.post(
      Uri.parse('http://localhost:8080/login'),
      headers: {'Content-Type': 'application/json'},
      body: json.encode({
        'email': email,
        'password': password,
      }),
    );

    if (response.statusCode != 200) {
      throw Exception(json.decode(response.body)['error']);
    }

    _token = json.decode(response.body)['token'];
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('token', _token!);
    notifyListeners();
  }

  Future<void> googleSignIn() async {
    final GoogleSignIn googleSignIn = GoogleSignIn();
    final GoogleSignInAccount? googleUser = await googleSignIn.signIn();

    if (googleUser == null) return;

    final GoogleSignInAuthentication googleAuth = await googleUser.authentication;

    // Send token to backend
    final response = await http.get(
      Uri.parse('http://localhost:8080/auth/google'),
      headers: {
        'Authorization': 'Bearer ${googleAuth.accessToken}',
      },
    );

    if (response.statusCode != 200) {
      throw Exception('Google sign in failed');
    }

    _token = json.decode(response.body)['token'];
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('token', _token!);
    notifyListeners();
  }

  Future<void> logout() async {
    _token = null;
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove('token');
    notifyListeners();
  }

  Future<void> tryAutoLogin() async {
    final prefs = await SharedPreferences.getInstance();
    if (!prefs.containsKey('token')) return;

    _token = prefs.getString('token');
    notifyListeners();
  }

  String? get token => _token;
}