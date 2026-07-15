package com.narasimha.codesync_backend.service;

import com.narasimha.codesync_backend.dto.RoomRequest;
import com.narasimha.codesync_backend.entity.Room;
import com.narasimha.codesync_backend.repository.RoomRepository;
import com.narasimha.codesync_backend.util.RoomCodeGenerator;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RoomService {

    @Autowired
    private RoomRepository roomRepository;

    public Room createRoom(RoomRequest request) {

        Room room = Room.builder()
                .roomName(request.getRoomName())
                .createdBy(request.getCreatedBy())
                .roomCode(RoomCodeGenerator.generateRoomCode())
                .build();

        return roomRepository.save(room);
    }

    public Room joinRoom(String roomCode) {

        return roomRepository.findByRoomCode(roomCode)
                .orElseThrow(() -> new RuntimeException("Room Not Found"));
    }

    public List<Room> getAllRooms() {
        return roomRepository.findAll();
    }
}