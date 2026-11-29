package com.vanaushadhi.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Size;
import java.util.List;

/**
 * Bulk action ke liye: { "ids": [1,2,3], "action": "activate", "value": "..." }.
 * Products: action = activate | deactivate | delete
 * Enquiries: action = status (value = NEW/CONTACTED/...) | delete
 */
public class IdsActionDTO {
    @NotEmpty @Size(max = 500) private List<Long> ids;
    @NotBlank private String action;
    private String value;

    public List<Long> getIds() { return ids; }
    public void setIds(List<Long> ids) { this.ids = ids; }
    public String getAction() { return action; }
    public void setAction(String action) { this.action = action; }
    public String getValue() { return value; }
    public void setValue(String value) { this.value = value; }
}
