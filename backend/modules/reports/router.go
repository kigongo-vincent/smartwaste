package reports

import (
	"smartwaste-api/modules/auth"
	"smartwaste-api/modules/base"
)

func RegisterRoutes(r base.RouteRegister) {
	g := r.Router.Group("/reports", auth.VerifyToken())
	s := NewReportService(r.DB)
	// Create report
	g.Post("/", s.CreateReport)

	// Get all reports
	g.Get("/", s.GetAllReports)

	// Get reports for logged-in user
	g.Get("/me", s.GetReportsByUser)

	// Update report
	g.Put("/:reportId", s.UpdateReport)

}
