package tg.ngstars.intervention.repository;
import tg.ngstars.intervention.entity.InterventionReport;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
import java.util.UUID;

public interface InterventionReportRepository extends JpaRepository<InterventionReport, UUID> {
    Optional<InterventionReport> findByInterventionId(UUID interventionId);
}
