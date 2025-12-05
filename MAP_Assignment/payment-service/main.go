package main

import (
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
)

type Payment struct {
	ID       string  `json:"id"`
	Amount   float64 `json:"amount"`
	Currency string  `json:"currency"`
	Status   string  `json:"status"`
	StudentID string `json:"student_id"`
	CourseID  string `json:"course_id"`
	CreatedAt time.Time `json:"created_at"`
}

type PaymentRequest struct {
	Amount    float64 `json:"amount"`
	Currency  string  `json:"currency"`
	StudentID string  `json:"student_id"`
	CourseID  string  `json:"course_id"`
}

func CORSMiddleware() gin.HandlerFunc {
	return gin.HandlerFunc(func(c *gin.Context) {
		c.Writer.Header().Set("Access-Control-Allow-Origin", "http://localhost:3000")
		c.Writer.Header().Set("Access-Control-Allow-Credentials", "true")
		c.Writer.Header().Set("Access-Control-Allow-Headers", "Content-Type, Content-Length, Accept-Encoding, X-CSRF-Token, Authorization, accept, origin, Cache-Control, X-Requested-With")
		c.Writer.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS, GET, PUT, DELETE")

		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(204)
			return
		}

		c.Next()
	})
}

func main() {
	r := gin.Default()
	r.Use(CORSMiddleware())

	r.GET("/health", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{
			"status":  "healthy",
			"service": "payment-service",
		})
	})

	r.POST("/payments", func(c *gin.Context) {
		var req PaymentRequest
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		payment := Payment{
			ID:        "pay_" + time.Now().Format("20060102150405"),
			Amount:    req.Amount,
			Currency:  req.Currency,
			Status:    "completed",
			StudentID: req.StudentID,
			CourseID:  req.CourseID,
			CreatedAt: time.Now(),
		}

		c.JSON(http.StatusCreated, payment)
	})

	r.GET("/payments/:id", func(c *gin.Context) {
		id := c.Param("id")
		payment := Payment{
			ID:        id,
			Amount:    299.99,
			Currency:  "USD",
			Status:    "completed",
			StudentID: "student123",
			CourseID:  "course456",
			CreatedAt: time.Now(),
		}
		c.JSON(http.StatusOK, payment)
	})

	r.Run(":8080")
}