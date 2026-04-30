package heatmap

import (
	"encoding/json"
	"fmt"
	"smartwaste-api/modules/base"
	"smartwaste-api/modules/reports"

	"github.com/gofiber/fiber/v2"
	"gorm.io/gorm"
)

type HeatmapService struct {
	DB *gorm.DB
}

func NewHeatmapService(db *gorm.DB) *HeatmapService {
	return &HeatmapService{DB: db}
}

func (s *HeatmapService) GetCollectionPoints(c *fiber.Ctx) error {
	var reports []reports.Report
	if err := s.DB.Find(&reports).Error; err != nil {
		return c.JSON(base.APIResponse{
			Message: "Failed to fetch reports",
			Data:    []CollectionPoint{},
		})
	}

	var collectionPoints []CollectionPoint
	for _, report := range reports {
		// Parse location JSON to extract lat/lng
		var locationData map[string]interface{}

		// First try direct JSON parsing
		locationBytes := report.Location
		if err := json.Unmarshal(locationBytes, &locationData); err != nil {
			// If that fails, it might be double-encoded JSON (string containing JSON)
			var locationStr string
			if err2 := json.Unmarshal(locationBytes, &locationStr); err2 == nil {
				// Successfully parsed as string, now parse the inner JSON
				if err3 := json.Unmarshal([]byte(locationStr), &locationData); err3 != nil {
					fmt.Printf("[HEATMAP] Failed to parse inner location JSON for report ID %d: %v, string: %s\n", report.ID, err3, locationStr)
					continue
				}
			} else {
				fmt.Printf("[HEATMAP] Failed to parse location for report ID %d: %v, raw data: %s\n", report.ID, err, string(locationBytes))
				continue
			}
		}

		// Try multiple field name combinations for coordinates
		var lat, lng float64
		var latOk, lngOk bool

		// Try lat/lng first
		if lat, latOk = locationData["lat"].(float64); latOk {
			lng, lngOk = locationData["lng"].(float64)
		}
		// Try latitude/longitude if lat/lng not found
		if !latOk || !lngOk {
			if lat, latOk = locationData["latitude"].(float64); latOk {
				lng, lngOk = locationData["longitude"].(float64)
			}
		}

		if latOk && lngOk {
			collectionPoints = append(collectionPoints, CollectionPoint{
				ID:  int(report.ID),
				Lat: lat,
				Lng: lng,
			})
		} else {
			fmt.Printf("[HEATMAP] Report ID %d has no valid coordinates, location data: %+v\n", report.ID, locationData)
		}
	}

	// If no reports with valid locations, return empty array
	if len(collectionPoints) == 0 {
		return c.JSON(base.APIResponse{
			Message: "No collection points found",
			Data:    []CollectionPoint{},
		})
	}

	return c.JSON(base.APIResponse{
		Message: "Collection points retrieved successfully",
		Data:    collectionPoints,
	})
}
