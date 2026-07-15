package com.narasimha.codesync_backend.util;

import java.util.UUID;

public class RoomCodeGenerator {

    public static String generateRoomCode() {
        return UUID.randomUUID().toString().substring(0, 8).toUpperCase();
    }
}