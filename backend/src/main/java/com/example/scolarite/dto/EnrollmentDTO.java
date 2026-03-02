package com.example.scolarite.dto;

import com.example.scolarite.enums.EnrollmentStatus;
import java.time.LocalDate;

public record EnrollmentDTO(Long id, Long studentId, String studentName, Long courseId, String courseName, Double grade,
                LocalDate enrollmentDate, EnrollmentStatus status) {
}
