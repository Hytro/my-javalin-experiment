package com.marius.model;

public class TransformRequest {
    private String text;
    
    public TransformRequest() {}

    public TransformRequest(String text) {
        this.text = text;
    }

    public String getText() {
        return text;
    }

    public void setText(String text) {
        this.text = text;
    }
}
