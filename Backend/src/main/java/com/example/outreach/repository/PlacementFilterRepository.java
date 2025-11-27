package com.example.outreach.repository;

import com.example.outreach.entity.PlacementFilter;
import com.example.outreach.entity.Placement;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PlacementFilterRepository extends JpaRepository<PlacementFilter, Integer> {
    List<PlacementFilter> findByPlacement(Placement placement);
}
