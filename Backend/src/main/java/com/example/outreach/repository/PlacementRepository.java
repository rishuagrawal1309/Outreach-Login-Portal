package com.example.outreach.repository;

import com.example.outreach.entity.Placement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface PlacementRepository extends JpaRepository<Placement, Integer> {

    @Query("select distinct p from Placement p left join PlacementFilter pf on pf.placement = p " +
           "where (:minGrade is null or p.minimumGrade >= :minGrade) " +
           "and (:domainId is null or pf.domain.id = :domainId) " +
           "and (:specialisationId is null or pf.specialisation.id = :specialisationId)")
    List<Placement> filter(
            @Param("minGrade") Float minGrade,
            @Param("domainId") Integer domainId,
            @Param("specialisationId") Integer specialisationId
    );
}
