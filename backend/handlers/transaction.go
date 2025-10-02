package handlers

import (
	"database/sql"
	"net/http"
	"strconv"

	"finance-app/models"

	"github.com/gin-gonic/gin"
)

type TransactionHandler struct {
	db *sql.DB
}

func NewTransactionHandler(db *sql.DB) *TransactionHandler {
	return &TransactionHandler{db: db}
}

func (h *TransactionHandler) Create(c *gin.Context) {
	var req models.TransactionRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Get user ID from context (set by auth middleware)
	userID := c.GetInt64("user_id")

	// Create transaction
	result, err := h.db.Exec(`
		INSERT INTO transactions (user_id, amount, type, description)
		VALUES (?, ?, ?, ?)
	`, userID, req.Amount, req.Type, req.Description)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create transaction"})
		return
	}

	id, _ := result.LastInsertId()

	c.JSON(http.StatusCreated, gin.H{
		"id":      id,
		"message": "Transaction created successfully",
	})
}

func (h *TransactionHandler) List(c *gin.Context) {
	userID := c.GetInt64("user_id")

	rows, err := h.db.Query(`
		SELECT id, amount, type, description, created_at, updated_at
		FROM transactions
		WHERE user_id = ?
		ORDER BY created_at DESC
	`, userID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch transactions"})
		return
	}
	defer rows.Close()

	var transactions []models.Transaction
	for rows.Next() {
		var t models.Transaction
		err := rows.Scan(&t.ID, &t.Amount, &t.Type, &t.Description, &t.CreatedAt, &t.UpdatedAt)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to scan transaction"})
			return
		}
		t.UserID = userID
		transactions = append(transactions, t)
	}

	c.JSON(http.StatusOK, gin.H{"transactions": transactions})
}

func (h *TransactionHandler) Delete(c *gin.Context) {
	id := c.Param("id")
	transactionID, err := strconv.ParseInt(id, 10, 64)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid transaction ID"})
		return
	}

	userID := c.GetInt64("user_id")

	result, err := h.db.Exec(`
		DELETE FROM transactions
		WHERE id = ? AND user_id = ?
	`, transactionID, userID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete transaction"})
		return
	}

	rowsAffected, _ := result.RowsAffected()
	if rowsAffected == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "Transaction not found"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Transaction deleted successfully"})
}