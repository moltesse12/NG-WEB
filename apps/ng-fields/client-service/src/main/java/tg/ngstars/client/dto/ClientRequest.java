package tg.ngstars.client.dto;
import jakarta.validation.constraints.*;

public record ClientRequest(
    @NotBlank @Size(max = 100) String code,
    @NotBlank @Size(max = 255) String companyName,
    String address,
    String phone,
    @Email String email,
    String siret
) {}
