package com.example.outreach.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;

import java.util.List;

import com.example.outreach.entity.Domain;
import com.example.outreach.entity.Organisation;
import com.example.outreach.entity.Specialisation;
import com.example.outreach.repository.DomainRepository;
import com.example.outreach.repository.OrganisationRepository;
import com.example.outreach.repository.SpecialisationRepository;

@RestController
@RequestMapping("/api/meta")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class MetaController {

    private final OrganisationRepository orgRepo;
    private final DomainRepository domainRepo;
    private final SpecialisationRepository specRepo;

    @GetMapping("/organisations")
    public ResponseEntity<List<Organisation>> organisations() {
        return ResponseEntity.ok(orgRepo.findAll());
    }

    @GetMapping("/domains")
    public ResponseEntity<List<Domain>> domains() {
        return ResponseEntity.ok(domainRepo.findAll());
    }

    @GetMapping("/specialisations")
    public ResponseEntity<List<Specialisation>> specialisations() {
        return ResponseEntity.ok(specRepo.findAll());
    }
}
