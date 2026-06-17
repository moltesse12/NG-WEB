package tg.ngstars.notification.dto;
import jakarta.validation.constraints.*;

public record EmailRequest(
    @NotBlank @Email String to,
    @NotBlank @Size(max = 255) String subject,
    @NotBlank String body,
    boolean html
) {}
