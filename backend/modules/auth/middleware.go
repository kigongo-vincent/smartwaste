package auth

import (
	"os"
	"smartwaste-api/modules/base"
	"strings"

	"github.com/gofiber/fiber/v2"
	"github.com/golang-jwt/jwt/v5"
)

func VerifyToken() fiber.Handler {
	return func(c *fiber.Ctx) error {
		token := c.Get("Authorization")
		if token == "" {
			return base.ThrowError(c, "missing token")
		}
		token = strings.TrimPrefix(token, "Bearer ")
		parsedToken, err := jwt.Parse(token, func(t *jwt.Token) (any, error) {
			return []byte(os.Getenv("JWT_SECRET")), nil
		})
		if err != nil || !parsedToken.Valid {
			return base.ThrowError(c, "auth failed")
		}
		claims := parsedToken.Claims.(jwt.MapClaims)
		c.Locals("uid", claims["uid"])
		c.Locals("role", claims["role"])

		return c.Next()

	}
}
