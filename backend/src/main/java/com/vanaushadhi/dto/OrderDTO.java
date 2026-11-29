package com.vanaushadhi.dto;

import jakarta.validation.constraints.NotEmpty;
import java.util.List;

/** Categories ka naya order: { "ids": [3, 1, 2] } */
public class OrderDTO {
    @NotEmpty private List<Long> ids;

    public List<Long> getIds() { return ids; }
    public void setIds(List<Long> ids) { this.ids = ids; }
}
