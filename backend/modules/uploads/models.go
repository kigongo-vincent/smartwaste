package uploads

import "time"

type Upload struct {
	ID        uint      `json:"id"`
	UserID    uint      `json:"userId"`
	Filename  string    `json:"filename"`
	OriginalName string `json:"originalName"`
	FileType  string    `json:"fileType"` // profile, report, etc.
	FilePath  string    `json:"filePath"`
	FileSize  int64     `json:"fileSize"`
	CreatedAt time.Time `json:"createdAt"`
}
