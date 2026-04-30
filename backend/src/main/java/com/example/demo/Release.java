package com.example.demo;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Release {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String versionNumber;
    private String featureName;
    private String status;

    // Default Constructor (Required by Spring)
    public Release() {}

    // Custom Constructor
    public Release(String versionNumber, String featureName, String status) {
        this.versionNumber = versionNumber;
        this.featureName = featureName;
        this.status = status;
    }

    // Getters and Setters (How we access the data securely)
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getVersionNumber() { return versionNumber; }
    public void setVersionNumber(String versionNumber) { this.versionNumber = versionNumber; }
    
    public String getFeatureName() { return featureName; }
    public void setFeatureName(String featureName) { this.featureName = featureName; }
    
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}