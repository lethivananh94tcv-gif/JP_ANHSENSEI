package com.anhsensei.curriculum.controller.learner;

import com.anhsensei.common.response.ApiResponse;
import com.anhsensei.curriculum.domain.EmaGameChallenge;
import com.anhsensei.curriculum.dto.EmaGameChallengeDto;
import com.anhsensei.curriculum.repository.EmaGameChallengeRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/curriculum/ema-game")
@Transactional(readOnly = true)
public class LearnerEmaGameController {

    private final EmaGameChallengeRepository emaGameChallengeRepository;

    public LearnerEmaGameController(EmaGameChallengeRepository emaGameChallengeRepository) {
        this.emaGameChallengeRepository = emaGameChallengeRepository;
    }

    @GetMapping("/lessons/{lessonNum}")
    public ResponseEntity<ApiResponse<List<EmaGameChallengeDto>>> getChallengesByLesson(
            @PathVariable("lessonNum") Integer lessonNum
    ) {
        List<EmaGameChallenge> challenges = emaGameChallengeRepository.findByLessonNumberOrderByChallengeIdAsc(lessonNum);

        List<EmaGameChallengeDto> dtoList = challenges.stream().map(c -> {
            List<String> blocks = Arrays.stream(c.getTargetBlocks().split("\\|"))
                    .map(String::trim)
                    .filter(s -> !s.isEmpty())
                    .collect(Collectors.toList());

            return new EmaGameChallengeDto(
                    c.getChallengeId(),
                    c.getLessonNumber(),
                    c.getPromptVi(),
                    blocks,
                    c.getGrammarPattern(),
                    c.getGrammarStructure(),
                    c.getJlptLevel()
            );
        }).collect(Collectors.toList());

        return ResponseEntity.ok(ApiResponse.success("Lấy danh sách thử thách Game Ema thành công", dtoList));
    }
}
