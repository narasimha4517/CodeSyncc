package com.narasimha.codesync_backend.controller;

import com.narasimha.codesync_backend.dto.ChatMessage;
import com.narasimha.codesync_backend.entity.Chat;
import com.narasimha.codesync_backend.service.ChatService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/chat")
@CrossOrigin("*")
public class ChatController {

    @Autowired
    private ChatService chatService;

    @PostMapping("/{roomId}")
    public Chat sendMessage(@PathVariable Long roomId,
                            @RequestBody ChatMessage message){

        return chatService.sendMessage(roomId,message);
    }

    @GetMapping("/{roomId}")
    public List<Chat> getMessages(@PathVariable Long roomId){

        return chatService.getMessages(roomId);
    }

}