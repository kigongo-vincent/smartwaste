package reports

import (
	"encoding/json"
	"fmt"
	"smartwaste-api/modules/base"
	"strconv"

	"github.com/gofiber/fiber/v2"
	"gorm.io/gorm"
)

func NewReportService(db *gorm.DB) *ReportService {
	return &ReportService{DB: db}
}

// ParsedReport is a Report with location parsed as JSON object instead of string
type ParsedReport struct {
	ID        uint                   `json:"ID"`
	CreatedAt string                 `json:"CreatedAt"`
	UpdatedAt string                 `json:"UpdatedAt"`
	DeletedAt *string                `json:"DeletedAt"`
	Image     string                 `json:"image"`
	Location  map[string]interface{} `json:"location"`
	UserID    uint                   `json:"userId"`
	Status    string                 `json:"status"`
	User      map[string]interface{} `json:"user"`
}

func parseReportLocation(report Report) ParsedReport {
	var locationData map[string]interface{}

	// Try direct JSON parsing
	locationBytes := report.Location
	if err := json.Unmarshal(locationBytes, &locationData); err != nil {
		// If that fails, it might be double-encoded JSON (string containing JSON)
		var locationStr string
		if err2 := json.Unmarshal(locationBytes, &locationStr); err2 == nil {
			// Successfully parsed as string, now parse the inner JSON
			if err3 := json.Unmarshal([]byte(locationStr), &locationData); err3 != nil {
				fmt.Printf("[REPORTS] Failed to parse inner location JSON for report ID %d: %v\n", report.ID, err3)
				locationData = map[string]interface{}{"raw": string(locationBytes)}
			}
		} else {
			fmt.Printf("[REPORTS] Failed to parse location for report ID %d: %v\n", report.ID, err)
			locationData = map[string]interface{}{"raw": string(locationBytes)}
		}
	}

	// Parse user data
	userData := map[string]interface{}{
		"ID":        report.User.ID,
		"CreatedAt": report.User.CreatedAt,
		"UpdatedAt": report.User.UpdatedAt,
		"DeletedAt": report.User.DeletedAt,
		"email":     report.User.Email,
		"role":      report.User.Role,
		"phone":     report.User.Phone,
		"photo":     report.User.Photo,
	}

	return ParsedReport{
		ID:        report.ID,
		CreatedAt: report.CreatedAt.String(),
		UpdatedAt: report.UpdatedAt.String(),
		DeletedAt: formatDeletedAt(report.DeletedAt),
		Image:     report.Image,
		Location:  locationData,
		UserID:    report.UserID,
		Status:    report.Status,
		User:      userData,
	}
}

func formatDeletedAt(deletedAt gorm.DeletedAt) *string {
	if deletedAt.Valid {
		str := deletedAt.Time.String()
		return &str
	}
	return nil
}

func (s ReportService) CreateReport(c *fiber.Ctx) error {

	var report Report
	if err := c.BodyParser(&report); err != nil {
		return base.ThrowError(c, "invalid input")
	}

	report.UserID = uint(c.Locals("uid").(float64))
	// fmt.Print(c.Locals("uid"))
	if err := s.DB.Create(&report).Error; err != nil {
		return base.ThrowError(c, "failed to create report"+err.Error())
	}

	return c.JSON(base.APIResponse{Data: report})

}

func (s ReportService) UpdateReport(c *fiber.Ctx) error {
	var report Report

	// Parse body
	if err := c.BodyParser(&report); err != nil {
		return base.ThrowError(c, "failed to parse body: "+err.Error())
	}

	// Parse and validate ID
	reportID, err := strconv.Atoi(c.Params("reportId"))
	if err != nil {
		return base.ThrowError(c, "invalid report id")
	}

	// Optional: ensure record exists first (recommended)
	var existing Report
	if err := s.DB.First(&existing, reportID).Error; err != nil {
		return base.ThrowError(c, "report not found")
	}

	// Update only allowed fields (BEST PRACTICE)
	if err := s.DB.
		Model(&Report{}).
		Where("id = ?", reportID).
		Updates(map[string]interface{}{
			"image":    report.Image,
			"location": report.Location,
			"status":   report.Status,
		}).Error; err != nil {

		return base.ThrowError(c, "failed to update report: "+err.Error())
	}

	// return updated record
	s.DB.First(&report, reportID)

	return c.JSON(base.APIResponse{Data: report})
}

func (s ReportService) GetAllReports(c *fiber.Ctx) error {
	// Check user role
	role := c.Locals("role")
	if role != "admin" {
		// If not admin, redirect to user-specific reports
		return s.GetReportsByUser(c)
	}

	var reports []Report

	if err := s.DB.
		Preload("User").
		Order("created_at DESC").
		Find(&reports).Error; err != nil {

		return base.ThrowError(c, "failed to fetch reports: "+err.Error())
	}

	// Parse location JSON for each report
	parsedReports := make([]ParsedReport, len(reports))
	for i, report := range reports {
		parsedReports[i] = parseReportLocation(report)
	}

	return c.JSON(base.APIResponse{
		Data: parsedReports,
	})
}

func getUID(c *fiber.Ctx) (uint, error) {
	uidRaw := c.Locals("uid")
	if uidRaw == nil {
		return 0, fmt.Errorf("unauthorized")
	}

	switch v := uidRaw.(type) {
	case uint:
		return v, nil
	case int:
		return uint(v), nil
	case float64:
		return uint(v), nil
	case string:
		i, err := strconv.Atoi(v)
		if err != nil {
			return 0, err
		}
		return uint(i), nil
	default:
		return 0, fmt.Errorf("invalid uid type")
	}
}

func (s ReportService) GetReportsByUser(c *fiber.Ctx) error {
	uid, err := getUID(c)
	if err != nil {
		return base.ThrowError(c, "unauthorized: "+err.Error())
	}

	var reports []Report

	if err := s.DB.
		Where("user_id = ?", uid).
		Preload("User").
		Order("created_at DESC").
		Find(&reports).Error; err != nil {

		return base.ThrowError(c, "failed to fetch user reports: "+err.Error())
	}

	// Parse location JSON for each report
	parsedReports := make([]ParsedReport, len(reports))
	for i, report := range reports {
		parsedReports[i] = parseReportLocation(report)
	}

	return c.JSON(base.APIResponse{
		Data: parsedReports,
	})
}
