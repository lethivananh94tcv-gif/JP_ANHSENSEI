package com.anhsensei.curriculum.repository;

import com.anhsensei.curriculum.domain.EmaGameChallenge;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface EmaGameChallengeRepository extends JpaRepository<EmaGameChallenge, Long> {

    List<EmaGameChallenge> findByLessonNumberOrderByChallengeIdAsc(Integer lessonNumber);
}
