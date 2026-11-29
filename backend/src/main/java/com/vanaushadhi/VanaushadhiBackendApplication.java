package com.vanaushadhi;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;

@SpringBootApplication
@EnableAsync
public class VanaushadhiBackendApplication {
    public static void main(String[] args) {
        SpringApplication.run(VanaushadhiBackendApplication.class, args);
    }
}
