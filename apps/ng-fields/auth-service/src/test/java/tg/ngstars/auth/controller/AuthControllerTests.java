package tg.ngstars.auth.controller;
import tools.jackson.databind.ObjectMapper;
import tg.ngstars.auth.entity.User;
import tg.ngstars.auth.dto.AuthRequest;
import tg.ngstars.auth.dto.PasswordResetConfirm;
import tg.ngstars.auth.dto.PasswordResetRequest;
import tg.ngstars.auth.dto.RegisterRequest;
import tg.ngstars.auth.service.AuthService;
import tg.ngstars.auth.service.PasswordService;
import java.util.UUID;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class AuthControllerTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private AuthService authService;

    @MockitoBean
    private PasswordService passwordService;

    @Test
    void register_shouldReturn201() throws Exception {
        var request = new RegisterRequest("newuser@test.com", "password123", "John", "Doe");
        var user = User.builder().id(UUID.randomUUID()).email(request.email()).build();
        when(authService.register(any())).thenReturn(user);
        mockMvc.perform(post("/api/public/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated());
    }

    @Test
    void login_shouldReturn200() throws Exception {
        var request = new AuthRequest("test@example.com", "password123");
        when(authService.authenticate(any())).thenReturn(null);
        mockMvc.perform(post("/api/public/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk());
    }

    @Test
    void forgotPassword_shouldReturn200() throws Exception {
        var request = new PasswordResetRequest("test@example.com");
        mockMvc.perform(post("/api/public/auth/forgot-password")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk());
    }

    @Test
    void resetPassword_shouldReturn200() throws Exception {
        var request = new PasswordResetConfirm("valid-token", "newpassword123");
        mockMvc.perform(post("/api/public/auth/reset-password")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk());
    }
}
