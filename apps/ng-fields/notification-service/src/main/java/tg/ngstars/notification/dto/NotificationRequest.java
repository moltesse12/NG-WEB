package tg.ngstars.notification.dto;
import jakarta.validation.constraints.*;
import java.util.UUID;

public record NotificationRequest(
    @NotNull UUID userId,
    @NotBlank String type,
    @NotBlank String title,
    @NotBlank String message
) {}
