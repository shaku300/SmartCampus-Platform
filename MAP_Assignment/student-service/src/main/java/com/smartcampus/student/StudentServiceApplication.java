package com.smartcampus.student;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
import org.springframework.context.annotation.Bean;
import org.springframework.lang.NonNull;

import java.util.Map;

@SpringBootApplication(exclude = { DataSourceAutoConfiguration.class })
@RestController
public class StudentServiceApplication {

    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(@NonNull CorsRegistry registry) {
                registry.addMapping("/**")
                        .allowedOrigins("http://localhost:3000")
                        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                        .allowedHeaders("*")
                        .allowCredentials(true);
            }
        };
    }

    public static void main(String[] args) {
        SpringApplication.run(StudentServiceApplication.class, args);
    }

    @GetMapping("/health")
    public Map<String, String> health() {
        return Map.of("status", "healthy", "service", "student-service");
    }

    @GetMapping("/students/{id}")
    public Map<String, Object> getStudent(@PathVariable String id) {
        return Map.of(
                "id", id,
                "name", "John Doe",
                "email", "john.doe@university.edu",
                "status", "active");
    }

    @PostMapping("/students")
    public Map<String, Object> createStudent(@RequestBody Map<String, Object> student) {
        student.put("id", "generated-id");
        student.put("status", "active");
        return student;
    }
}