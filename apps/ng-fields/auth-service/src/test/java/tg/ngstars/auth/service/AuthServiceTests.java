package tg.ngstars.auth.service;
import tg.ngstars.auth.dto.AuthRequest;
import tg.ngstars.auth.dto.RegisterRequest;
import tg.ngstars.auth.entity.User;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AuthServiceTests {

    @Mock
    private UserService userService;

    private PasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    @InjectMocks
    private AuthService authService;

    @Test
    void register_shouldReturnUser() {
        var request = new RegisterRequest("test@test.com", "password123", "John", "Doe");
        var expectedUser = User.builder()
            .email("test@test.com")
            .firstName("John")
            .lastName("Doe")
            .active(true)
            .build();
        when(userService.registerUser(any())).thenReturn(expectedUser);

        var result = authService.register(request);
        assertNotNull(result);
        assertEquals("test@test.com", result.getEmail());
    }

    @Test
    void authenticate_shouldThrow_whenInvalidCredentials() {
        var request = new AuthRequest("test@test.com", "wrongpassword");
        var user = User.builder()
            .email("test@test.com")
            .password(passwordEncoder.encode("correctpassword"))
            .active(true)
            .build();
        when(userService.getUserByEmail("test@test.com")).thenReturn(user);

        assertThrows(RuntimeException.class, () -> authService.authenticate(request));
    }
}
