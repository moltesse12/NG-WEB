package tg.ngstars.intervention.repository;
import tg.ngstars.intervention.entity.Intervention;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface InterventionRepository extends JpaRepository<Intervention, UUID> {
    Optional<Intervention> findByInterventionNumber(String interventionNumber);
    List<Intervention> findByClientId(UUID clientId);
    List<Intervention> findByAssignedTo(String assignedTo);
    List<Intervention> findByStatus(String status);
}
