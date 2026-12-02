package com.anhsensei.curriculum.dto;

import java.util.List;

public class EmaGameChallengeDto {
    private Long id;
    private Integer lessonNumber;
    private String promptVi;
    private List<String> targetBlocks;
    private String grammarPattern;
    private String grammarStructure;
    private String jlptLevel;

    public EmaGameChallengeDto() {}

    public EmaGameChallengeDto(Long id, Integer lessonNumber, String promptVi, List<String> targetBlocks, String grammarPattern, String grammarStructure, String jlptLevel) {
        this.id = id;
        this.lessonNumber = lessonNumber;
        this.promptVi = promptVi;
        this.targetBlocks = targetBlocks;
        this.grammarPattern = grammarPattern;
        this.grammarStructure = grammarStructure;
        this.jlptLevel = jlptLevel;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Integer getLessonNumber() { return lessonNumber; }
    public void setLessonNumber(Integer lessonNumber) { this.lessonNumber = lessonNumber; }

    public String getPromptVi() { return promptVi; }
    public void setPromptVi(String promptVi) { this.promptVi = promptVi; }

    public List<String> getTargetBlocks() { return targetBlocks; }
    public void setTargetBlocks(List<String> targetBlocks) { this.targetBlocks = targetBlocks; }

    public String getGrammarPattern() { return grammarPattern; }
    public void setGrammarPattern(String grammarPattern) { this.grammarPattern = grammarPattern; }

    public String getGrammarStructure() { return grammarStructure; }
    public void setGrammarStructure(String grammarStructure) { this.grammarStructure = grammarStructure; }

    public String getJlptLevel() { return jlptLevel; }
    public void setJlptLevel(String jlptLevel) { this.jlptLevel = jlptLevel; }
}
