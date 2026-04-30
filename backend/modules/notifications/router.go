package notifications

import (
	"smartwaste-api/modules/auth"
	"smartwaste-api/modules/base"
)

func RegisterRoutes(r base.RouteRegister) {
	g := r.Router.Group("/notifications", auth.VerifyToken())
	s := NewNotificationService(r.DB)

	// Get user notifications
	g.Get("/", s.GetUserNotifications)
}
