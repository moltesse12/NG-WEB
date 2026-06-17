package tg.ngstars.auth.service;
import tg.ngstars.auth.repository.RefreshTokenBlacklistRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import java.time.Instant;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class TokenServiceTests {

    @Mock
    private RefreshTokenBlacklistRepository blacklistRepository;

    @InjectMocks
    private TokenService tokenService;

    @Test
    void blacklistRefreshToken_shouldNotThrow() {
        when(blacklistRepository.existsByTokenId("token-123")).thenReturn(false);
        assertDoesNotThrow(() -> tokenService.blacklistRefreshToken("token-123", Instant.now().plusSeconds(3600)));
    }

    @Test
    void isRefreshTokenBlacklisted_shouldReturnTrue() {
        when(blacklistRepository.existsByTokenId("token-123")).thenReturn(true);
        assertTrue(tokenService.isRefreshTokenBlacklisted("token-123"));
    }
}
