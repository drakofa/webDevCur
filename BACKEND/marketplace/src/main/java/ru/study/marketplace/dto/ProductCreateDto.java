package ru.study.marketplace.dto;

import lombok.Data;

@Data
public class ProductCreateDto {
    private String title;
    private String description;
    private Double price;
    private Long categoryId;
    private Long statusId;
    private Long deliveryMethodId;
}
