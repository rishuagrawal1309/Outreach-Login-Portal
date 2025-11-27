package com.example.outreach.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name="placement")
@Data
public class Placement {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name="placement_id")
    private Integer id;

    @ManyToOne
    @JoinColumn(name="organisation_id")
    private Organisation organisation;
    private String profile;
    private String description;
    @Column(name="minimum_grade")
    private Float minimumGrade;
    @Column(name="maximum_intake")
    private Integer maximumIntake;
}
