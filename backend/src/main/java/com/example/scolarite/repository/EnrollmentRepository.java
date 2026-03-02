package com.example.scolarite.repository;

import com.example.scolarite.entity.Enrollment;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {
    long countByStatus(com.example.scolarite.enums.EnrollmentStatus status);
}
