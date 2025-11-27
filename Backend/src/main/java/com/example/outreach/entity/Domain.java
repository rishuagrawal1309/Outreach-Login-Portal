package com.example.outreach.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "domains")
@Data
public class Domain {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "domain_id")
    private Integer id;

    @Column(nullable = false)
    private String program;
}
