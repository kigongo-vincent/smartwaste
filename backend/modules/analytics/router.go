package analytics

import (
	"smartwaste-api/modules/base"
)

func RegisterRoutes(r base.RouteRegister) {
	g := r.Router.Group("/analytics")
	s := NewAnalyticsService(r.DB)
	g.Get("/stat-cards", s.GetStatCards)
}
