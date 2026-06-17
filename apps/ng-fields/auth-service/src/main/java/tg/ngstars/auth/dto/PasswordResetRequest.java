package tg.ngstars.auth.dto;
import jakarta.validation.constraints.*;
public record PasswordResetRequest(@NotBlank @Email String email) {}
