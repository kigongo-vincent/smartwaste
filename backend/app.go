package main

import (
	"os"
	"smartwaste-api/modules/base"
	"smartwaste-api/modules/database"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
	"github.com/joho/godotenv"
)

func main() {
	app := fiber.New()
	godotenv.Load()
	app.Use(cors.New())

	// Serve static files from uploads directory
	app.Static("/uploads", "./uploads")

	NewRouter(base.InitRouterProps{DB: database.Connect(), App: app})
	app.Listen(":" + os.Getenv("APP_PORT"))
}
