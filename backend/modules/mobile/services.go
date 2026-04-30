package mobile

import (
	"encoding/json"
	"fmt"
	"smartwaste-api/modules/base"
	"smartwaste-api/modules/reports"

	"github.com/gofiber/fiber/v2"
	"gorm.io/gorm"
)

type MobileService struct {
	DB *gorm.DB
}

func NewMobileService(db *gorm.DB) *MobileService {
	return &MobileService{DB: db}
}

func (s *MobileService) GetResidentStats(c *fiber.Ctx) error {
	uid := c.Locals("uid").(float64)

	// Get total reports by this user
	var totalReports int64
	s.DB.Model(&reports.Report{}).Where("user_id = ?", uid).Count(&totalReports)

	// Count reports by status
	var approvedReports int64
	var declinedReports int64
	var pendingReports int64

	s.DB.Model(&reports.Report{}).Where("user_id = ? AND status = ?", uid, "approved").Count(&approvedReports)
	s.DB.Model(&reports.Report{}).Where("user_id = ? AND status = ?", uid, "declined").Count(&declinedReports)
	s.DB.Model(&reports.Report{}).Where("user_id = ? AND status = ?", uid, "pending").Count(&pendingReports)

	stats := []ResidentStat{
		{
			Title:   "Reports made",
			Value:   totalReports,
			Caption: "number of reports made",
		},
		{
			Title:   "Reports Attended to",
			Value:   approvedReports,
			Caption: "reports fulfilled",
		},
		{
			Title:   "Total Collections",
			Value:   approvedReports,
			Caption: "collections made",
		},
		{
			Title:   "Reports declined",
			Value:   declinedReports,
			Caption: "reports not attended to",
		},
	}

	return c.JSON(base.APIResponse{
		Message: "Resident stats retrieved successfully",
		Data:    stats,
	})
}

func (s *MobileService) GetResidentReports(c *fiber.Ctx) error {
	uid := c.Locals("uid").(float64)

	var reports []reports.Report
	if err := s.DB.Where("user_id = ?", uid).Preload("User").Order("created_at DESC").Find(&reports).Error; err != nil {
		return c.JSON(base.APIResponse{
			Message: "Failed to fetch reports",
			Data:    []MobileReport{},
		})
	}

	var mobileReports []MobileReport
	for _, report := range reports {
		// Parse location JSON into structured MobileLocation
		var locationData map[string]interface{}
		mobileLoc := MobileLocation{
			Name: fmt.Sprintf("Location %d", report.ID),
		}

		// Try direct JSON parsing first
		if err := json.Unmarshal(report.Location, &locationData); err != nil {
			// If that fails, it might be double-encoded JSON (string containing JSON)
			var locationStr string
			if err2 := json.Unmarshal(report.Location, &locationStr); err2 == nil {
				// Successfully parsed as string, now parse the inner JSON
				if err3 := json.Unmarshal([]byte(locationStr), &locationData); err3 != nil {
					fmt.Printf("[MOBILE] Failed to parse inner location JSON for report ID %d: %v\n", report.ID, err3)
				}
			} else {
				fmt.Printf("[MOBILE] Failed to parse location for report ID %d: %v\n", report.ID, err)
			}
		}

		if name, ok := locationData["name"].(string); ok {
			mobileLoc.Name = name
		}
		if lat, ok := locationData["lat"].(float64); ok {
			mobileLoc.Lat = lat
		}
		if lng, ok := locationData["lng"].(float64); ok {
			mobileLoc.Lng = lng
		}
		if address, ok := locationData["address"].(string); ok {
			mobileLoc.Address = address
		}
		if city, ok := locationData["city"].(string); ok {
			mobileLoc.City = city
		}
		if country, ok := locationData["country"].(string); ok {
			mobileLoc.Country = country
		}

		// Use actual status from report, default to pending if empty
		status := report.Status
		if status == "" {
			status = "pending"
		}

		mobileReports = append(mobileReports, MobileReport{
			ID:        int(report.ID),
			Image:     report.Image,
			Location:  mobileLoc,
			Status:    status,
			CreatedAt: report.CreatedAt.Format("2006-01-02T15:04:05Z"),
		})
	}

	return c.JSON(base.APIResponse{
		Message: "Resident reports retrieved successfully",
		Data:    mobileReports,
	})
}

func (s *MobileService) CreateMobileReport(c *fiber.Ctx) error {
	var report reports.Report
	if err := c.BodyParser(&report); err != nil {
		return base.ThrowError(c, "invalid input")
	}

	report.UserID = uint(c.Locals("uid").(float64))

	if err := s.DB.Create(&report).Error; err != nil {
		return base.ThrowError(c, "failed to create report: "+err.Error())
	}

	return c.JSON(base.APIResponse{
		Message: "Report created successfully",
		Data:    report,
	})
}
