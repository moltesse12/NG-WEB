package tg.ngstars.auth.config;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@Configuration
@Profile("test")
public class TestSecurityConfig {
    
    @Bean
    public UserDetailsService userDetailsService() {
        var manager = new InMemoryUserDetailsManager();
        manager.createUser(User.withUsername("test@example.com")
            .password(new BCryptPasswordEncoder().encode("password123"))
            .roles("USER")
            .build());
        return manager;
    }

    @Bean
    public JwtDecoder jwtDecoder() {
        return token -> { throw new UnsupportedOperationException("JWT decoding not supported in tests"); };
    }
}
