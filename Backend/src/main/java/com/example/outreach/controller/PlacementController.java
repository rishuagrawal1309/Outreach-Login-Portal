package com.example.outreach.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import jakarta.validation.Valid;

import java.util.List;

import com.example.outreach.dto.PlacementCreateRequest;
import com.example.outreach.entity.Placement;
import com.example.outreach.service.PlacementService;

@RestController
@RequestMapping("/api/placements")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class PlacementController {

    private final PlacementService placementService;

    @GetMapping
    public ResponseEntity<List<Placement>> getAll() {
        return ResponseEntity.ok(placementService.getAll());
    }
    // Create Placement
    @PostMapping
    public ResponseEntity<Placement> create(@Valid @RequestBody PlacementCreateRequest req) {

        if (req.getOrganisationId() == null || req.getOrganisationId() <= 0) {
            throw new IllegalArgumentException("Invalid organisation ID");
        }

        Placement created = placementService.createPlacement(req);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    // ✅ Get Placement by ID (NEW METHOD)
    @GetMapping("/{id}")
    public ResponseEntity<Placement> getById(@PathVariable Integer id) {

        if (id == null || id <= 0) {
            throw new IllegalArgumentException("Invalid placement ID");
        }

        Placement placement = placementService.getById(id);
        return ResponseEntity.ok(placement);
    }

    // Delete Placement by ID
    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable Integer id) {

        if (id == null || id <= 0) {
            throw new IllegalArgumentException("Invalid placement ID");
        }

        placementService.deleteById(id);

        return ResponseEntity.ok("Placement deleted successfully");
    }

    // Update Placement by ID
    @PutMapping("/{id}")
    public ResponseEntity<Placement> update(
            @PathVariable Integer id,
            @Valid @RequestBody PlacementCreateRequest req) {

        if (id == null || id <= 0) {
            throw new IllegalArgumentException("Invalid placement ID");
        }

        Placement updated = placementService.updatePlacement(id, req);
        return ResponseEntity.ok(updated);
    }


    // Filter Placements
    @GetMapping("/filter")
    public ResponseEntity<List<Placement>> filterPlacements(
            @RequestParam(required = false) Integer domainId,
            @RequestParam(required = false) Integer specialisationId,
            @RequestParam(required = false) Float minGrade
    )
    {
        List<Placement> placements = placementService.filterPlacements(domainId, specialisationId, minGrade);
        return ResponseEntity.ok(placements);
    }
}
