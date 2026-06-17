package tg.ngstars.intervention.dto;
import tg.ngstars.intervention.entity.Intervention;
import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

public record InterventionResponse(
    UUID id,
    String interventionNumber,
    UUID clientId,
    String title,
    String description,
    String status,
    LocalDate scheduledDate,
    LocalDate completionDate,
    String assignedTo,
    String interventionType,
    Instant createdAt,
    Instant updatedAt
) {
    public static InterventionResponse from(Intervention entity) {
        return new InterventionResponse(
            entity.getId(),
            entity.getInterventionNumber(),
            entity.getClientId(),
            entity.getTitle(),
            entity.getDescription(),
            entity.getStatus(),
            entity.getScheduledDate(),
            entity.getCompletionDate(),
            entity.getAssignedTo(),
            entity.getInterventionType(),
            entity.getCreatedAt(),
            entity.getUpdatedAt()
        );
    }
}
