package com.example.scolarite.service;

import com.example.scolarite.dto.CourseDTO;
import com.example.scolarite.entity.Course;
import com.example.scolarite.repository.CourseRepository;
import com.example.scolarite.repository.TeacherRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CourseService {
    private final CourseRepository repository;
    private final TeacherRepository teacherRepository;

    private CourseDTO mapToDTO(Course c) {
        return new CourseDTO(c.getId(), c.getName(), c.getCode(), c.getDescription(), c.getCredits(), c.getSemester(),
                c.getTeacher() != null ? c.getTeacher().getId() : null,
                c.getTeacher() != null ? c.getTeacher().getFirstName() + " " + c.getTeacher().getLastName() : null);
    }

    private Course mapToEntity(CourseDTO dto, Course c) {
        c.setName(dto.name());
        c.setCode(dto.code());
        c.setDescription(dto.description());
        c.setCredits(dto.credits());
        c.setSemester(dto.semester());
        if (dto.teacherId() != null) {
            c.setTeacher(teacherRepository.findById(dto.teacherId()).orElse(null));
        }
        return c;
    }

    public List<CourseDTO> findAll() {
        return repository.findAll().stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    public CourseDTO save(CourseDTO dto) {
        return mapToDTO(repository.save(mapToEntity(dto, new Course())));
    }

    public CourseDTO update(Long id, CourseDTO dto) {
        return repository.findById(id).map(c -> mapToDTO(repository.save(mapToEntity(dto, c)))).orElse(null);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
