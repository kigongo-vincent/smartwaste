package notifications

import (
	"smartwaste-api/modules/base"
	"time"

	"github.com/gofiber/fiber/v2"
	"gorm.io/gorm"
)

type NotificationService struct {
	DB *gorm.DB
}

func NewNotificationService(db *gorm.DB) *NotificationService {
	return &NotificationService{DB: db}
}

func (s *NotificationService) GetUserNotifications(c *fiber.Ctx) error {
	uid := c.Locals("uid").(float64)

	var notifications []Notification
	if err := s.DB.Where("user_id = ?", uid).Order("created_at DESC").Find(&notifications).Error; err != nil {
		return c.JSON(base.APIResponse{
			Message: "Failed to fetch notifications",
			Data:    []Notification{},
		})
	}

	return c.JSON(base.APIResponse{
		Message: "Notifications retrieved successfully",
		Data:    notifications,
	})
}

func (s *NotificationService) CreateNotificationForUser(userID uint, title, message, severity string) {
	notification := Notification{
		UserID:    userID,
		Title:     title,
		Message:   message,
		Severity:  severity,
		Read:      false,
		CreatedAt: time.Now(),
	}

	s.DB.Create(&notification)
}

func getReportStatusMessage(status string, reportID uint) string {
	switch status {
	case "collected":
		return "Your collection report #" + string(rune(reportID)) + " was marked completed"
	case "declined":
		return "Your collection report #" + string(rune(reportID)) + " was declined"
	default:
		return "Your collection report #" + string(rune(reportID)) + " status has been updated"
	}
}

func getSeverityFromStatus(status string) string {
	switch status {
	case "collected":
		return "low"
	case "declined":
		return "high"
	default:
		return "medium"
	}
}
