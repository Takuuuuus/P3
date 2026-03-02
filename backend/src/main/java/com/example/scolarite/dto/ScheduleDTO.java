package com.example.scolarite.dto;

import java.time.LocalTime;

public record ScheduleDTO(Long id, Long courseId, String courseName, String classroomName, String dayOfWeek,
                LocalTime startTime, LocalTime endTime) {
}
