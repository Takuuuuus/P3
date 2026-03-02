package com.example.scolarite.dto;

import com.example.scolarite.enums.StudentStatus;
import java.time.LocalDate;

public record StudentDTO(Long id, String firstName, String lastName, String email, String phone, LocalDate dateOfBirth,
                LocalDate enrollmentDate, StudentStatus status) {
}
