package com.tomato.service;

import com.tomato.entity.Students;
import com.tomato.repository.StudentRepository;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Service;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    // CREATE
    public Students createStudent(Students student) {
        return studentRepository.save(student);
    }

    // READ - all
    public List<Students> getAllStudents() {
        return studentRepository.findAll();
    }

    // READ - one
    public Optional<Students> getStudentById(Long id) {
        return studentRepository.findById(id);
    }

    // UPDATE
    public Students updateStudent(Long id, Students updated) {
        return studentRepository.findById(id)
                .map(student -> {
                    student.setName(updated.getName());
                    student.setEmail(updated.getEmail());
                    student.setCourse(updated.getCourse());
                    return studentRepository.save(student);
                })
                .orElseThrow(() -> new RuntimeException("Student not found with id: " + id));
    }

    // DELETE
    public boolean deleteStudent(Long id) {
        if (!studentRepository.existsById(id)) {
            return false;
        }
        studentRepository.deleteById(id);
        return true;
    }
}
