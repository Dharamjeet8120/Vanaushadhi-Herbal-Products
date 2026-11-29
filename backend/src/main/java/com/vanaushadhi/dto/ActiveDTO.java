package com.vanaushadhi.dto;

import jakarta.validation.constraints.NotNull;

/** PATCH /api/products/{id}/status  { "active": true } */
public class ActiveDTO {
    @NotNull private Boolean active;

    public Boolean getActive() { return active; }
    public void setActive(Boolean active) { this.active = active; }
}
