package tg.ngstars.auth.service;
import tg.ngstars.auth.entity.PasswordResetToken;
import tg.ngstars.auth.entity.User;
import tg.ngstars.auth.repository.PasswordResetTokenRepository;
import tg.ngstars.auth.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import java.time.Instant;
import java.util.Optional;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class PasswordServiceTests {

    @Mock
    private UserRepository userRepository;

    @Mock
    private PasswordResetTokenRepository resetTokenRepository;

    private PasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    @InjectMocks
    private PasswordService passwordService;

    @Test
    void createResetToken_shouldReturnToken() {
        var user = User.builder().id(UUID.randomUUID()).email("test@test.com").build();
        when(userRepository.findByEmail("test@test.com")).thenReturn(Optional.of(user));
        when(resetTokenRepository.save(any())).thenAnswer(i -> i.getArgument(0));

        var result = passwordService.createResetToken("test@test.com");
        assertNotNull(result);
        assertFalse(result.isUsed());
    }

    @Test
    void resetPassword_shouldThrow_whenTokenExpired() {
        var user = User.builder().id(UUID.randomUUID()).build();
        var token = PasswordResetToken.builder()
            .token("expired-token")
            .userId(user.getId())
            .expiresAt(Instant.now().minusSeconds(3600))
            .used(false)
            .build();
        when(resetTokenRepository.findByToken("expired-token")).thenReturn(Optional.of(token));

        assertThrows(RuntimeException.class, () -> passwordService.resetPassword("expired-token", "newpass123"));
    }
}
