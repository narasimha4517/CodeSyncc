package com.narasimha.codesync_backend.websocket;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class TypingMessage {

    private String roomCode;

    private String username;

    private boolean typing;
}