package tg.ngstars.intervention;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.ComponentScan;
@SpringBootApplication
@ComponentScan(basePackages = {"tg.ngstars.intervention", "tg.ngstars.shared"})
public class InterventionServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(InterventionServiceApplication.class, args);
    }
}
