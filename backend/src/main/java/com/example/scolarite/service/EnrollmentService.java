package com.example.scolarite.service;

import com.example.scolarite.dto.EnrollmentDTO;
import com.example.scolarite.entity.Enrollment;
import com.example.scolarite.repository.EnrollmentRepository;
import com.example.scolarite.repository.StudentRepository;
import com.example.scolarite.repository.CourseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class EnrollmentService {
    private final EnrollmentRepository repository;
    private final StudentRepository studentRepository;
    private final CourseRepository courseRepository;

    private EnrollmentDTO mapToDTO(Enrollment e) {
        return new EnrollmentDTO(e.getId(),
                e.getStudent() != null ? e.getStudent().getId() : null,
                e.getStudent() != null ? e.getStudent().getFirstName() + " " + e.getStudent().getLastName() : null,
                e.getCourse() != null ? e.getCourse().getId() : null,
                e.getCourse() != null ? e.getCourse().getName() : null,
                e.getGrade(), e.getEnrollmentDate(), e.getStatus());
    }

    private Enrollment mapToEntity(EnrollmentDTO dto, Enrollment e) {
        e.setGrade(dto.grade());
        e.setEnrollmentDate(dto.enrollmentDate());
        e.setStatus(dto.status());
        if (dto.studentId() != null)
            e.setStudent(studentRepository.findById(dto.studentId()).orElse(null));
        if (dto.courseId() != null)
            e.setCourse(courseRepository.findById(dto.courseId()).orElse(null));
        return e;
    }

    public List<EnrollmentDTO> findAll() {
        return repository.findAll().stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    public EnrollmentDTO save(EnrollmentDTO dto) {
        return mapToDTO(repository.save(mapToEntity(dto, new Enrollment())));
    }

    public EnrollmentDTO update(Long id, EnrollmentDTO dto) {
        return repository.findById(id).map(e -> mapToDTO(repository.save(mapToEntity(dto, e)))).orElse(null);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
