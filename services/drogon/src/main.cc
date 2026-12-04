#include <drogon/drogon.h>

#include <cstdint>
#include <cstdlib>
#include <string>

int main() {
    const char* configuredPort = std::getenv("PORT");
    const int port = configuredPort != nullptr ? std::stoi(configuredPort) : 80;

    drogon::app().registerHandler(
        "/api/drogon/health",
        [](const drogon::HttpRequestPtr&,
           std::function<void(const drogon::HttpResponsePtr&)>&& callback) {
            Json::Value body;
            body["service"] = "drogon";
            body["status"] = "ok";
            callback(drogon::HttpResponse::newHttpJsonResponse(body));
        },
        {drogon::Get}
    );

    drogon::app().registerHandler(
        "/api/drogon/compute",
        [](const drogon::HttpRequestPtr&,
           std::function<void(const drogon::HttpResponsePtr&)>&& callback) {
            uint64_t checksum = 0;
            for (uint64_t number = 0; number < 100000; ++number) {
                checksum = (checksum + ((number * 17) % 997)) % 1000003;
            }
            Json::Value body;
            body["service"] = "drogon";
            body["status"] = "ok";
            body["iterations"] = 100000;
            body["checksum"] = Json::UInt64(checksum);
            callback(drogon::HttpResponse::newHttpJsonResponse(body));
        },
        {drogon::Get}
    );

    drogon::app().addListener("0.0.0.0", static_cast<uint16_t>(port)).run();
    return 0;
}
