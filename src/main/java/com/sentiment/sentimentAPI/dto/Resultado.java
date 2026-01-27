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

        if ("Positivo".equalsIgnoreCase(prevision)) {
            this.estiloClase = "bg-emerald-500/20 text-emerald-400 border-emerald-500/30";
        } else if ("Negativo".equalsIgnoreCase(prevision)) {
            this.estiloClase = "bg-rose-500/20 text-rose-400 border-rose-500/30";
        } else {
            this.estiloClase = "bg-slate-500/20 text-slate-400 border-slate-500/30";
        }
    }

    public String getTexto() { return texto; }
    public String getPrevision() { return prevision; }
    public String getEstiloClase() { return estiloClase; }
    public double getProbabilidad() { return probabilidad; }
    public String getProbabilidadPorcentaje() { return Math.round(probabilidad * 100) + "%"; }
}
