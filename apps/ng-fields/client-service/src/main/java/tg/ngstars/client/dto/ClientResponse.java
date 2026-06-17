package tg.ngstars.client.dto;
import java.time.Instant;
import java.util.UUID;

public record ClientResponse(
    UUID id,
    String code,
    String companyName,
    String address,
    String phone,
    String email,
    String siret,
    boolean active,
    Instant createdAt,
    Instant updatedAt
) {}
