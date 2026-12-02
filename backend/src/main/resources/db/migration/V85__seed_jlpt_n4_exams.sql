-- V85: Seed JLPT N4 Official Exams and Published Versions into PostgreSQL (Idempotent)

DO $$
DECLARE
    ex_id UUID;
    ver_id UUID;
BEGIN
    -- 1. JLPT N4 2010-2011
    IF NOT EXISTS (SELECT 1 FROM jlpt_exams WHERE code = 'n4-2010-2011') THEN
        INSERT INTO jlpt_exams (code, level_code, year_session, title)
        VALUES ('n4-2010-2011', 'N4', '2010-2011', 'Đề thi JLPT N4 (2010 - 2011)')
        RETURNING id INTO ex_id;

        INSERT INTO jlpt_exam_versions (exam_id, version_number, status, pdf_url, audio_url, duration_minutes, change_log, published_at)
        VALUES (ex_id, 1, 'PUBLISHED', '/pdf/jlpt/n4/n4-2010-2011.pdf', '/audio/jlpt/n4/n4-2010-2011.mp3', 105, 'Khởi tạo đề chuẩn JLPT N4 2010-2011.', CURRENT_TIMESTAMP)
        RETURNING id INTO ver_id;

        UPDATE jlpt_exams SET current_published_version_id = ver_id WHERE id = ex_id;
    END IF;

    -- 2. JLPT N4 12/2012
    IF NOT EXISTS (SELECT 1 FROM jlpt_exams WHERE code = 'n4-2012-12') THEN
        INSERT INTO jlpt_exams (code, level_code, year_session, title)
        VALUES ('n4-2012-12', 'N4', '12/2012', 'Đề thi JLPT N4 Tháng 12/2012')
        RETURNING id INTO ex_id;

        INSERT INTO jlpt_exam_versions (exam_id, version_number, status, pdf_url, audio_url, duration_minutes, change_log, published_at)
        VALUES (ex_id, 1, 'PUBLISHED', '/pdf/jlpt/n4/n4-2012-12.pdf', '/audio/jlpt/n4/n4-2012-12.mp3', 105, 'Khởi tạo đề chuẩn JLPT N4 12/2012.', CURRENT_TIMESTAMP)
        RETURNING id INTO ver_id;

        UPDATE jlpt_exams SET current_published_version_id = ver_id WHERE id = ex_id;
    END IF;

    -- 3. JLPT N4 07/2014
    IF NOT EXISTS (SELECT 1 FROM jlpt_exams WHERE code = 'n4-2014-07') THEN
        INSERT INTO jlpt_exams (code, level_code, year_session, title)
        VALUES ('n4-2014-07', 'N4', '07/2014', 'Đề thi JLPT N4 Tháng 07/2014')
        RETURNING id INTO ex_id;

        INSERT INTO jlpt_exam_versions (exam_id, version_number, status, pdf_url, audio_url, duration_minutes, change_log, published_at)
        VALUES (ex_id, 1, 'PUBLISHED', '/pdf/jlpt/n4/n4-2014-07.pdf', '/audio/jlpt/n4/n4-2014-07.mp3', 105, 'Khởi tạo đề chuẩn JLPT N4 07/2014.', CURRENT_TIMESTAMP)
        RETURNING id INTO ver_id;

        UPDATE jlpt_exams SET current_published_version_id = ver_id WHERE id = ex_id;
    END IF;

    -- 4. JLPT N4 07/2018
    IF NOT EXISTS (SELECT 1 FROM jlpt_exams WHERE code = 'n4-2018-07') THEN
        INSERT INTO jlpt_exams (code, level_code, year_session, title)
        VALUES ('n4-2018-07', 'N4', '07/2018', 'Đề thi JLPT N4 Tháng 07/2018')
        RETURNING id INTO ex_id;

        INSERT INTO jlpt_exam_versions (exam_id, version_number, status, pdf_url, audio_url, duration_minutes, change_log, published_at)
        VALUES (ex_id, 1, 'PUBLISHED', '/pdf/jlpt/n4/n4-2018-07.pdf', '/audio/jlpt/n4/n4-2018-07.mp3', 105, 'Khởi tạo đề chuẩn JLPT N4 07/2018.', CURRENT_TIMESTAMP)
        RETURNING id INTO ver_id;

        UPDATE jlpt_exams SET current_published_version_id = ver_id WHERE id = ex_id;
    END IF;

    -- 5. JLPT N4 12/2021
    IF NOT EXISTS (SELECT 1 FROM jlpt_exams WHERE code = 'n4-2021-12') THEN
        INSERT INTO jlpt_exams (code, level_code, year_session, title)
        VALUES ('n4-2021-12', 'N4', '12/2021', 'Đề thi JLPT N4 Tháng 12/2021')
        RETURNING id INTO ex_id;

        INSERT INTO jlpt_exam_versions (exam_id, version_number, status, pdf_url, audio_url, duration_minutes, change_log, published_at)
        VALUES (ex_id, 1, 'PUBLISHED', '/pdf/jlpt/n4/n4-2021-12.pdf', '/audio/jlpt/n4/n4-2021-12.mp3', 105, 'Khởi tạo đề chuẩn JLPT N4 12/2021.', CURRENT_TIMESTAMP)
        RETURNING id INTO ver_id;

        UPDATE jlpt_exams SET current_published_version_id = ver_id WHERE id = ex_id;
    END IF;
END $$;
