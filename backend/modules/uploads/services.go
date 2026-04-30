package uploads

import (
	"fmt"
	"os"
	"path/filepath"
	"smartwaste-api/modules/base"
	"strings"
	"time"

	"github.com/gofiber/fiber/v2"
	"gorm.io/gorm"
)

type UploadService struct {
	DB *gorm.DB
}

func NewUploadService(db *gorm.DB) *UploadService {
	return &UploadService{DB: db}
}

func (s *UploadService) UploadFile(c *fiber.Ctx) error {
	uid := c.Locals("uid").(float64)
	fileType := c.FormValue("fileType") // profile, report, etc.

	file, err := c.FormFile("file")
	if err != nil {
		return base.ThrowError(c, "no file provided")
	}

	// Validate file type
	if !isValidFileType(fileType) {
		return base.ThrowError(c, "invalid file type")
	}

	// Create upload directory if it doesn't exist
	uploadDir := filepath.Join("uploads", fileType)
	if err := os.MkdirAll(uploadDir, 0755); err != nil {
		return base.ThrowError(c, "failed to create upload directory")
	}

	// Generate unique filename
	ext := filepath.Ext(file.Filename)
	filename := fmt.Sprintf("%d_%d%s", int(uid), time.Now().Unix(), ext)
	filePath := filepath.Join(uploadDir, filename)

	// Save file
	if err := c.SaveFile(file, filePath); err != nil {
		return base.ThrowError(c, "failed to save file")
	}

	// Create database record
	upload := Upload{
		UserID:       uint(uid),
		Filename:     filename,
		OriginalName: file.Filename,
		FileType:     fileType,
		FilePath:     filePath,
		FileSize:     file.Size,
		CreatedAt:    time.Now(),
	}

	if err := s.DB.Create(&upload).Error; err != nil {
		// Clean up file if database insert fails
		os.Remove(filePath)
		return base.ThrowError(c, "failed to save file record")
	}

	// Return upload with accessible URL
	uploadData := map[string]interface{}{
		"id":           upload.ID,
		"filename":     upload.Filename,
		"originalName": upload.OriginalName,
		"fileType":     upload.FileType,
		"filePath":     upload.FilePath,
		"fileSize":     upload.FileSize,
		"url":          fmt.Sprintf("/uploads/%s", upload.FilePath),
	}

	return c.JSON(base.APIResponse{
		Message: "File uploaded successfully",
		Data:    uploadData,
	})
}

func (s *UploadService) GetUserFiles(c *fiber.Ctx) error {
	uid := c.Locals("uid").(float64)
	fileType := c.Query("fileType")

	var uploads []Upload
	query := s.DB.Where("user_id = ?", uid)

	if fileType != "" {
		query = query.Where("file_type = ?", fileType)
	}

	if err := query.Order("created_at DESC").Find(&uploads).Error; err != nil {
		return c.JSON(base.APIResponse{
			Message: "Failed to fetch files",
			Data:    []Upload{},
		})
	}

	return c.JSON(base.APIResponse{
		Message: "Files retrieved successfully",
		Data:    uploads,
	})
}

func (s *UploadService) GetFile(c *fiber.Ctx) error {
	fileID := c.Params("id")
	uid := c.Locals("uid").(float64)

	var upload Upload
	if err := s.DB.Where("id = ? AND user_id = ?", fileID, uid).First(&upload).Error; err != nil {
		return base.ThrowError(c, "file not found")
	}

	return c.SendFile(upload.FilePath)
}

func isValidFileType(fileType string) bool {
	validTypes := []string{"profile", "report", "document", "image"}
	for _, valid := range validTypes {
		if strings.ToLower(fileType) == valid {
			return true
		}
	}
	return false
}

// Helper function to get file URL
func (s *UploadService) GetFileURL(uploadID uint) (string, error) {
	var upload Upload
	if err := s.DB.First(&upload, uploadID).Error; err != nil {
		return "", err
	}

	return fmt.Sprintf("/api/v1/uploads/file/%d", upload.ID), nil
}
