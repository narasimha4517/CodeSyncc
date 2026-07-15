package com.narasimha.codesync_backend.controller;

import com.narasimha.codesync_backend.dto.CodeRequest;
import com.narasimha.codesync_backend.entity.CodeFile;
import com.narasimha.codesync_backend.service.CodeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/code")
@CrossOrigin("*")
public class CodeController {

    @Autowired
    private CodeService codeService;

    @PostMapping("/{roomId}")
    public CodeFile saveCode(@PathVariable Long roomId,
                             @RequestBody CodeRequest request) {

        return codeService.saveCode(roomId, request);
    }

    @GetMapping("/{roomId}")
    public List<CodeFile> getFiles(@PathVariable Long roomId) {

        return codeService.getFiles(roomId);
    }

    @PutMapping("/{id}")
    public CodeFile updateCode(@PathVariable Long id,
                               @RequestBody CodeRequest request) {

        return codeService.updateCode(id, request);
    }

    @DeleteMapping("/{id}")
    public String deleteFile(@PathVariable Long id) {

        codeService.deleteFile(id);
        return "File Deleted Successfully";
    }
}