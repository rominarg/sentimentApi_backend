package com.sentiment.sentimentAPI.dto;

public class Resultado {
    private String texto;
    private String prevision;
    private double probabilidad;
    private String estiloClase;

    public Resultado(String texto, String prevision, double probabilidad) {
        this.texto = texto;
        this.prevision = prevision;
        this.probabilidad = probabilidad;
        // Lógica visual
        if ("Positivo".equalsIgnoreCase(prevision)) this.estiloClase = "text-success fw-bold";
        else if ("Negativo".equalsIgnoreCase(prevision)) this.estiloClase = "text-danger fw-bold";
        else this.estiloClase = "text-muted fw-bold";
    }

    public String getTexto() { return texto; }
    public String getPrevision() { return prevision; }
    public String getEstiloClase() { return estiloClase; }
    public String getProbabilidadPorcentaje() { return Math.round(probabilidad * 100) + "%"; }
}
