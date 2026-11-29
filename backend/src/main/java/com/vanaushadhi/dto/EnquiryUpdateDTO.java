package com.vanaushadhi.dto;

import com.vanaushadhi.entity.EnquiryStatus;
import jakarta.validation.constraints.Size;

/** PATCH /api/enquiries/{id} — jo field bheja jaye wahi badalta hai. */
public class EnquiryUpdateDTO {
    private EnquiryStatus status;
    @Size(max = 5000) private String adminNotes;

    public EnquiryStatus getStatus() { return status; }
    public void setStatus(EnquiryStatus status) { this.status = status; }
    public String getAdminNotes() { return adminNotes; }
    public void setAdminNotes(String adminNotes) { this.adminNotes = adminNotes; }
}
