package tg.ngstars.auth.service;
import tg.ngstars.auth.entity.PasswordResetToken;
import tg.ngstars.auth.entity.User;
import tg.ngstars.auth.repository.PasswordResetTokenRepository;
import tg.ngstars.auth.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.Instant;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class PasswordService {
    private final UserRepository userRepository;
    private final PasswordResetTokenRepository resetTokenRepository;
    private final PasswordEncoder passwordEncoder;

    @Transactional
    public PasswordResetToken createResetToken(String email) {
        var user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));
        resetTokenRepository.deleteByUserId(user.getId());
        var resetToken = PasswordResetToken.builder()
            .token(UUID.randomUUID().toString())
            .userId(user.getId())
            .expiresAt(Instant.now().plusSeconds(3600))
            .used(false)
            .build();
        return resetTokenRepository.save(resetToken);
    }

    @Transactional
    public void resetPassword(String token, String newPassword) {
        var resetToken = resetTokenRepository.findByToken(token)
            .orElseThrow(() -> new RuntimeException("Invalid or expired token"));
        if (resetToken.isUsed() || resetToken.getExpiresAt().isBefore(Instant.now())) {
            throw new RuntimeException("Token expired or already used");
        }
        var user = userRepository.findById(resetToken.getUserId())
            .orElseThrow(() -> new RuntimeException("User not found"));
        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
        resetToken.setUsed(true);
        resetTokenRepository.save(resetToken);
    }
}
