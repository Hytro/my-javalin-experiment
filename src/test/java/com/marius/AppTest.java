package com.marius;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

class AppTest {

    private Transform transform;

    @BeforeEach
    void setUp() {
        transform = new Transform();
    }

    @Test
    void transformText_lowercaseWords_areCapitalized() {
        assertThat(transform.transformText("hello world")).isEqualTo("Hello World");
    }

    @Test
    void transformText_singleWord_isCapitalized() {
        assertThat(transform.transformText("telenor")).isEqualTo("Telenor");
    }

    @Test
    void transformText_alreadyCapitalized_remainsUnchanged() {
        assertThat(transform.transformText("Hello World")).isEqualTo("Hello World");
    }

    @Test
    void transformText_onlyFirstLetterChanged_restPreserved() {
        assertThat(transform.transformText("hELLO wORLD")).isEqualTo("HELLO WORLD");
    }

    @Test
    void transformText_nullInput_returnsNull() {
        assertThat(transform.transformText(null)).isNull();
    }

    @Test
    void transformText_emptyString_returnsEmpty() {
        assertThat(transform.transformText("")).isEmpty();
    }

    @Test
    void transformText_extraWhitespaceBetweenWords_isNormalized() {
        assertThat(transform.transformText("hello   world")).isEqualTo("Hello   World");
    }

    @Test
    void randomColor_returnsValidHexColor() {
        String color = transform.randomColor();
        assertThat(color).matches("#[0-9a-f]{6}");
    }
}
