package com.example.demo;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/releases")
@CrossOrigin(origins = "*") // Crucial: This allows your React frontend to communicate with this Java backend
public class ReleaseController {

    private final ReleaseRepository repository;

    // This connects the controller to the database interface
    public ReleaseController(ReleaseRepository repository) {
        this.repository = repository;
    }

    // Endpoint to GET all data
    @GetMapping
    public List<Release> getAllReleases() {
        return repository.findAll();
    }

    // Endpoint to POST (create) new data
    @PostMapping
    public Release createRelease(@RequestBody Release newRelease) {
        return repository.save(newRelease);
    }
}