package com.marius.model;

public class TransformResponse {
    private String transformedText;
    private String randomColor;

    public TransformResponse() {}

    public TransformResponse(String transformedText, String randomColor) {
        this.transformedText = transformedText;
        this.randomColor = randomColor;
    }

    public String getTransformedText() {
        return transformedText;
    }

    public void setTransformedText(String transformedText) {
        this.transformedText = transformedText;
    }

    public String getRandomColor() {
        return randomColor;
    }

    public void setRandomColor(String randomColor) {
        this.randomColor = randomColor;
    }
}
