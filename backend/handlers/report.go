package handlers

import (
	"database/sql"
	"net/http"

	"finance-app/models"

	"github.com/gin-gonic/gin"
)

type ReportHandler struct {
	db *sql.DB
}

func NewReportHandler(db *sql.DB) *ReportHandler {
	return &ReportHandler{db: db}
}

func (h *ReportHandler) GetReport(c *gin.Context) {
	userID := c.GetInt64("user_id")

	var report models.Report

	// Get total income
	err := h.db.QueryRow(`
		SELECT COALESCE(SUM(amount), 0)
		FROM transactions
		WHERE user_id = ? AND type = 'income'
	`, userID).Scan(&report.TotalIncome)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to calculate total income"})
		return
	}

	// Get total expense
	err = h.db.QueryRow(`
		SELECT COALESCE(SUM(amount), 0)
		FROM transactions
		WHERE user_id = ? AND type = 'expense'
	`, userID).Scan(&report.TotalExpense)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to calculate total expense"})
		return
	}

	// Calculate balance
	report.Balance = report.TotalIncome - report.TotalExpense

	c.JSON(http.StatusOK, gin.H{"report": report})
}