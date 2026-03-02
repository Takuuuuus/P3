package com.example.scolarite.service;

import com.example.scolarite.dto.StatsDTO;
import com.example.scolarite.repository.StudentRepository;
import com.example.scolarite.repository.TeacherRepository;
import com.example.scolarite.repository.CourseRepository;
import com.example.scolarite.repository.EnrollmentRepository;
import com.example.scolarite.entity.Enrollment;
import com.example.scolarite.enums.EnrollmentStatus;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class StatsService {
    private final StudentRepository studentRepo;
    private final TeacherRepository teacherRepo;
    private final CourseRepository courseRepo;
    private final EnrollmentRepository enrollmentRepo;

    public StatsDTO getStats() {
        long students = studentRepo.count();
        long teachers = teacherRepo.count();
        long courses = courseRepo.count();
        long totalEnrollments = enrollmentRepo.count();

        List<Enrollment> enrollments = enrollmentRepo.findAll();
        double avgGrade = enrollments.stream().filter(e -> e.getGrade() != null)
                .mapToDouble(Enrollment::getGrade).average().orElse(0.0);

        long completed = enrollments.stream().filter(e -> e.getStatus() == EnrollmentStatus.COMPLETED).count();
        double rate = totalEnrollments > 0 ? (completed * 100.0 / totalEnrollments) : 0;

        return new StatsDTO(students, teachers, courses, Math.round(avgGrade * 10.0) / 10.0, rate);
    }
}
