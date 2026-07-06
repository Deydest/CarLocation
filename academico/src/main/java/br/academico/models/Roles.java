package br.academico.models;

public enum Roles {
    CLIENTE("CLIENTE"),
    FUNCIONARIO("FUNCIONARIO");

    private String role;

    Roles(String role){
        this.role=role;
    }

    public String getRole(){
        return role;
    }
}
