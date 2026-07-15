package com.narasimha.codesync_backend.service;

import com.narasimha.codesync_backend.dto.CodeRequest;
import com.narasimha.codesync_backend.entity.CodeFile;
import com.narasimha.codesync_backend.entity.Room;
import com.narasimha.codesync_backend.repository.CodeFileRepository;
import com.narasimha.codesync_backend.repository.RoomRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CodeService {

    @Autowired
    private CodeFileRepository codeFileRepository;

    @Autowired
    private RoomRepository roomRepository;

    public CodeFile saveCode(Long roomId, CodeRequest request){

        Room room = roomRepository.findById(roomId)
                .orElseThrow(() -> new RuntimeException("Room Not Found"));

        List<CodeFile> files = codeFileRepository.findByRoomId(roomId);

        if(!files.isEmpty()){

            CodeFile file = files.get(0);

            file.setCode(request.getCode());
            file.setLanguage(request.getLanguage());
            file.setFileName(request.getFileName());

            return codeFileRepository.save(file);

        }

        CodeFile file = CodeFile.builder()
                .fileName(request.getFileName())
                .language(request.getLanguage())
                .code(request.getCode())
                .room(room)
                .build();

        return codeFileRepository.save(file);

    }

    public List<CodeFile> getFiles(Long roomId) {
        return codeFileRepository.findByRoomId(roomId);
    }

    public CodeFile updateCode(Long id, CodeRequest request) {

        CodeFile file = codeFileRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("File Not Found"));

        file.setFileName(request.getFileName());
        file.setLanguage(request.getLanguage());
        file.setCode(request.getCode());

        return codeFileRepository.save(file);
    }

    public void deleteFile(Long id) {

        codeFileRepository.deleteById(id);
    }
}