package tg.ngstars.auth.dto;
public record AuthResponse(String accessToken, String refreshToken, long expiresIn, String tokenType) {}
