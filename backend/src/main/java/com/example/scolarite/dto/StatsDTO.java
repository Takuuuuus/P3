package com.example.scolarite.dto;

public record StatsDTO(long totalStudents, long totalTeachers, long totalCourses, double averageGrade,
                double enrollmentRate) {
}
