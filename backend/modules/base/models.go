package base

import (
	"github.com/gofiber/fiber/v2"
	"gorm.io/gorm"
)

type APIResponse struct {
	Message string `json:"msg"`
	Data    any    `json:"data"`
}

type RouteRegister struct {
	Router fiber.Router
	DB     *gorm.DB
}

type InitRouterProps struct {
	App *fiber.App
	DB  *gorm.DB
}
