package routes

import (
	"go.laravel.com/config"
	"go.laravel.com/routing"
	"go.laravel.com/web"
)

func API(route *routing.Router, _ *config.Config) {
	route.Get("/go/health", health)
	route.Get("/go/compute", compute)
}

func health(*web.Request) *web.Response {
	return web.JSON(map[string]string{
		"service": "laravel-go",
		"status":  "ok",
	})
}

func compute(*web.Request) *web.Response {
	var checksum uint64
	for i := uint64(0); i < 100000; i++ {
		checksum = (checksum + ((i * 17) % 997)) % 1000003
	}
	return web.JSON(map[string]any{
		"service":    "laravel-go",
		"status":     "ok",
		"iterations": 100000,
		"checksum":   checksum,
	})
}
