package tg.ngstars.auth.repository;
import tg.ngstars.auth.entity.PasswordResetToken;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.test.context.ActiveProfiles;
import java.time.Instant;
import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@ActiveProfiles("test")
class PasswordResetTokenRepositoryTests {

    @Autowired
    private PasswordResetTokenRepository repository;

    @Test
    void findByToken_shouldReturnToken() {
        var token = PasswordResetToken.builder()
            .token("test-token-123")
            .userId(java.util.UUID.randomUUID())
            .expiresAt(Instant.now().plusSeconds(3600))
            .used(false)
            .build();
        repository.save(token);

        var found = repository.findByToken("test-token-123");
        assertTrue(found.isPresent());
        assertEquals("test-token-123", found.get().getToken());
    }

    @Test
    void deleteByUserId_shouldRemoveTokens() {
        var userId = java.util.UUID.randomUUID();
        var token = PasswordResetToken.builder()
            .token("token-to-delete")
            .userId(userId)
            .expiresAt(Instant.now().plusSeconds(3600))
            .used(false)
            .build();
        repository.save(token);

        repository.deleteByUserId(userId);
        assertTrue(repository.findByToken("token-to-delete").isEmpty());
    }
}
