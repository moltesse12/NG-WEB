package tg.ngstars.auth.repository;
import tg.ngstars.auth.entity.User;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.test.context.ActiveProfiles;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@ActiveProfiles("test")
class UserRepositoryTests {

    @Autowired
    private UserRepository userRepository;

    @Test
    void findByEmail_shouldReturnUser() {
        var user = User.builder()
            .email("test@example.com")
            .password("password")
            .active(true)
            .build();
        userRepository.save(user);

        var found = userRepository.findByEmail("test@example.com");
        assertTrue(found.isPresent());
        assertEquals("test@example.com", found.get().getEmail());
    }

    @Test
    void existsByEmail_shouldReturnTrue_whenUserExists() {
        var user = User.builder()
            .email("exists@example.com")
            .password("password")
            .active(true)
            .build();
        userRepository.save(user);

        assertTrue(userRepository.existsByEmail("exists@example.com"));
    }
}
