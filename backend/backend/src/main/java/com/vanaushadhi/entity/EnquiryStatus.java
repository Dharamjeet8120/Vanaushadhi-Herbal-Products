package com.vanaushadhi.entity;

/** Enquiry ka follow-up status (simple sales pipeline). */
public enum EnquiryStatus {
    NEW,        // abhi kisi ne dekha / jawab nahi diya
    CONTACTED,  // customer se baat / reply ho gaya
    QUOTED,     // price / quotation bhej diya
    CLOSED,     // deal ho gayi ya band
    SPAM        // fake / spam enquiry
}
