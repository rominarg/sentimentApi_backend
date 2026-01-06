package com.sentiment.sentimentAPI.service;
import org.springframework.stereotype.Service;
import com.sentiment.sentimentAPI.dto.Resultado;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;
@Service
public class PythonService {
    private final String PYTHON_URL = "http://localhost:5000/predict";
    private final RestTemplate restTemplate = new RestTemplate();

    public Resultado obtenerPrediccion(String texto) {
        try {
            Map<String, String> request = new HashMap<>();
            request.put("text", texto);
            Map<String, Object> response = restTemplate.postForObject(PYTHON_URL, request, Map.class);

            if (response != null) {
                String prev = (String) response.get("prevision");
                Object probObj = response.get("probabilidad");
                Double prob = (probObj instanceof Number) ? ((Number) probObj).doubleValue() : 0.0;
                return new Resultado(texto, prev, prob);
            }
        } catch (Exception e) {
            System.err.println("Error Python: " + e.getMessage());
            return new Resultado(texto, "Error", 0.0);
        }
        return null;
    }
}
