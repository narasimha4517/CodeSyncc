package com.narasimha.codesync_backend.controller;

import com.narasimha.codesync_backend.entity.CodeFile;
import com.narasimha.codesync_backend.service.FileService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/files")
@CrossOrigin("*")
public class FileController {

    @Autowired
    private FileService fileService;

    @GetMapping
    public List<CodeFile> getAllFiles(){

        return fileService.getAllFiles();
    }

}