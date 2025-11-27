package com.example.outreach.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "placement_filter")
@Data
public class PlacementFilter {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    // Every filter must belong to a placement
    @ManyToOne(optional = false)
    @JoinColumn(name = "placement_id", nullable = false)
    private Placement placement;

    // Domain filter is optional (only if domainIds were sent)
    @ManyToOne
    @JoinColumn(name = "domain_id")
    private Domain domain;

    // Specialisation filter is optional
    @ManyToOne
    @JoinColumn(name = "specialisation_id")
    private Specialisation specialisation;
}
