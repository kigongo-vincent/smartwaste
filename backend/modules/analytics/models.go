package analytics

type StatCard struct {
	Value   int64  `json:"value"`
	Title   string `json:"title"`
	Caption string `json:"caption,omitempty"`
}
