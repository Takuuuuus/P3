package com.example.scolarite.service;

import com.example.scolarite.dto.TeacherDTO;
import com.example.scolarite.entity.Teacher;
import com.example.scolarite.repository.TeacherRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TeacherService {
    private final TeacherRepository repository;

    private TeacherDTO mapToDTO(Teacher t) {
        return new TeacherDTO(t.getId(), t.getFirstName(), t.getLastName(), t.getEmail(), t.getSpeciality(),
                t.getDepartment());
    }

    private Teacher mapToEntity(TeacherDTO dto, Teacher t) {
        t.setFirstName(dto.firstName());
        t.setLastName(dto.lastName());
        t.setEmail(dto.email());
        t.setSpeciality(dto.speciality());
        t.setDepartment(dto.department());
        return t;
    }

    public List<TeacherDTO> findAll() {
        return repository.findAll().stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    public TeacherDTO save(TeacherDTO dto) {
        return mapToDTO(repository.save(mapToEntity(dto, new Teacher())));
    }

    public TeacherDTO update(Long id, TeacherDTO dto) {
        return repository.findById(id).map(t -> mapToDTO(repository.save(mapToEntity(dto, t)))).orElse(null);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
