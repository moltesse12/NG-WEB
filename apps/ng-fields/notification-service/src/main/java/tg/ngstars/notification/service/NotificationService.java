package tg.ngstars.notification.service;
import tg.ngstars.notification.dto.EmailRequest;
import tg.ngstars.notification.dto.NotificationRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class NotificationService {
    private final EmailService emailService;

    public void sendNotification(NotificationRequest request) {
        log.info("Processing notification for user {}: type={}, title={}", request.userId(), request.type(), request.title());
        
        var emailReq = new EmailRequest(
            "user@example.com",
            request.title(),
            request.message(),
            true
        );
        var response = emailService.sendEmail(emailReq);
        log.info("Notification email result: {}", response);
    }
}
