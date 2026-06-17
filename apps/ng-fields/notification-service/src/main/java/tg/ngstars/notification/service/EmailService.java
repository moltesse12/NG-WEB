package tg.ngstars.notification.service;
import tg.ngstars.notification.dto.EmailRequest;
import tg.ngstars.notification.dto.EmailResponse;
import com.resend.Resend;
import com.resend.core.exception.ResendException;
import com.resend.services.emails.model.CreateEmailOptions;
import com.resend.services.emails.model.CreateEmailResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
@Slf4j
public class EmailService {

    private final Resend resend;
    private final String fromEmail;

    public EmailService(@Value("${resend.api-key:}") String apiKey,
                        @Value("${resend.from-email:noreply@ng-fields.com}") String fromEmail) {
        this.fromEmail = fromEmail;
        if (apiKey != null && !apiKey.isBlank() && !apiKey.equals("test_api_key")) {
            this.resend = new Resend(apiKey);
            log.info("Resend client initialized");
        } else {
            this.resend = null;
            log.warn("Resend API key not configured. Email sending will be mocked.");
        }
    }

    public EmailResponse sendEmail(EmailRequest request) {
        if (resend == null) {
            log.info("Mock sending email to: {}, subject: {}", request.to(), request.subject());
            return new EmailResponse("mock-id-12345", "sent", "Email sent (mock)");
        }

        try {
            var options = CreateEmailOptions.builder()
                .from(fromEmail)
                .to(request.to())
                .subject(request.subject())
                .text(request.html() ? null : request.body())
                .html(request.html() ? request.body() : null)
                .build();

            CreateEmailResponse response = resend.emails().send(options);
            log.info("Email sent successfully to: {}, id: {}", request.to(), response.getId());
            return new EmailResponse(response.getId(), "sent", "Email sent successfully");
        } catch (ResendException e) {
            log.error("Failed to send email to: {}", request.to(), e);
            return new EmailResponse(null, "failed", e.getMessage());
        }
    }
}
