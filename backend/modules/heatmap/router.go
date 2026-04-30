package heatmap

import (
	"smartwaste-api/modules/base"
)

func RegisterRoutes(r base.RouteRegister) {
	g := r.Router.Group("/heatmap")
	s := NewHeatmapService(r.DB)
	g.Get("/collection-points", s.GetCollectionPoints)
}
