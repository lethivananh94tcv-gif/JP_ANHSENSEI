package com.anhsensei.curriculum.domain;

import jakarta.persistence.*;
import java.time.OffsetDateTime;

@Entity
@Table(name = "ema_game_challenges")
public class EmaGameChallenge {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "challenge_id")
    private Long challengeId;

    @Column(name = "lesson_number", nullable = false)
    private Integer lessonNumber;

    @Column(name = "prompt_vi", nullable = false, columnDefinition = "TEXT")
    private String promptVi;

    @Column(name = "target_blocks", nullable = false, columnDefinition = "TEXT")
    private String targetBlocks;

    @Column(name = "grammar_pattern")
    private String grammarPattern;

    @Column(name = "grammar_structure", columnDefinition = "TEXT")
    private String grammarStructure;

    @Column(name = "jlpt_level", length = 10)
    private String jlptLevel;

    @Column(name = "created_at", insertable = false, updatable = false)
    private OffsetDateTime createdAt;

    @Column(name = "updated_at", insertable = false, updatable = false)
    private OffsetDateTime updatedAt;

    public EmaGameChallenge() {}

    public Long getChallengeId() { return challengeId; }
    public void setChallengeId(Long challengeId) { this.challengeId = challengeId; }

    public Integer getLessonNumber() { return lessonNumber; }
    public void setLessonNumber(Integer lessonNumber) { this.lessonNumber = lessonNumber; }

    public String getPromptVi() { return promptVi; }
    public void setPromptVi(String promptVi) { this.promptVi = promptVi; }

    public String getTargetBlocks() { return targetBlocks; }
    public void setTargetBlocks(String targetBlocks) { this.targetBlocks = targetBlocks; }

    public String getGrammarPattern() { return grammarPattern; }
    public void setGrammarPattern(String grammarPattern) { this.grammarPattern = grammarPattern; }

    public String getGrammarStructure() { return grammarStructure; }
    public void setGrammarStructure(String grammarStructure) { this.grammarStructure = grammarStructure; }

    public String getJlptLevel() { return jlptLevel; }
    public void setJlptLevel(String jlptLevel) { this.jlptLevel = jlptLevel; }

    public OffsetDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(OffsetDateTime createdAt) { this.createdAt = createdAt; }

    public OffsetDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(OffsetDateTime updatedAt) { this.updatedAt = updatedAt; }
}
