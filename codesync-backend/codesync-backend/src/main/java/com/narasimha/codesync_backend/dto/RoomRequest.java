package com.narasimha.codesync_backend.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class RoomRequest {

    private String roomName;
    private String createdBy;
}