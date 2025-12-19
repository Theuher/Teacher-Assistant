package com.teahcer_assistant.auth_Service.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AuthResponse {
    private String token;
    private String message;
    private TeacherDto teacher;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class TeacherDto {
        private String id;
        private String email;
        private String firstName;
        private String lastName;
    }
}
