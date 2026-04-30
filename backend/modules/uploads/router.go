package uploads

import (
	"smartwaste-api/modules/auth"
	"smartwaste-api/modules/base"
)

func RegisterRoutes(r base.RouteRegister) {
	g := r.Router.Group("/uploads", auth.VerifyToken())
	s := NewUploadService(r.DB)
	
	// Upload file
	g.Post("/", s.UploadFile)
	
	// Get user files
	g.Get("/", s.GetUserFiles)
	
	// Get specific file
	g.Get("/file/:id", s.GetFile)
}
