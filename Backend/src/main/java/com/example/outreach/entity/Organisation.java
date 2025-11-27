package com.example.outreach.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "organisations")
@Data
public class Organisation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "organisation_id")
    private Integer id;

    @Column(nullable = false)
    private String name;

    // Address is optional (NULL allowed in DB)
    @Column(nullable = true)
    private String address;
}
