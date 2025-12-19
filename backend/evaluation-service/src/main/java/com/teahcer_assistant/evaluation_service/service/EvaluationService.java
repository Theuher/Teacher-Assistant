package com.teahcer_assistant.evaluation_service.service;

import com.teahcer_assistant.evaluation_service.dto.EvaluationRequest;
import com.teahcer_assistant.evaluation_service.model.Evaluation;
import com.teahcer_assistant.evaluation_service.model.NotebookMapping;
import com.teahcer_assistant.evaluation_service.repository.EvaluationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import java.time.Duration;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class EvaluationService {

    private final EvaluationRepository evaluationRepository;

    @Value("${foreign.api.url:https://api.example.com/evaluate}")
    private String foreignApiUrl;

    private WebClient webClient;

    private WebClient getWebClient() {
        if (webClient == null) {
            webClient = WebClient.builder()
                    .baseUrl(foreignApiUrl)
                    .build();
        }
        return webClient;
    }

    public Evaluation createEvaluation(String teacherId, EvaluationRequest request) {
        Evaluation evaluation = new Evaluation();
        evaluation.setTeacherId(teacherId);
        evaluation.setQuestionText(request.getQuestionText());
        evaluation.setQuestionImageUrl(request.getQuestionImageUrl());
        evaluation.setNotebookImageUrl(request.getNotebookImageUrl());
        evaluation.setNotebookMappings(request.getNotebookMappings());
        evaluation.setCreatedAt(LocalDateTime.now());
        evaluation.setUpdatedAt(LocalDateTime.now());
        evaluation.setForeignApiStatus("pending");

        // Save evaluation first
        evaluation = evaluationRepository.save(evaluation);

        // Call foreign API asynchronously
        callForeignApi(evaluation);

        return evaluation;
    }

    private void callForeignApi(Evaluation evaluation) {
        // Prepare payload for foreign API
        Map<String, Object> payload = new HashMap<>();
        payload.put("questionText", evaluation.getQuestionText());
        payload.put("questionImageUrl", evaluation.getQuestionImageUrl());
        payload.put("notebookImageUrl", evaluation.getNotebookImageUrl());
        
        // Add notebook mappings with index information
        Map<String, Object> notebookInfo = new HashMap<>();
        for (NotebookMapping mapping : evaluation.getNotebookMappings()) {
            Map<String, Object> notebookData = new HashMap<>();
            notebookData.put("index", mapping.getIndex());
            notebookData.put("studentId", mapping.getStudentId());
            notebookData.put("studentCode", mapping.getStudentCode());
            notebookData.put("studentName", mapping.getStudentName());
            notebookInfo.put("notebook_" + mapping.getIndex(), notebookData);
        }
        payload.put("notebookMappings", notebookInfo);

        // Call foreign API
        getWebClient().post()
                .uri("/evaluate")
                .contentType(MediaType.APPLICATION_JSON)
                .bodyValue(payload)
                .retrieve()
                .bodyToMono(Map.class)
                .timeout(Duration.ofSeconds(30))
                .subscribe(
                        response -> {
                            // Update evaluation with successful response
                            @SuppressWarnings("unchecked")
                            Map<String, Object> responseMap = (Map<String, Object>) response;
                            evaluation.setForeignApiResponse(responseMap);
                            evaluation.setForeignApiStatus("success");
                            
                            // Extract summary if available
                            if (responseMap.containsKey("summary")) {
                                evaluation.setSummary(responseMap.get("summary").toString());
                            } else if (responseMap.containsKey("result")) {
                                evaluation.setSummary(responseMap.get("result").toString());
                            } else {
                                evaluation.setSummary(responseMap.toString());
                            }
                            
                            evaluation.setUpdatedAt(LocalDateTime.now());
                            evaluationRepository.save(evaluation);
                        },
                        error -> {
                            // Update evaluation with error
                            Map<String, Object> errorResponse = new HashMap<>();
                            errorResponse.put("error", error.getMessage());
                            errorResponse.put("status", "error");
                            
                            evaluation.setForeignApiResponse(errorResponse);
                            evaluation.setForeignApiStatus("error");
                            evaluation.setSummary("Failed to get response from foreign API: " + error.getMessage());
                            evaluation.setUpdatedAt(LocalDateTime.now());
                            evaluationRepository.save(evaluation);
                        }
                );
    }

    public java.util.List<Evaluation> getAllEvaluations(String teacherId) {
        return evaluationRepository.findByTeacherId(teacherId);
    }

    public Evaluation getEvaluationById(String id, String teacherId) {
        return evaluationRepository.findById(id)
                .filter(eval -> eval.getTeacherId().equals(teacherId))
                .orElseThrow(() -> new RuntimeException("Evaluation not found"));
    }
}

