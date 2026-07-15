package com.narasimha.codesync_backend.service;

import com.narasimha.codesync_backend.dto.ChatMessage;
import com.narasimha.codesync_backend.entity.Chat;
import com.narasimha.codesync_backend.entity.Room;
import com.narasimha.codesync_backend.repository.ChatRepository;
import com.narasimha.codesync_backend.repository.RoomRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ChatService {

    @Autowired
    private ChatRepository chatRepository;

    @Autowired
    private RoomRepository roomRepository;

    public Chat sendMessage(Long roomId, ChatMessage request){

        Room room = roomRepository.findById(roomId)
                .orElseThrow(() -> new RuntimeException("Room Not Found"));

        Chat chat = Chat.builder()
                .sender(request.getSender())
                .message(request.getMessage())
                .sentAt(LocalDateTime.now())
                .room(room)
                .build();

        return chatRepository.save(chat);
    }

    public List<Chat> getMessages(Long roomId){
        return chatRepository.findByRoomId(roomId);
    }

}