package tg.ngstars.intervention.service;
import tg.ngstars.intervention.dto.InterventionRequest;
import tg.ngstars.intervention.entity.Intervention;
import tg.ngstars.intervention.repository.InterventionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class InterventionService {
    private final InterventionRepository interventionRepository;

    @Transactional
    public Intervention createIntervention(InterventionRequest request) {
        var intervention = Intervention.builder()
            .interventionNumber(request.interventionNumber())
            .clientId(request.clientId())
            .title(request.title())
            .description(request.description())
            .status(request.status() != null ? request.status() : "PLANNED")
            .scheduledDate(request.scheduledDate())
            .completionDate(request.completionDate())
            .assignedTo(request.assignedTo())
            .interventionType(request.interventionType())
            .build();
        return interventionRepository.save(intervention);
    }

    public Intervention getIntervention(UUID id) {
        return interventionRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Intervention not found"));
    }

    public List<Intervention> getAllInterventions() {
        return interventionRepository.findAll();
    }

    public List<Intervention> getInterventionsByClient(UUID clientId) {
        return interventionRepository.findByClientId(clientId);
    }

    @Transactional
    public Intervention updateIntervention(UUID id, InterventionRequest request) {
        var intervention = getIntervention(id);
        intervention.setTitle(request.title());
        intervention.setDescription(request.description());
        intervention.setStatus(request.status());
        intervention.setScheduledDate(request.scheduledDate());
        intervention.setCompletionDate(request.completionDate());
        intervention.setAssignedTo(request.assignedTo());
        intervention.setInterventionType(request.interventionType());
        return interventionRepository.save(intervention);
    }
}
