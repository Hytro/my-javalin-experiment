package com.marius;

import io.javalin.Javalin;
import io.javalin.http.staticfiles.Location;
import com.marius.model.TransformRequest;
import com.marius.model.TransformResponse;

public class Main {
    public static void main(String[] args) {
        buildApp().start(8080);
    }

    private static Javalin buildApp() {
        Transform transformer = new Transform();
        
        return Javalin.create(config -> {
            config.staticFiles.add("/public", Location.CLASSPATH);

            config.routes.post("/api/transform", ctx -> {
                TransformRequest request = ctx.bodyAsClass(TransformRequest.class);
                String transformedText = transformer.transformText(request.getText());
                String randomColor = transformer.randomColor();
                TransformResponse response = new TransformResponse(transformedText, randomColor);
                ctx.json(response);
            });
        });
    }
}