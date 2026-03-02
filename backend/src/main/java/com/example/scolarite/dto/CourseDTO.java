package com.example.scolarite.dto;

public record CourseDTO(Long id, String name, String code, String description, Integer credits, String semester,
                Long teacherId, String teacherName) {
}
