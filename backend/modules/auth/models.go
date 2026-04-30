package auth

import (
	"gorm.io/gorm"
)

type AuthService struct {
	DB *gorm.DB
}

type Role string

const (
	Admin    Role = "admin"
	Resident Role = "resident"
)

type User struct {
	gorm.Model
	Email    string `json:"email" gorm:"unique"`
	Password string `json:"password"`
	Role     Role   `json:"role"`
	Phone    string `json:"phone"`
	Photo    string `json:"photo"`
}

type LoginResponse struct {
	Token string `json:"token"`
	User  User   `json:"user"`
}
