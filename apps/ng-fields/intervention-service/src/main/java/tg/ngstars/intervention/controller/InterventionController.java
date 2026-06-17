package tg.ngstars.intervention.controller;
import tg.ngstars.intervention.dto.InterventionRequest;
import tg.ngstars.intervention.entity.Intervention;
import tg.ngstars.intervention.service.InterventionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.net.URI;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/interventions")
@RequiredArgsConstructor
public class InterventionController {
    private final InterventionService interventionService;

    @PostMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('TECHNICIAN')")
    public ResponseEntity<Void> createIntervention(@Valid @RequestBody InterventionRequest request) {
        var intervention = interventionService.createIntervention(request);
        return ResponseEntity.created(URI.create("/api/interventions/" + intervention.getId())).build();
    }

    @GetMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Intervention> getIntervention(@PathVariable UUID id) {
        return ResponseEntity.ok(interventionService.getIntervention(id));
    }

    @GetMapping
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<Intervention>> getAllInterventions() {
        return ResponseEntity.ok(interventionService.getAllInterventions());
    }

    @GetMapping("/by-client/{clientId}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<Intervention>> getByClient(@PathVariable UUID clientId) {
        return ResponseEntity.ok(interventionService.getInterventionsByClient(clientId));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('TECHNICIAN')")
    public ResponseEntity<Intervention> updateIntervention(@PathVariable UUID id, @Valid @RequestBody InterventionRequest request) {
        return ResponseEntity.ok(interventionService.updateIntervention(id, request));
    }
}
