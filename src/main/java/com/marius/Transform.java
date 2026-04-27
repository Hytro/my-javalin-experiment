package com.marius;

import java.util.regex.Pattern;
import java.util.regex.Matcher;

public class Transform {

    private static final Pattern WORD = Pattern.compile("\\S+");
     
    public String transformText(String text) {
        if (text == null || text.isEmpty()) {
            return text;
        }

        Matcher m = WORD.matcher(text);
        StringBuilder sb = new StringBuilder();
        while (m.find()) {
            String w = m.group();
            m.appendReplacement(sb,
                Matcher.quoteReplacement(Character.toUpperCase(w.charAt(0)) + w.substring(1)));
        }
        return sb.toString();
    }

    public String randomColor() {
        int r = (int) (Math.random() * 256);
        int g = (int) (Math.random() * 256);
        int b = (int) (Math.random() * 256);
        return String.format("#%02x%02x%02x", r, g, b);
    }
}
