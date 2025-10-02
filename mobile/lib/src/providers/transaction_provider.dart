import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'dart:convert';
import '../models/transaction.dart';
import '../models/report.dart';

class TransactionProvider with ChangeNotifier {
  List<Transaction> _transactions = [];
  Report? _report;

  List<Transaction> get transactions => [..._transactions];
  Report? get report => _report;

  Future<void> fetchTransactions() async {
    final response = await http.get(
      Uri.parse('http://localhost:8080/transactions'),
      headers: {
        'Authorization': 'Bearer $token', // Get token from AuthProvider
      },
    );

    if (response.statusCode == 200) {
      final List<dynamic> transactionData = json.decode(response.body)['transactions'];
      _transactions = transactionData
          .map((item) => Transaction.fromJson(item))
          .toList();
      notifyListeners();
    } else {
      throw Exception('Failed to load transactions');
    }
  }

  Future<void> addTransaction(Transaction transaction) async {
    final response = await http.post(
      Uri.parse('http://localhost:8080/transactions'),
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer $token',
      },
      body: json.encode(transaction.toJson()),
    );

    if (response.statusCode == 201) {
      await fetchTransactions();
      await fetchReport();
    } else {
      throw Exception('Failed to add transaction');
    }
  }

  Future<void> deleteTransaction(int id) async {
    final response = await http.delete(
      Uri.parse('http://localhost:8080/transactions/$id'),
      headers: {
        'Authorization': 'Bearer $token',
      },
    );

    if (response.statusCode == 200) {
      await fetchTransactions();
      await fetchReport();
    } else {
      throw Exception('Failed to delete transaction');
    }
  }

  Future<void> fetchReport() async {
    final response = await http.get(
      Uri.parse('http://localhost:8080/reports'),
      headers: {
        'Authorization': 'Bearer $token',
      },
    );

    if (response.statusCode == 200) {
      _report = Report.fromJson(json.decode(response.body)['report']);
      notifyListeners();
    } else {
      throw Exception('Failed to load report');
    }
  }

  // TODO: Get token from AuthProvider
  String get token => '';
}