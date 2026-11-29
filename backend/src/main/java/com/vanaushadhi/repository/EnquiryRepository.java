package com.vanaushadhi.repository;

import com.vanaushadhi.entity.Enquiry;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface EnquiryRepository extends JpaRepository<Enquiry, Long>, JpaSpecificationExecutor<Enquiry> {
    List<Enquiry> findAllByOrderByCreatedAtDesc();

    /** [subject, count] — sabse zyada wale pehle */
    @Query("select e.subject, count(e) from Enquiry e group by e.subject order by count(e) desc")
    List<Object[]> countPerSubject();

    /** Purani enquiries (status column aane se pehle wali) ko NEW maan lo. */
    @Modifying
    @Query("update Enquiry e set e.status = com.vanaushadhi.entity.EnquiryStatus.NEW where e.status is null")
    int fillMissingStatus();
}
