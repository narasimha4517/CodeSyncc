package com.narasimha.codesync_backend.websocket;

import com.narasimha.codesync_backend.dto.ChatMessage;
import com.narasimha.codesync_backend.websocket.CodeMessage;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

@Controller
public class CodeSocketController {

    private final SimpMessagingTemplate template;

    public CodeSocketController(SimpMessagingTemplate template) {
        this.template = template;
    }

    @MessageMapping("/code/{roomCode}")
    public void sync(@DestinationVariable String roomCode,
                     @Payload CodeMessage message) {

        template.convertAndSend("/topic/code/" + roomCode, message);
    }

    @MessageMapping("/chat/{roomCode}")
    public void chat(@DestinationVariable String roomCode,
                     @Payload ChatMessage message) {

        template.convertAndSend("/topic/chat/" + roomCode, message);
    }
}