package com.example.scolarite.service;

import com.example.scolarite.dto.ScheduleDTO;
import com.example.scolarite.entity.Schedule;
import com.example.scolarite.repository.ScheduleRepository;
import com.example.scolarite.repository.CourseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.DayOfWeek;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ScheduleService {
    private final ScheduleRepository repository;
    private final CourseRepository courseRepository;

    private ScheduleDTO mapToDTO(Schedule s) {
        return new ScheduleDTO(s.getId(),
                s.getCourse() != null ? s.getCourse().getId() : null,
                s.getCourse() != null ? s.getCourse().getName() : null,
                s.getClassroom() != null ? s.getClassroom().getName() : null,
                s.getDayOfWeek() != null ? s.getDayOfWeek().name() : null,
                s.getStartTime(), s.getEndTime());
    }

    private Schedule mapToEntity(ScheduleDTO dto, Schedule s) {
        s.setStartTime(dto.startTime());
        s.setEndTime(dto.endTime());
        if (dto.dayOfWeek() != null)
            s.setDayOfWeek(DayOfWeek.valueOf(dto.dayOfWeek()));
        if (dto.courseId() != null)
            s.setCourse(courseRepository.findById(dto.courseId()).orElse(null));
        return s;
    }

    public List<ScheduleDTO> findAll() {
        return repository.findAll().stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    public ScheduleDTO save(ScheduleDTO dto) {
        return mapToDTO(repository.save(mapToEntity(dto, new Schedule())));
    }

    public ScheduleDTO update(Long id, ScheduleDTO dto) {
        return repository.findById(id).map(s -> mapToDTO(repository.save(mapToEntity(dto, s)))).orElse(null);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
