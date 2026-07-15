package com.narasimha.codesync_backend.websocket;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CodeMessage {

    private String roomCode;

    private String fileName;

    private String language;

    private String code;

    private String sender;
}