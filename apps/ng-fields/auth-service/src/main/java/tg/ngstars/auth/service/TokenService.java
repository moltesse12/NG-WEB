package tg.ngstars.auth.service;
import tg.ngstars.auth.entity.RefreshTokenBlacklist;
import tg.ngstars.auth.repository.RefreshTokenBlacklistRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.Instant;

@Service
@RequiredArgsConstructor
public class TokenService {
    private final RefreshTokenBlacklistRepository blacklistRepository;

    @Transactional
    public void blacklistRefreshToken(String tokenId, Instant expiresAt) {
        if (!blacklistRepository.existsByTokenId(tokenId)) {
            var entry = RefreshTokenBlacklist.builder()
                .tokenId(tokenId)
                .expiresAt(expiresAt)
                .build();
            blacklistRepository.save(entry);
        }
    }

    public boolean isRefreshTokenBlacklisted(String tokenId) {
        return blacklistRepository.existsByTokenId(tokenId);
    }
}
