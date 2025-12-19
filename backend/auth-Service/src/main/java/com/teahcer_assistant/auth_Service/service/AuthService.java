package com.teahcer_assistant.auth_Service.service;

import com.teahcer_assistant.auth_Service.dto.AuthResponse;
import com.teahcer_assistant.auth_Service.dto.LoginRequest;
import com.teahcer_assistant.auth_Service.dto.RegisterRequest;
import com.teahcer_assistant.auth_Service.model.Teacher;
import com.teahcer_assistant.auth_Service.repository.TeacherRepository;
import com.teahcer_assistant.auth_Service.util.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final TeacherRepository teacherRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthResponse register(RegisterRequest request) {
        if (teacherRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Teacher with this email already exists");
        }

        Teacher teacher = new Teacher();
        teacher.setEmail(request.getEmail());
        teacher.setPassword(passwordEncoder.encode(request.getPassword()));
        teacher.setFirstName(request.getFirstName());
        teacher.setLastName(request.getLastName());
        teacher.setCreatedAt(LocalDateTime.now());
        teacher.setUpdatedAt(LocalDateTime.now());

        teacher = teacherRepository.save(teacher);

        String token = jwtUtil.generateToken(teacher.getId());

        AuthResponse.TeacherDto teacherDto = new AuthResponse.TeacherDto(
                teacher.getId(),
                teacher.getEmail(),
                teacher.getFirstName(),
                teacher.getLastName()
        );

        return new AuthResponse(token, "Teacher registered successfully", teacherDto);
    }

    public AuthResponse login(LoginRequest request) {
        Optional<Teacher> teacherOpt = teacherRepository.findByEmail(request.getEmail());
        
        if (teacherOpt.isEmpty()) {
            throw new RuntimeException("Invalid credentials");
        }

        Teacher teacher = teacherOpt.get();

        if (!passwordEncoder.matches(request.getPassword(), teacher.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }

        String token = jwtUtil.generateToken(teacher.getId());

        AuthResponse.TeacherDto teacherDto = new AuthResponse.TeacherDto(
                teacher.getId(),
                teacher.getEmail(),
                teacher.getFirstName(),
                teacher.getLastName()
        );

        return new AuthResponse(token, "Login successful", teacherDto);
    }
}

