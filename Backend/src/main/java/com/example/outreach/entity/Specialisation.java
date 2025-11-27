package com.example.outreach.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "specialisation")
@Data
public class Specialisation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "specialisation_id")
    private Integer id;

    @Column(nullable = false)
    private String name;
}
