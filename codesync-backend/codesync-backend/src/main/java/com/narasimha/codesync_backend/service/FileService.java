package com.narasimha.codesync_backend.service;

import com.narasimha.codesync_backend.entity.CodeFile;
import com.narasimha.codesync_backend.repository.CodeFileRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FileService {

    @Autowired
    private CodeFileRepository repository;

    public List<CodeFile> getAllFiles(){

        return repository.findAll();
    }

}