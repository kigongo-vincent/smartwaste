package mobile

type ResidentStat struct {
	Title   string `json:"title"`
	Value   int64  `json:"value"`
	Caption string `json:"caption"`
}

type MobileLocation struct {
	Name    string  `json:"name"`
	Lat     float64 `json:"lat"`
	Lng     float64 `json:"lng"`
	Address string  `json:"address,omitempty"`
	City    string  `json:"city,omitempty"`
	Country string  `json:"country,omitempty"`
}

type MobileReport struct {
	ID        int            `json:"id"`
	Image     string         `json:"image"`
	Location  MobileLocation `json:"location"`
	Status    string         `json:"status"`
	CreatedAt string         `json:"createdAt"`
}
