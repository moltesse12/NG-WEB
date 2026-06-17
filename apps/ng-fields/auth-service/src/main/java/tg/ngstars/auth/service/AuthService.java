package tg.ngstars.auth.service;
import tg.ngstars.auth.dto.AuthRequest;
import tg.ngstars.auth.dto.RegisterRequest;
import tg.ngstars.auth.entity.User;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuthService {
    private final UserService userService;
    private final PasswordEncoder passwordEncoder;

    @Transactional
    public User register(RegisterRequest request) {
        log.info("Registering user: {}", request.email());
        return userService.registerUser(request);
    }

    public User authenticate(AuthRequest request) {
        var user = userService.getUserByEmail(request.email());
        if (!user.isActive()) {
            throw new RuntimeException("User account is disabled");
        }
        if (!passwordEncoder.matches(request.password(), user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }
        return user;
    }
}
