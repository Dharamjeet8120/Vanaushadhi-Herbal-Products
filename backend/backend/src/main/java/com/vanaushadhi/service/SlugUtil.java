package com.vanaushadhi.service;

import java.util.Locale;

/** Website ke slugify jaisa: "Herbal Powders & Extracts" -> "herbal-powders-and-extracts" */
public final class SlugUtil {

    private SlugUtil() {}

    public static String slugify(String text) {
        if (text == null) return "";
        return text.toLowerCase(Locale.ROOT)
                .trim()
                .replace("&", " and ")
                .replaceAll("[^a-z0-9]+", "-")
                .replaceAll("(^-+|-+$)", "");
    }

    /** Khaali string ko null bana deta hai, baaki trim. */
    public static String clean(String value) {
        if (value == null) return null;
        String t = value.trim();
        return t.isEmpty() ? null : t;
    }
}
