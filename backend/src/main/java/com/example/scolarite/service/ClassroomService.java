package com.example.scolarite.service;

import com.example.scolarite.dto.ClassroomDTO;
import com.example.scolarite.entity.Classroom;
import com.example.scolarite.repository.ClassroomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ClassroomService {
    private final ClassroomRepository repository;

    private ClassroomDTO mapToDTO(Classroom c) {
        return new ClassroomDTO(c.getId(), c.getName(), c.getBuilding(), c.getCapacity());
    }

    private Classroom mapToEntity(ClassroomDTO dto, Classroom c) {
        c.setName(dto.name());
        c.setBuilding(dto.building());
        c.setCapacity(dto.capacity());
        return c;
    }

    public List<ClassroomDTO> findAll() {
        return repository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public ClassroomDTO findById(Long id) {
        return repository.findById(id)
                .map(this::mapToDTO)
                .orElseThrow(() -> new RuntimeException("Classroom not found"));
    }

    public ClassroomDTO save(ClassroomDTO dto) {
        Classroom entity = mapToEntity(dto, new Classroom());
        return mapToDTO(repository.save(entity));
    }

    public ClassroomDTO update(Long id, ClassroomDTO dto) {
        Classroom existing = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Classroom not found"));

        return mapToDTO(repository.save(mapToEntity(dto, existing)));
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
