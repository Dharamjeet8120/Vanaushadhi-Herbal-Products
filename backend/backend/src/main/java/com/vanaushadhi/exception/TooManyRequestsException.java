package com.vanaushadhi.exception;

/** 429 — ek hi IP se bahut zyada enquiries. */
public class TooManyRequestsException extends RuntimeException {
    public TooManyRequestsException(String message) {
        super(message);
    }
}
