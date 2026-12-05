package com.vanaushadhi.entity;

/** Admin se manage hone wala website content. */
public enum ContentType {
    FAQ,           // title = question, body = answer, groupName = section
    CERTIFICATION, // title = naam (IEC, FSSAI...), body = chhota description
    OEM            // OEM / private label kaam: title, body = description, imageUrl = photo, groupName = category
}
