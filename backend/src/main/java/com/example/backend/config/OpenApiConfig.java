package com.example.backend.config;

import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import org.springdoc.core.customizers.OpenApiCustomizer;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;
import java.util.Set;

@Configuration
public class OpenApiConfig {
    @Bean
    OpenAPI stationeryOpenApi() {
        return new OpenAPI().info(new Info().title("StationeryStore API").version("0.0.1-SNAPSHOT")
                .description("API cửa hàng văn phòng phẩm. Chỉ thử thao tác ghi trên dữ liệu local."))
                .components(new Components().addSecuritySchemes("bearerAuth", new SecurityScheme()
                        .type(SecurityScheme.Type.HTTP).scheme("bearer").bearerFormat("JWT")))
                .addSecurityItem(new SecurityRequirement().addList("bearerAuth"));
    }

    @Bean
    OpenApiCustomizer publicOperations() {
        var publicPosts = Set.of("/api/auth/register", "/api/auth/login", "/api/auth/forgot-password",
                "/api/auth/reset-password", "/api/ai/chat");
        return api -> api.getPaths().forEach((path, item) -> item.readOperationsMap().forEach((method, operation) -> {
            boolean publicGet = method.name().equals("GET") && (path.equals("/api/recommendations/popular")
                    || List.of("/api/products", "/api/product-variants", "/api/product-types", "/api/vendors", "/api/tags")
                    .stream().anyMatch(prefix -> path.equals(prefix) || path.startsWith(prefix + "/")));
            if (publicGet || method.name().equals("POST") && publicPosts.contains(path)) {
                operation.setSecurity(List.of());
            }
        }));
    }
}
