package com.example.demo.service;
import java.util.*;
import com.example.demo.repository.*;
import com.example.demo.entity.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class StudentService {
    @Autowired
    private final StudentRepository studentRepository;
    
    public Student saveStudent(Student student)
    {
        return studentRepository.save(student);
    }
    public List<Student> getAllStudents()
    {
        return studentRepository.findAll();
    }
    public Student getStudentById(Long id)
    {
        return studentRepository.findById(id).orElseThrow(()->new ResourceNotFoundException("Studetn not found"));
    }
    public Student updateStudent(Long id,Student stud)
    {
        Student student=getStudentById(id);
        student.setName(stud.getName());
        student.setEmail(stud.getEmail());
        if(stud.getAddress()!=null)
        {
            student.setAddress(stud.getAddress());
        }
        if(stud.getCourse()!=null)
        {
            student.getCourse().clear();
            student.setCourse(stud.getCourse());
        }
        studentRepository.save(student);
    }
    public void deleteStudent(Long id)
    {
        Student student=getStudentById(id);
        studentRepository.delete(student);
    }
}
