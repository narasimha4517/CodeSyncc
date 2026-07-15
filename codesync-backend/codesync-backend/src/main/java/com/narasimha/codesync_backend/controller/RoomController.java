package com.narasimha.codesync_backend.controller;

import com.narasimha.codesync_backend.dto.RoomRequest;
import com.narasimha.codesync_backend.entity.Room;
import com.narasimha.codesync_backend.service.RoomService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/rooms")
@CrossOrigin("*")
public class RoomController {

    @Autowired
    private RoomService roomService;

    @PostMapping("/create")
    public Room createRoom(@RequestBody RoomRequest request) {
        return roomService.createRoom(request);
    }

    @GetMapping("/join/{roomCode}")
    public Room joinRoom(@PathVariable String roomCode) {
        return roomService.joinRoom(roomCode);
    }

    @GetMapping
    public List<Room> getAllRooms() {
        return roomService.getAllRooms();
    }
    @GetMapping("/code/{roomCode}")
    public Room getRoomByCode(@PathVariable String roomCode){

        return roomService.joinRoom(roomCode);

    }
}