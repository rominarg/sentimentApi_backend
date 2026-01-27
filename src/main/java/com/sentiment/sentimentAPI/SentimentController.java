package com.sentiment.sentimentAPI;


import com.sentiment.sentimentAPI.dto.Resultado;
import com.sentiment.sentimentAPI.service.PythonService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import jakarta.servlet.http.HttpSession;
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.util.*;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.core.io.Resource;

@Controller
public class SentimentController {

    @Autowired
    private PythonService pythonService;

    @GetMapping("/")
    public String index() {

        return "index";
    }

@PostMapping("/procesar")
public String procesarArchivo(@RequestParam("archivo") MultipartFile file, Model model, HttpSession session) {
    List<Resultado> lista = new ArrayList<>();
    List<Double> probabilidades = new ArrayList<>();
    int pos = 0, neg = 0;

    if (!file.isEmpty()) {
        try (BufferedReader br = new BufferedReader(
                new InputStreamReader(file.getInputStream(), StandardCharsets.UTF_8))) {

            String linea;
            while ((linea = br.readLine()) != null) {
                if (linea.trim().isEmpty()) continue;

                Resultado res = pythonService.obtenerPrediccion(linea);
                if (res == null) continue;

                String prevision = res.getPrevision();
                if ("Neutro".equalsIgnoreCase(prevision) || "Neutral".equalsIgnoreCase(prevision)) {
                    continue; // eliminar neutros por completo
                }

                lista.add(res);
                probabilidades.add(res.getProbabilidad());

                if ("Positivo".equalsIgnoreCase(prevision)) pos++;
                else if ("Negativo".equalsIgnoreCase(prevision)) neg++;
            }

        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    session.setAttribute("listaResultados", lista);

    model.addAttribute("mostrarResultados", true);
    model.addAttribute("listaResultados", lista);
    model.addAttribute("probabilidades", probabilidades);
    model.addAttribute("totalPos", pos);
    model.addAttribute("totalNeg", neg);
    model.addAttribute("totalTotal", lista.size());

    return "index";
}
    @GetMapping("/download")
    public ResponseEntity<Resource> descargarCSV(HttpSession session) {
        try {
            @SuppressWarnings("unchecked")
            List<Resultado> lista = (List<Resultado>) session.getAttribute("listaResultados");

            if (lista == null || lista.isEmpty()) {
                return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
            }

            StringBuilder csvContent = new StringBuilder();
            csvContent.append("\uFEFF");
            csvContent.append("Comentario,Predicción,Probabilidad (%)\n");

            for (Resultado resultado : lista) {
                String comentario = resultado.getTexto().replace("\"", "\"\"");
                csvContent.append("\"").append(comentario).append("\",");
                csvContent.append(resultado.getPrevision()).append(",");
                csvContent.append(resultado.getProbabilidadPorcentaje()).append("\n");
            }

            ByteArrayResource resource = new ByteArrayResource(csvContent.toString().getBytes(StandardCharsets.UTF_8));

            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=reporte_sentimientos.csv")
                    .contentType(MediaType.parseMediaType("text/csv; charset=UTF-8"))
                    .body(resource);

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
}