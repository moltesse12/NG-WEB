package tg.ngstars.client.repository;
import tg.ngstars.client.entity.Contract;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ContractRepository extends JpaRepository<Contract, UUID> {
    Optional<Contract> findByContractNumber(String contractNumber);
    List<Contract> findByClientId(UUID clientId);
}
