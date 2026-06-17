package tg.ngstars.intervention.dto;
import jakarta.validation.constraints.*;
import java.time.LocalDate;
import java.util.UUID;

public record InterventionRequest(
    @NotBlank @Size(max = 50) String interventionNumber,
    @NotNull UUID clientId,
    @NotBlank @Size(max = 255) String title,
    String description,
    String status,
    LocalDate scheduledDate,
    LocalDate completionDate,
    String assignedTo,
    String interventionType
) {}
