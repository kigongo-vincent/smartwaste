package auth

import (
	"smartwaste-api/modules/base"

	"github.com/gofiber/fiber/v2"
)

func RegisterRoutes(r base.RouteRegister) {
	g := r.Router.Group("/auth")
	s := NewAuthService(r.DB)
	g.Post("/login", func(c *fiber.Ctx) error { return s.Login(c) })
	g.Post("/signup", func(c *fiber.Ctx) error { return s.Signup(c) })

}
