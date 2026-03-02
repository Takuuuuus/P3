package com.example.scolarite.service;

import com.example.scolarite.dto.StudentDTO;
import com.example.scolarite.entity.Student;
import com.example.scolarite.repository.StudentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class StudentService {
    private final StudentRepository repository;

    private StudentDTO mapToDTO(Student s) {
        return new StudentDTO(s.getId(), s.getFirstName(), s.getLastName(), s.getEmail(), s.getPhone(),
                s.getDateOfBirth(), s.getEnrollmentDate(), s.getStatus());
    }

    private Student mapToEntity(StudentDTO dto, Student s) {
        s.setFirstName(dto.firstName());
        s.setLastName(dto.lastName());
        s.setEmail(dto.email());
        s.setPhone(dto.phone());
        s.setDateOfBirth(dto.dateOfBirth());
        s.setEnrollmentDate(dto.enrollmentDate());
        s.setStatus(dto.status());
        return s;
    }

    public List<StudentDTO> findAll() {
        return repository.findAll().stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    public StudentDTO save(StudentDTO dto) {
        return mapToDTO(repository.save(mapToEntity(dto, new Student())));
    }

    public StudentDTO update(Long id, StudentDTO dto) {
        return repository.findById(id).map(s -> mapToDTO(repository.save(mapToEntity(dto, s)))).orElse(null);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
