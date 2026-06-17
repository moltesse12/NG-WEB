package tg.ngstars.notification.service;
import tg.ngstars.notification.dto.EmailRequest;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
@ActiveProfiles("test")
class EmailServiceTests {

    @Autowired
    private EmailService emailService;

    @Test
    void sendEmail_shouldReturnMockResponse() {
        var request = new EmailRequest(
            "test@example.com",
            "Test Subject",
            "Test Body",
            false
        );
        var response = emailService.sendEmail(request);
        assertNotNull(response);
        assertEquals("sent", response.status());
    }

    @Test
    void sendHtmlEmail_shouldReturnMockResponse() {
        var request = new EmailRequest(
            "test@example.com",
            "HTML Test",
            "<h1>Hello</h1><p>Test body</p>",
            true
        );
        var response = emailService.sendEmail(request);
        assertNotNull(response);
        assertEquals("sent", response.status());
    }
}
