package ru.study.marketplace.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.io.File;

@Configuration
public class MvcConfig implements WebMvcConfigurer {

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // Получаем абсолютный путь к папке uploads внутри корня проекта
        String uploadPath = System.getProperty("user.dir") + "/uploads/";

        // Превращаем путь в формат URL (file:/...)
        File file = new File(uploadPath);
        String protocolPath = file.toURI().toString();

        // Связываем веб-путь /images/** с реальной папкой на диске
        registry.addResourceHandler("/images/**")
                .addResourceLocations(protocolPath);
    }
}