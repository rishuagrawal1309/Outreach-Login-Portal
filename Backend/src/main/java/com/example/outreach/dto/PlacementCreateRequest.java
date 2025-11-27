package com.example.outreach.dto;

import jakarta.validation.constraints.*;
import java.util.List;

import lombok.Data;

@Data
public class PlacementCreateRequest {

    @NotNull(message = "Organisation ID is required")
    private Integer organisationId;

    @NotBlank(message = "Profile is required")
    private String profile;

    @NotBlank(message = "Description is required")
    private String description;

    @NotNull(message = "Minimum grade is required")
    @DecimalMin(value = "0.0", message = "Minimum grade must be >= 0")
    private Float minimumGrade;

    @NotNull(message = "Maximum intake is required")
    @Min(value = 1, message = "Maximum intake must be at least 1")
    private Integer maximumIntake;

    // Optional filter fields
    private List<Integer> domainIds;
    private List<Integer> specialisationIds;
}
