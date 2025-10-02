class AppConstants {
  static const String apiBaseUrl = 'http://localhost:8080';
  
  static const Map<String, String> endpoints = {
    'login': '/login',
    'register': '/register',
    'googleAuth': '/auth/google',
    'transactions': '/transactions',
    'reports': '/reports',
  };

  static const Map<String, String> transactionTypes = {
    'income': 'income',
    'expense': 'expense',
  };
}

class AppColors {
  static const primaryColor = 0xFF2196F3;
  static const errorColor = 0xFFE57373;
  static const successColor = 0xFF81C784;
}

class AppStrings {
  static const appName = 'Finance Manager';
  static const login = 'Login';
  static const register = 'Register';
  static const email = 'Email';
  static const password = 'Password';
  static const transactions = 'Transactions';
  static const reports = 'Reports';
  static const addTransaction = 'Add Transaction';
  static const amount = 'Amount';
  static const description = 'Description';
  static const type = 'Type';
  static const income = 'Income';
  static const expense = 'Expense';
}