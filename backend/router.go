package main

import (
	"smartwaste-api/modules/analytics"
	"smartwaste-api/modules/auth"
	"smartwaste-api/modules/base"
	"smartwaste-api/modules/heatmap"
	"smartwaste-api/modules/mobile"
	"smartwaste-api/modules/notifications"
	"smartwaste-api/modules/reports"
	"smartwaste-api/modules/uploads"

	"github.com/gofiber/fiber/v2"
)

func NewRouter(props base.InitRouterProps) {
	api := props.App.Group("api/v1")
	api.Get("/health", func(c *fiber.Ctx) error {
		return c.SendString("OK")
	})
	register := base.RouteRegister{Router: api, DB: props.DB}
	auth.RegisterRoutes(register)
	reports.RegisterRoutes(register)
	analytics.RegisterRoutes(register)
	heatmap.RegisterRoutes(register)
	mobile.RegisterRoutes(register)
	notifications.RegisterRoutes(register)
	uploads.RegisterRoutes(register)
}
