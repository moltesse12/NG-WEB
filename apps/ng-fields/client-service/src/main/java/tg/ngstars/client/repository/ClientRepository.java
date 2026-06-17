package tg.ngstars.client.repository;
import tg.ngstars.client.entity.Client;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
import java.util.UUID;

public interface ClientRepository extends JpaRepository<Client, UUID> {
    Optional<Client> findByCode(String code);
    boolean existsByCode(String code);
}
