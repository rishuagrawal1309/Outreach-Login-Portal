package com.example.outreach.service;

import com.example.outreach.dto.PlacementCreateRequest;
import com.example.outreach.entity.Placement;
import com.example.outreach.entity.PlacementFilter;
import com.example.outreach.repository.DomainRepository;
import com.example.outreach.repository.OrganisationRepository;
import com.example.outreach.repository.PlacementFilterRepository;
import com.example.outreach.repository.PlacementRepository;
import com.example.outreach.repository.SpecialisationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PlacementService {

    private final OrganisationRepository organisationRepo;
    private final DomainRepository domainRepo;
    private final SpecialisationRepository specRepo;
    private final PlacementRepository placementRepo;
    private final PlacementFilterRepository filterRepo;

    @Transactional
    public Placement createPlacement(PlacementCreateRequest req) {

        Placement placement = new Placement();
        placement.setOrganisation(
                organisationRepo.findById(req.getOrganisationId())
                        .orElseThrow(() -> new IllegalArgumentException("Organisation not found"))
        );

        placement.setProfile(req.getProfile());
        placement.setDescription(req.getDescription());
        placement.setMinimumGrade(req.getMinimumGrade());
        placement.setMaximumIntake(req.getMaximumIntake());

        placement = placementRepo.save(placement);

        // Corrected domain filters
        if (req.getDomainIds() != null) {
            for (Integer id : req.getDomainIds()) {

                var domain = domainRepo.findById(id)
                        .orElseThrow(() ->
                                new IllegalArgumentException("Domain not found with id: " + id)
                        );

                PlacementFilter pf = new PlacementFilter();
                pf.setPlacement(placement);
                pf.setDomain(domain);
                filterRepo.save(pf);
            }
        }

        // Corrected specialisation filters
        if (req.getSpecialisationIds() != null) {
            for (Integer id : req.getSpecialisationIds()) {

                var spec = specRepo.findById(id)
                        .orElseThrow(() ->
                                new IllegalArgumentException("Specialisation not found with id: " + id)
                        );

                PlacementFilter pf = new PlacementFilter();
                pf.setPlacement(placement);
                pf.setSpecialisation(spec);
                filterRepo.save(pf);
            }
        }

        return placement;
    }

    @Transactional
    public Placement updatePlacement(Integer id, PlacementCreateRequest req) {
        if (id == null || id <= 0) {
            throw new IllegalArgumentException("Invalid placement ID");
        }

        Placement placement = placementRepo.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Placement not found"));

        placement.setOrganisation(
                organisationRepo.findById(req.getOrganisationId())
                        .orElseThrow(() -> new IllegalArgumentException("Organisation not found"))
        );
        placement.setProfile(req.getProfile());
        placement.setDescription(req.getDescription());
        placement.setMinimumGrade(req.getMinimumGrade());
        placement.setMaximumIntake(req.getMaximumIntake());

        // reset filters
        List<PlacementFilter> existingFilters = filterRepo.findByPlacement(placement);
        if (!existingFilters.isEmpty()) {
            filterRepo.deleteAll(existingFilters);
        }

        if (req.getDomainIds() != null) {
            for (Integer domainId : req.getDomainIds()) {
                var domain = domainRepo.findById(domainId)
                        .orElseThrow(() -> new IllegalArgumentException("Domain not found with id: " + domainId));
                PlacementFilter pf = new PlacementFilter();
                pf.setPlacement(placement);
                pf.setDomain(domain);
                filterRepo.save(pf);
            }
        }

        if (req.getSpecialisationIds() != null) {
            for (Integer specId : req.getSpecialisationIds()) {
                var spec = specRepo.findById(specId)
                        .orElseThrow(() -> new IllegalArgumentException("Specialisation not found with id: " + specId));
                PlacementFilter pf = new PlacementFilter();
                pf.setPlacement(placement);
                pf.setSpecialisation(spec);
                filterRepo.save(pf);
            }
        }

        return placementRepo.save(placement);
    }

    public List<Placement> getAll() {
        return placementRepo.findAll();
    }
    
    @Transactional(readOnly = true)
    public Placement getById(Integer id) {
        return placementRepo.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Placement not found"));
    }

    @Transactional(readOnly = true)
    public List<Placement> filterPlacements(Integer domainId, Integer specialisationId, Float minGrade) {
        return placementRepo.filter(minGrade, domainId, specialisationId);
    }

    @Transactional
    public void deleteById(Integer id) {
        if (id == null || id <= 0) {
            throw new IllegalArgumentException("Invalid placement ID");
        }
        if (!placementRepo.existsById(id)) {
            throw new IllegalArgumentException("Placement not found");
        }
        placementRepo.deleteById(id);
    }
}
