package notifications

import "time"

type Notification struct {
	ID        uint      `json:"id"`
	UserID    uint      `json:"userId"`
	Title     string    `json:"title"`
	Message   string    `json:"message"`
	Severity  string    `json:"severity"` // low, medium, high
	Read      bool      `json:"read"`
	CreatedAt time.Time `json:"createdAt"`
}
