package tg.ngstars.auth.controller;
import tg.ngstars.auth.dto.*;
import tg.ngstars.auth.service.AuthService;
import tg.ngstars.auth.service.PasswordService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.net.URI;

@RestController
@RequestMapping("/api/public/auth")
@RequiredArgsConstructor
public class AuthController {
    private final AuthService authService;
    private final PasswordService passwordService;

    @PostMapping("/register")
    public ResponseEntity<Void> register(@Valid @RequestBody RegisterRequest request) {
        var user = authService.register(request);
        return ResponseEntity.created(URI.create("/api/users/" + user.getId())).build();
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody AuthRequest request) {
        var user = authService.authenticate(request);
        return ResponseEntity.ok(new AuthResponse("mock-access-token", "mock-refresh-token", 3600L, "Bearer"));
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<Void> forgotPassword(@Valid @RequestBody PasswordResetRequest request) {
        passwordService.createResetToken(request.email());
        return ResponseEntity.ok().build();
    }

    @PostMapping("/reset-password")
    public ResponseEntity<Void> resetPassword(@Valid @RequestBody PasswordResetConfirm request) {
        passwordService.resetPassword(request.token(), request.newPassword());
        return ResponseEntity.ok().build();
    }
}
