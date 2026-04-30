package analytics

import (
	"smartwaste-api/modules/auth"
	"smartwaste-api/modules/base"
	"smartwaste-api/modules/reports"

	"github.com/gofiber/fiber/v2"
	"gorm.io/gorm"
)

type AnalyticsService struct {
	DB *gorm.DB
}

func NewAnalyticsService(db *gorm.DB) *AnalyticsService {
	return &AnalyticsService{DB: db}
}

func (s *AnalyticsService) GetStatCards(c *fiber.Ctx) error {
	// Get total users count
	var totalUsers int64
	s.DB.Model(&auth.User{}).Count(&totalUsers)

	// Get total reports (collections) count
	var totalReports int64
	s.DB.Model(&reports.Report{}).Count(&totalReports)

	// Calculate approved and pending collections based on status field
	var pendingCollections int64
	var approvedCollections int64

	s.DB.Model(&reports.Report{}).Where("status = ?", "pending").Count(&pendingCollections)
	s.DB.Model(&reports.Report{}).Where("status = ?", "approved").Count(&approvedCollections)

	statCards := []StatCard{
		{
			Title:   "Total Users",
			Value:   totalUsers,
			Caption: "users who are actually reporting",
		},
		{
			Title:   "Total Collections",
			Value:   totalReports,
			Caption: "reports made by people",
		},
		{
			Title:   "Approved Collections",
			Value:   approvedCollections,
			Caption: "marked complete",
		},
		{
			Title:   "Pending Collections",
			Value:   pendingCollections,
			Caption: "collections that haven't yet been attended to",
		},
	}

	return c.JSON(base.APIResponse{
		Message: "Stat cards retrieved successfully",
		Data:    statCards,
	})
}
