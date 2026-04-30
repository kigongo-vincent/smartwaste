package auth

import (
	"fmt"
	"os"
	"smartwaste-api/modules/base"
	"time"

	"github.com/gofiber/fiber/v2"
	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/bcrypt"

	"gorm.io/gorm"
)

func NewAuthService(db *gorm.DB) *AuthService {
	newService := &AuthService{DB: db}
	newService.LoadAdmin()
	return newService
}

func GenerateHash(c *fiber.Ctx, password string) (string, error) {
	hashBytes, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)
	if err != nil {
		return "", err
	}
	return string(hashBytes), nil
}

func (s AuthService) Login(c *fiber.Ctx) error {
	var user User
	if err := c.BodyParser(&user); err != nil {
		return base.ThrowError(c, "invalid input")
	}
	return s.LoginUser(c, user)
}

func (s AuthService) LoginUser(c *fiber.Ctx, user User) error {
	var tmpUser User
	if err := s.DB.Where("email = ?", user.Email).First(&tmpUser).Error; err != nil {
		return base.ThrowError(c, "account not found")
	}
	fmt.Println(tmpUser.Password)
	if err := bcrypt.CompareHashAndPassword([]byte(tmpUser.Password), []byte(user.Password)); err != nil {
		return base.ThrowError(c, "incorrect password")
	}
	secret := os.Getenv("JWT_SECRET")
	token := jwt.NewWithClaims(jwt.SigningMethodHS256, jwt.MapClaims{
		"iat":  time.Now().Unix(),
		"exp":  time.Now().Add(time.Hour * 24).Unix(),
		"uid":  tmpUser.ID,
		"role": tmpUser.Role,
	})
	token2, err := token.SignedString([]byte(secret))
	if err != nil {
		return base.ThrowError(c, "authentication failed due to invalid token")
	}

	tmpUser.Password = ""
	tmpUser.ID = 0
	return c.JSON(base.APIResponse{Data: LoginResponse{User: tmpUser, Token: token2}})
}

func (s AuthService) Signup(c *fiber.Ctx) error {
	var user User
	if err := c.BodyParser((&user)); err != nil {
		return base.ThrowError(c, "invalid input")
	}
	password := user.Password
	pwd, err2 := GenerateHash(c, user.Password)
	if err2 != nil {
		return base.ThrowError(c, "failed")
	}
	user.Password = pwd
	user.Role = Resident
	if err := s.DB.Create(&user).Error; err != nil {
		return base.ThrowError(c, "failed to save user"+err.Error())
	}
	return s.LoginUser(c, User{Email: user.Email, Password: password})
}

func (s *AuthService) LoadAdmin() {
	var user User

	hash, err := bcrypt.GenerateFromPassword([]byte(os.Getenv("ADMIN_PASSWORD")), bcrypt.DefaultCost)
	if err != nil {
		fmt.Println("failed to generate admin password")
	}

	err2 := s.DB.Where("email = ?", os.Getenv("ADMIN_EMAIL")).FirstOrCreate(&user, User{
		Email:    os.Getenv("ADMIN_EMAIL"),
		Role:     "admin",
		Password: string(hash),
	}).Error

	if err2 != nil {
		// handle error (log or return)
		fmt.Println("failed to create admin:")
	}
}
