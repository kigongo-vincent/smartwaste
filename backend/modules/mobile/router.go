package mobile

import (
	"smartwaste-api/modules/auth"
	"smartwaste-api/modules/base"
)

func RegisterRoutes(r base.RouteRegister) {
	g := r.Router.Group("/mobile", auth.VerifyToken())
	s := NewMobileService(r.DB)
	
	// Get resident stats
	g.Get("/stats", s.GetResidentStats)
	
	// Get resident reports
	g.Get("/reports", s.GetResidentReports)
	
	// Create new report
	g.Post("/reports", s.CreateMobileReport)
}
