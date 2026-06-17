package tg.ngstars.intervention.repository;
import tg.ngstars.intervention.entity.Equipment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface EquipmentRepository extends JpaRepository<Equipment, UUID> {
    List<Equipment> findByInterventionId(UUID interventionId);
}
