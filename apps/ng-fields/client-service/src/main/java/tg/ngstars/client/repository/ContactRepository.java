package tg.ngstars.client.repository;
import tg.ngstars.client.entity.Contact;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface ContactRepository extends JpaRepository<Contact, UUID> {
    List<Contact> findByClientId(UUID clientId);
}
