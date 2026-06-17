package tg.ngstars.auth.service;
import tg.ngstars.auth.dto.RegisterRequest;
import tg.ngstars.auth.entity.User;
import tg.ngstars.auth.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import java.util.Optional;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class UserServiceTests {

    @Mock
    private UserRepository userRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @InjectMocks
    private UserService userService;

    @Test
    void registerUser_shouldReturnUser() {
        var request = new RegisterRequest("test@test.com", "password123", "John", "Doe");
        when(userRepository.existsByEmail("test@test.com")).thenReturn(false);
        when(passwordEncoder.encode(any())).thenReturn("encoded-password");
        when(userRepository.save(any())).thenAnswer(i -> i.getArgument(0));

        var result = userService.registerUser(request);
        assertNotNull(result);
        assertEquals("test@test.com", result.getEmail());
    }

    @Test
    void getUserById_shouldReturnUser() {
        var id = UUID.randomUUID();
        var user = User.builder().id(id).email("test@test.com").build();
        when(userRepository.findById(id)).thenReturn(Optional.of(user));

        var result = userService.getUserById(id);
        assertNotNull(result);
        assertEquals("test@test.com", result.getEmail());
    }

    @Test
    void getUserByEmail_shouldReturnUser() {
        var user = User.builder().id(UUID.randomUUID()).email("test@test.com").build();
        when(userRepository.findByEmail("test@test.com")).thenReturn(Optional.of(user));

        var result = userService.getUserByEmail("test@test.com");
        assertNotNull(result);
        assertEquals("test@test.com", result.getEmail());
    }
}
