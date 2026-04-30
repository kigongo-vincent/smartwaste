package reports

import (
	"smartwaste-api/modules/auth"

	"gorm.io/datatypes"
	"gorm.io/gorm"
)

type Report struct {
	gorm.Model
	Image    string         `json:"image"`
	Location datatypes.JSON `json:"location"`
	UserID   uint           `json:"userId"`
	Status   string         `json:"status" gorm:"default:'pending'"`
	User     auth.User      `json:"user" gorm:"foreignKey:UserID"`
}

type ReportService struct {
	DB *gorm.DB
}
