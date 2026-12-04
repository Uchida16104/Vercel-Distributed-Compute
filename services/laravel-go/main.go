package main

import (
	"context"
	"errors"
	"log"
	"net/http"
	"os"
	"os/signal"
	"strings"
	"syscall"
	"time"

	"app/routes"
	laravel "go.laravel.com"
)

func main() {
	application, err := laravel.New(laravel.Options{
		Routes: laravel.Routes{
			API:    routes.API,
			Health: "/up",
		},
	})
	if err != nil {
		log.Fatalf("initialize Laravel Go: %v", err)
	}

	port := strings.TrimSpace(os.Getenv("PORT"))
	if port == "" {
		port = "80"
	}

	server := &http.Server{
		Addr:              ":" + port,
		Handler:           application,
		ReadHeaderTimeout: 5 * time.Second,
	}

	stop, cancel := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer cancel()

	go func() {
		<-stop.Done()
		ctx, cancelShutdown := context.WithTimeout(context.Background(), 10*time.Second)
		defer cancelShutdown()
		_ = server.Shutdown(ctx)
	}()

	log.Printf("Laravel Go API listening on :%s", port)
	if err := server.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
		log.Fatalf("serve Laravel Go: %v", err)
	}
}
