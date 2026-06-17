package tg.ngstars.client.service;
import tg.ngstars.client.dto.ClientRequest;
import tg.ngstars.client.entity.Client;
import tg.ngstars.client.repository.ClientRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class ClientService {
    private final ClientRepository clientRepository;

    @Transactional
    public Client createClient(ClientRequest request) {
        if (clientRepository.existsByCode(request.code())) {
            throw new IllegalArgumentException("Client code already exists");
        }
        var client = Client.builder()
            .code(request.code())
            .companyName(request.companyName())
            .address(request.address())
            .phone(request.phone())
            .email(request.email())
            .siret(request.siret())
            .active(true)
            .build();
        return clientRepository.save(client);
    }

    public Client getClient(UUID id) {
        return clientRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Client not found"));
    }

    public List<Client> getAllClients() {
        return clientRepository.findAll();
    }

    @Transactional
    public Client updateClient(UUID id, ClientRequest request) {
        var client = getClient(id);
        client.setCompanyName(request.companyName());
        client.setAddress(request.address());
        client.setPhone(request.phone());
        client.setEmail(request.email());
        client.setSiret(request.siret());
        return clientRepository.save(client);
    }

    @Transactional
    public void deleteClient(UUID id) {
        clientRepository.deleteById(id);
    }
}
