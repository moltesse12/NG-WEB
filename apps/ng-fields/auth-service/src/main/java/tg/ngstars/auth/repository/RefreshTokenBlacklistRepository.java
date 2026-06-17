package tg.ngstars.auth.repository;
import tg.ngstars.auth.entity.RefreshTokenBlacklist;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
import java.util.UUID;

public interface RefreshTokenBlacklistRepository extends JpaRepository<RefreshTokenBlacklist, UUID> {
    Optional<RefreshTokenBlacklist> findByTokenId(String tokenId);
    boolean existsByTokenId(String tokenId);
}
