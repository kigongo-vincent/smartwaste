package base

import "github.com/gofiber/fiber/v2"

func ThrowError(c *fiber.Ctx, Message string) error {
	return c.Status(400).JSON(APIResponse{Message: Message})
}

func ValidateBodyParsed(c *fiber.Ctx, body any) {
	if err := c.BodyParser(body); err != nil {
		ThrowError(c, "invalid input")
	}
}
