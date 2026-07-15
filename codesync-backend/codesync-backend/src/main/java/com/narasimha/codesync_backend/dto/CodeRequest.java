package com.narasimha.codesync_backend.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class CodeRequest {

    private String fileName;
    private String language;
    private String code;
}