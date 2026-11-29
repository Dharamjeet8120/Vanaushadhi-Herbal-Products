package com.vanaushadhi.exception;

/** 409 Conflict — jaise category delete jabki usme products hain. */
public class ConflictException extends RuntimeException {
    public ConflictException(String message) {
        super(message);
    }
}
