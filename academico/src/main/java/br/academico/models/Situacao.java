package br.academico.models;

public enum Situacao {
    DISPONIVEL("Disponível"),
    ALUGADO("Alugado");

    private final String situacao;

    Situacao(String situacao){
        this.situacao = situacao;
    }

    public String getSituacao(){
        return situacao;
    }
}
