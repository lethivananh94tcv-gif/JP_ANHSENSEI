-- Flyway Migration V82: Seed Complete 100% Authentic Detailed N4 Grammar Points & Examples (Bài 26 -> Bài 50)

DO $$
DECLARE
    lvl_n4_id BIGINT;
    les_id BIGINT;
    g_id BIGINT;
BEGIN
    SELECT level_id INTO lvl_n4_id FROM levels WHERE code = 'N4';

    -- ==========================================
    -- Bài 26
    -- ==========================================
    SELECT lesson_id INTO les_id FROM lessons WHERE level_id = lvl_n4_id AND (sort_order = 1 OR sort_order = 26);
    IF les_id IS NOT NULL THEN
        -- Clear existing grammar points for this lesson to re-seed cleanly
        DELETE FROM examples WHERE content_type = 'GRAMMAR' AND content_id IN (SELECT grammar_id FROM grammar_points WHERE lesson_id = les_id);
        DELETE FROM grammar_points WHERE lesson_id = les_id;

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, '〜んです / 〜んですか', 'Giải thích hoàn cảnh, nguyên do hoặc hỏi nguyên do với sắc thái quan tâm', 'Dùng trong giao tiếp khi cần giải thích lý do thực tế của bản thân hoặc hỏi về nguyên nhân một hiện tượng quan sát được.
Lưu ý: Trong văn viết dùng のです, văn nói dùng んです. Thường dùng khi thấy người khác có biểu hiện lạ hoặc muốn giải thích hoàn cảnh.', 'V-普通形 + んです | Adj-い + んです | Adj-な/N + な + んです', 'N4', 1, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, 'どうしたんですか。... 頭（あたま）が 痛（いた）いんです。', 'どうしたんですか。... あたまが いたいんです。', 'Có chuyện gì thế? ... Tớ bị đau đầu.', 1),
        ('GRAMMAR', g_id, '渡辺（わたなべ）さんは 時々（ときどき） 大阪（おおさか）べんを 使（つか）いますね。大阪に 住（す）んでいたんですか。', 'わたなべさんは ときどき おおさかべんを つかいますね。おおさかに すんでいたんですか。', 'Chị Watanabe thỉnh thoảng dùng tiếng Osaka nhỉ. Chị đã từng sống ở Osaka à?', 2);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, '〜んですが、〜', 'Mở đầu câu nhờ vả, xin lời khuyên hoặc rủ rê', 'Đưa ra tiền đề, bối cảnh trước khi đưa ra lời yêu cầu, nhờ vả hoặc câu hỏi để thể hiện thái độ lịch sự, nhẹ nhàng.
Lưu ý: Trợ từ が ở đây đóng vai trò nối nhẹ nhàng, làm dịu câu nói trước khi nhờ vả.', '[Mệnh đề] + んですが、[Mệnh đề nhờ vả/hỏi]', 'N4', 2, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '日本語（にほんご）で 手紙（てがみ）を 書（か）いたんですが、ちょっと 見（み）て いただけませんか。', 'にほんごで てがみを かいたんですが、ちょっと みて いただけませんか。', 'Tớ đã viết một lá thư bằng tiếng Nhật, cậu xem giúp tớ một chút được không?', 1),
        ('GRAMMAR', g_id, '市役所（しやくしょ）へ 行（い）きたいんですが、どの バスに 乗（の）ったら いいですか。', 'しやくしょへ いきたいんですが、どの バスに のったら いいですか。', 'Tớ muốn đến tòa thị chính, tớ nên đi chuyến xe buýt nào thì tốt nhỉ?', 2);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, '〜ていただけませんか', 'Nhờ vả ai đó làm giúp việc gì một cách rất lịch sự', 'Hình thức nhờ vả lịch sự hơn nhiều so với 〜てください, dùng khi nói với người ngoài, cấp trên hoặc khi cần giúp đỡ lớn.
Lưu ý: Là dạng phủ định nghi vấn của thể khả năng khiêm nhường いただく.', 'V-て + いただけませんか', 'N4', 3, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '生け花（いけばな）の 先生（せんせい）を 紹介（しょうかい）して いただけませんか。', 'いけばなの せんせいを しょうかいして いただけませんか。', 'Anh/chị có thể giới thiệu cho tôi giáo viên dạy cắm hoa nghệ thuật được không?', 1);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, '〜たらいいですか', 'Xin ý kiến, khuyên bảo nên làm gì trong một tình huống cụ thể', 'Dùng khi muốn hỏi ý kiến đối phương xem bản thân nên làm thế nào hoặc làm ở đâu thì tốt nhất.
Lưu ý: Thường đi kèm với các từ hỏi như どう, どこ, いつ, なに.', 'V-たら + いいですか', 'N4', 4, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '電話番号（でんわばんごう）が 分（わ）からないんですが、どう したら いいですか。', 'でんわばんごうが わからないんですが、どう したら いいですか。', 'Tớ không biết số điện thoại, tớ nên làm thế nào thì được nhỉ?', 1);

    END IF;

    -- ==========================================
    -- Bài 27
    -- ==========================================
    SELECT lesson_id INTO les_id FROM lessons WHERE level_id = lvl_n4_id AND (sort_order = 2 OR sort_order = 27);
    IF les_id IS NOT NULL THEN
        -- Clear existing grammar points for this lesson to re-seed cleanly
        DELETE FROM examples WHERE content_type = 'GRAMMAR' AND content_id IN (SELECT grammar_id FROM grammar_points WHERE lesson_id = les_id);
        DELETE FROM grammar_points WHERE lesson_id = les_id;

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, '動詞の可能形 (V-可能形)', 'Thể khả năng - Diễn tả năng lực hoặc điều kiện thực hiện hành động', 'Chuyển động từ sang thể khả năng. Trợ từ を thay bằng が.
Lưu ý: Trợ từ を biến thành が. Các trợ từ khác như に, で, へ giữ nguyên.', 'Nhóm 1: i -> e + ます | Nhóm 2: bỏ ます + られます | Nhóm 3: きます->こられます, します->できます', 'N4', 1, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '私（わたし）は 漢字（かんじ）が 読（よ）めます。', 'わたしは かんじが よめます。', 'Tôi có thể đọc được chữ Hán.', 1),
        ('GRAMMAR', g_id, 'マリアさんは 日本料理（にほんりょうり）が 作（つく）れます。', 'マリアさんは にほんりょうりが つくられます。', 'Chị Maria có thể nấu món ăn Nhật.', 2);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, '〜しか〜ない', 'Chỉ có... (đi với thể phủ định, mang sắc thái nhấn mạnh ít)', 'Thay thế cho trợ từ を, が hoặc đứng sau các trợ từ khác, luôn đi với động từ phủ định ở cuối câu.
Lưu ý: Khác với だけ (đi với khẳng định), しか luôn đi với phủ định ở cuối câu.', 'N + しか + V-ない', 'N4', 2, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, 'ひらがなしか 書（か）けません。', 'ひらがなしか かけません。', 'Tớ chỉ có thể viết được chữ Hiragana thôi.', 1),
        ('GRAMMAR', g_id, '財布（さいふ）に 100円（ひゃくえん）しか ありません。', 'さいふに ひゃくえんしか ありません。', 'Trong ví tớ chỉ còn vỏn vẹn 100 yên.', 2);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'が見えます / が聞こえます', 'Thấy được / Nghe thấy được (khả năng tự nhiên của giác quan)', 'Phân biệt với 見られます (có thể xem vì có điều kiện) và 聞けます (có thể nghe vì có thiết bị). 見えます/聞こえます là hiện tượng đập vào mắt/tai một cách tự nhiên.
Lưu ý: Dùng đối tượng N + が.', 'N が + 見えます / 聞こえます', 'N4', 3, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '部屋（へや）の 窓（まど）から 富士山（ふじさん）が 見（み）えます。', 'へやの まどから ふじさんが みえます。', 'Từ cửa sổ phòng có thể nhìn thấy núi Phú Sĩ.', 1),
        ('GRAMMAR', g_id, '波（なみ）の 音（おと）が 聞（き）こえます。', 'なみの おとが きこえます。', 'Tớ có thể nghe thấy tiếng sóng biển.', 2);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, '〜が できます', 'Được hoàn thành, được xây dựng xong', 'Ngoài nghĩa có thể làm, できます còn có nghĩa một công trình, cửa hàng, sản phẩm đã hoàn thành xong.
Lưu ý: Thường dùng cho tòa nhà, công trình, cửa hàng, đường xá.', 'N が + できます', 'N4', 4, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '駅（えき）の 前（まえ）に 大（おお）きい スーパーが できました。', 'えきの まえに おおきい スーパーが できました。', 'Trước ga một siêu thị lớn đã được xây xong.', 1);

    END IF;

    -- ==========================================
    -- Bài 28
    -- ==========================================
    SELECT lesson_id INTO les_id FROM lessons WHERE level_id = lvl_n4_id AND (sort_order = 3 OR sort_order = 28);
    IF les_id IS NOT NULL THEN
        -- Clear existing grammar points for this lesson to re-seed cleanly
        DELETE FROM examples WHERE content_type = 'GRAMMAR' AND content_id IN (SELECT grammar_id FROM grammar_points WHERE lesson_id = les_id);
        DELETE FROM grammar_points WHERE lesson_id = les_id;

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V1-ながら V2', 'Vừa làm V1 vừa làm V2 (hành động V2 là hành động chính)', 'Diễn tả 2 hành động do cùng 1 chủ thể thực hiện song song trong cùng thời điểm.
Lưu ý: Hành động V2 quan trọng hơn và được nhấn mạnh hơn.', 'V1-ます(bỏ) + ながら + V2', 'N4', 1, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '音楽（おんがく）を 聴（き）きながら 勉強（べんきょう）します。', 'おんがくを ききながら べんきょうします。', 'Tớ vừa nghe nhạc vừa học bài.', 1),
        ('GRAMMAR', g_id, '働（はたら）きながら 大学（だいがく）で 勉強（べんきょう）しています。', 'はたらきながら だいがくで べんきょうしています。', 'Anh ấy vừa đi làm vừa học tại trường đại học.', 2);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V-ています (Thói quen kéo dài)', 'Thói quen, hành động lặp đi lặp lại trong thời gian dài', 'Diễn tả một tập quán, thói quen sinh hoạt lặp đi lặp lại đều đặn hàng ngày hoặc hàng tuần.
Lưu ý: Khác với hành động đang diễn ra tại thời điểm nói.', 'V-ています', 'N4', 2, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '毎朝（まいあさ） ジョギングを しています。', 'まいあさ ジョギングを しています。', 'Mỗi sáng tớ đều tập chạy bộ.', 1),
        ('GRAMMAR', g_id, '休（やす）みの 日（ひ）は たいてい 絵（え）を 描（えが）いています。', 'やすみの ひは たいてい えを えがいています。', 'Vào ngày nghỉ tớ thường hay vẽ tranh.', 2);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, '〜し、〜し、〜', 'Liệt kê nhiều nguyên nhân, lý do tương đồng', 'Dùng để đưa ra nhiều lý do cùng chiều (cùng khen hoặc cùng chê) để giải thích cho một kết luận hoặc tình huống.
Lưu ý: Tính từ な và Danh từ thể hiện tại khẳng định đi với だし.', 'Mệnh đề (普通形) + し、Mệnh đề (普通形) + し、〜', 'N4', 3, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '駅（えき）から 近（ちか）いし、車（くるま）で 来（こ）られるし、この 店（みせ）は 便利（べんり）です。', 'えきから ちかいし、くるまで こられるし、この みせは べんりです。', 'Vừa gần ga lại vừa có thể đi ô tô đến, cửa hàng này thật tiện lợi.', 1),
        ('GRAMMAR', g_id, '美味（おい）しいし、安（やす）いし、いつも この レストランで 食（た）べます。', 'おいしいし、やすいし、いつも この レストランで たべます。', 'Vừa ngon lại vừa rẻ nên tớ lúc nào cũng ăn ở nhà hàng này.', 2);

    END IF;

    -- ==========================================
    -- Bài 29
    -- ==========================================
    SELECT lesson_id INTO les_id FROM lessons WHERE level_id = lvl_n4_id AND (sort_order = 4 OR sort_order = 29);
    IF les_id IS NOT NULL THEN
        -- Clear existing grammar points for this lesson to re-seed cleanly
        DELETE FROM examples WHERE content_type = 'GRAMMAR' AND content_id IN (SELECT grammar_id FROM grammar_points WHERE lesson_id = les_id);
        DELETE FROM grammar_points WHERE lesson_id = les_id;

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'N が + V(自動詞)-ています', 'Diễn tả trạng thái phát sinh của tự động từ (kết quả còn lưu lại)', 'Diễn tả hiện trạng của một vật sau khi một tự động từ xảy ra (Vd: Cửa đang mở, Đèn đang bật, Khuy áo bị đứt).
Lưu ý: Phân biệt tự động từ (開きます) và tha động từ (開けます).', 'N が + V(tự động từ)-ています', 'N4', 1, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '窓（まど）が 閉（し）まっています。', 'まどが しまっています。', 'Cửa sổ đang đóng.', 1),
        ('GRAMMAR', g_id, '電気（でんき）が ついています。', 'でんきが ついています。', 'Đèn phòng đang bật.', 2);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'N は + V(自動詞)-ています', 'Đưa đối tượng quan tâm lên làm chủ đề trạng thái', 'Thay trợ từ が bằng は khi đối tượng N đã được xác định hoặc muốn nhấn mạnh chủ đề.
Lưu ý: Thường dùng chỉ đồ vật cụ thể người nói đang chỉ vào.', 'N は + V(tự động từ)-ています', 'N4', 2, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, 'この 椅子（いす）は 壊（こわ）れています。', 'この いすは こわれています。', 'Cái ghế này bị hỏng rồi.', 1);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V-て しまいました', 'Đã hoàn thành xong hoàn toàn / Lỡ làm gì (hối hận, nuối tiếc)', '1) Diễn tả hành động hoàn tất 100%. 2) Diễn tả sự nuối tiếc, sự cố ngoài ý muốn lỡ xảy ra.
Lưu ý: Văn nói thân mật dùng ちゃう / ちゃいました.', 'V-て + しまいました', 'N4', 3, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '宿題（しゅくだい）を 全部（ぜんぶ） やって しまいました。', 'しゅくだいを ぜんぶ やって しまいました。', 'Tớ đã làm xong sạch toàn bộ bài tập rồi.', 1),
        ('GRAMMAR', g_id, '電車（でんしゃ）に 傘（かさ）を 忘（わす）れて しまいました。', 'でんしゃに かさを わすれて しまいました。', 'Tớ trót quên mất cây dù trên tàu điện mất rồi.', 2);

    END IF;

    -- ==========================================
    -- Bài 30
    -- ==========================================
    SELECT lesson_id INTO les_id FROM lessons WHERE level_id = lvl_n4_id AND (sort_order = 5 OR sort_order = 30);
    IF les_id IS NOT NULL THEN
        -- Clear existing grammar points for this lesson to re-seed cleanly
        DELETE FROM examples WHERE content_type = 'GRAMMAR' AND content_id IN (SELECT grammar_id FROM grammar_points WHERE lesson_id = les_id);
        DELETE FROM grammar_points WHERE lesson_id = les_id;

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'N が + V(他動詞)-てあります', 'Trạng thái kết quả có mục đích chuẩn bị của con người (dùng tha động từ)', 'Khác với V-ています (tự động từ), mẫu câu này dùng tha động từ để thể hiện ai đó đã cố ý làm việc đó nhằm mục đích chuẩn bị sẵn.
Lưu ý: Đi với tha động từ như 貼ります, 掛けておきます, 予約します.', 'N が + V(tha động từ)-てあります', 'N4', 1, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '壁（かべ）に カレンダーが 掛（か）けてあります。', 'かべに カレンダーが かけてあります。', 'Trên tường có treo sẵn một tờ lịch.', 1),
        ('GRAMMAR', g_id, 'メモが 貼（は）ってあります。', 'メモが はってあります。', 'Một tờ ghi chú đã được dán sẵn ở đó.', 2);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V-て おきます (Chuẩn bị sẵn)', 'Làm sẵn việc gì đó trước để chuẩn bị cho lần sau', 'Thực hiện hành động trước thời điểm cần thiết để khi cần là có sẵn.
Lưu ý: Văn nói thường phát âm tắt là ときます (Vd: 買っときます).', 'V-て + おきます', 'N4', 2, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '旅行（りょこう）の 前（まえ）に ホテルを 予約（よやく）して おきます。', 'りょこうの まえに ホテルを よやくして おきます。', 'Trước chuyến du lịch tớ sẽ đặt trước khách sạn.', 1);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V-て おきます (Giữ nguyên trạng thái)', 'Giữ nguyên hiện trạng không can thiệp', 'Cứ để nguyên như thế vì sẽ còn dùng đến hoặc tiếp tục.
Lưu ý: Thường dùng trong câu nhờ vả: そのままにしておいてください.', 'V-て + おきます', 'N4', 3, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '道具（どうぐ）は 片付（かたづ）けないで、そのまま に して おいて ください。', 'どうぐは かたづけないで、そのまま に して おいて ください。', 'Dụng cụ xin đừng dọn đi, cứ để nguyên như thế giúp tớ.', 1);

    END IF;

    -- ==========================================
    -- Bài 31
    -- ==========================================
    SELECT lesson_id INTO les_id FROM lessons WHERE level_id = lvl_n4_id AND (sort_order = 6 OR sort_order = 31);
    IF les_id IS NOT NULL THEN
        -- Clear existing grammar points for this lesson to re-seed cleanly
        DELETE FROM examples WHERE content_type = 'GRAMMAR' AND content_id IN (SELECT grammar_id FROM grammar_points WHERE lesson_id = les_id);
        DELETE FROM grammar_points WHERE lesson_id = les_id;

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, '動詞の意向形 (V-意向形)', 'Thể Ý định (Volitional Form) - Dạng thông thường của V-ましょう', 'Dùng trong rủ rê thân mật hoặc cấu trúc diễn tả dự định.
Lưu ý: Đi với bạn bè, người thân.', 'Nhóm 1: âm i -> âm o + う | Nhóm 2: bỏ ます + よう | Nhóm 3: きます->こよう, します->しよう', 'N4', 1, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, 'ちょっと 休憩（きゅうけい）しよう。', 'ちょっと きゅうけいしよう。', 'Chúng mình nghỉ tay một chút nào.', 1);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V-意向形 + と思っています', 'Dự định sẽ làm gì (đã quyết định từ trước và tiếp tục duy trì)', 'Biểu thị ý định cá nhân đã nảy sinh từ trước thời điểm nói và vẫn đang giữ dự định đó.
Lưu ý: Khác với と思います (mới nảy ra ý định ngay lúc nói).', 'V-意向形 + と 思っています', 'N4', 2, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '週末（しゅうまつ）は 海（うみ）へ 行（い）こうと 思（おも）っています。', 'しゅうまつは うみへ いこうと おもっています。', 'Cuối tuần này tớ định sẽ đi biển.', 1);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V-る / V-ない + つもりです', 'Dự định chắc chắn sẽ làm / không làm gì', 'Thể hiện quyết tâm hoặc dự định cá nhân rõ ràng hơn.
Lưu ý: Dùng thể nguyên dạng Vる hoặc thể phủ định Vない.', 'V-る / V-ない + つもりです', 'N4', 3, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '国（くに）へ 帰（かえ）っても、日本語（にほんご）の 勉強（べんきょう）を 続（つづ）ける つもりです。', 'くにへ かえっても、にほんごの べんきょうを つづける つもりです。', 'Dù có về nước tớ vẫn dự định sẽ tiếp tục học tiếng Nhật.', 1);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V-る / Nの + 予定です', 'Lịch trình, kế hoạch chính thức (đã được ấn định)', 'Dùng cho các sự kiện, chuyến đi đã được lên lịch trình cụ thể khách quan.
Lưu ý: Diễn tả kế hoạch mang tính lịch trình công việc/đoàn thể.', 'V-る / N の + 予定です', 'N4', 4, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '来月（らいげつ） 出張（しゅっちょう）する 予定（よてい）です。', 'らいげつ しゅっちょうする よていです。', 'Theo kế hoạch tháng sau tớ sẽ đi công tác.', 1);

    END IF;

    -- ==========================================
    -- Bài 32
    -- ==========================================
    SELECT lesson_id INTO les_id FROM lessons WHERE level_id = lvl_n4_id AND (sort_order = 7 OR sort_order = 32);
    IF les_id IS NOT NULL THEN
        -- Clear existing grammar points for this lesson to re-seed cleanly
        DELETE FROM examples WHERE content_type = 'GRAMMAR' AND content_id IN (SELECT grammar_id FROM grammar_points WHERE lesson_id = les_id);
        DELETE FROM grammar_points WHERE lesson_id = les_id;

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V-た / V-ない + ほうがいいです', 'Lời khuyên nên / không nên làm gì', 'Đưa ra gợi ý khuyên bảo đối phương. Lưu ý đi với V-た khi khuyên nên làm.
Lưu ý: Khi khuyên nên làm dùng V-た chứ không dùng V-る.', 'V-た + ほうがいいです | V-ない + ほうがいいです', 'N4', 1, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '毎日（まいにち） 運動（うんどう）した ほうがいいです。', 'まいにち うんどうした ほうがいいです。', 'Mỗi ngày cậu nên tập thể dục thì tốt hơn.', 1),
        ('GRAMMAR', g_id, '無理（むり）を しない ほうがいいです。', 'むりを しない ほうがいいです。', 'Cậu không nên làm việc quá sức.', 2);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V/Adj/N(普通形) + でしょう', 'Phỏng đoán có lẽ là... (dựa trên cảm nhận/thông tin)', 'Đưa ra dự đoán về thời tiết, sự việc trong tương lai với ngữ điệu đi xuống.
Lưu ý: Đọc xuống giọng ở cuối câu mang nghĩa phỏng đoán.', 'V/Adj-い(普通形) + でしょう | Adj-な/N(bỏ だ) + でしょう', 'N4', 2, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '明日（あした）は 雨（あめ）が 降（ふ）るでしょう。', 'あしたは あめが ふるでしょう。', 'Có lẽ ngày mai trời sẽ mưa.', 1);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V/Adj/N(普通形) + かもしれません', 'Có thể là..., có khả năng (xác suất khoảng 50%)', 'Biểu thị sự suy đoán không chắc chắn hoàn toàn, có khả năng xảy ra.
Lưu ý: Xác suất xảy ra thấp hơn でしょう.', 'V/Adj-い(普通形) + かもしれません | Adj-な/N(bỏ だ) + かもしれません', 'N4', 3, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '約束（やくそく）の 時間（じかん）に 間に合（まにあ）わないかもしれません。', 'やくそくの じかんに まにあわないかもしれません。', 'Có thể tớ sẽ không kịp giờ hẹn.', 1);

    END IF;

    -- ==========================================
    -- Bài 33
    -- ==========================================
    SELECT lesson_id INTO les_id FROM lessons WHERE level_id = lvl_n4_id AND (sort_order = 8 OR sort_order = 33);
    IF les_id IS NOT NULL THEN
        -- Clear existing grammar points for this lesson to re-seed cleanly
        DELETE FROM examples WHERE content_type = 'GRAMMAR' AND content_id IN (SELECT grammar_id FROM grammar_points WHERE lesson_id = les_id);
        DELETE FROM grammar_points WHERE lesson_id = les_id;

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, '動詞の命令形・禁止形', 'Thể Mệnh lệnh & Thể Cấm đoán', 'Thể mệnh lệnh thúc giục khẩn cấp/trong quân đội/thể thao. Thể cấm đoán biểu thị sự cấm đoán nghiêm khắc.
Lưu ý: Nam giới dùng khi khẩn cấp hoặc cổ vũ thể thao.', 'Mệnh lệnh: N1(i->e), N2(ろ), N3(しろ/こい) | Cấm đoán: V-る + な', 'N4', 1, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '急（いそ）げ！', 'いそげ！', 'Nhanh lên!', 1),
        ('GRAMMAR', g_id, '触（さわ）るな！', 'さわるな！', 'Cấm sờ vào!', 2);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, '〜と読みます / 〜と書いてあります', 'Đọc là... / Được viết là...', 'Dùng trích dẫn nội dung chữ viết hoặc cách đọc của biển báo, kanji.
Lưu ý: Dùng trợ từ と để trích dẫn.', '〜 と 読（よ）みます / 書（か）いてあります', 'N4', 2, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, 'あの 漢字（かんじ）は 「いりぐち」と 読（よ）みます。', 'あの かんじは 「いりぐち」と よみます。', 'Chữ Hán đó đọc là Iriguchi.', 1);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'X は Y という意味です', 'X có nghĩa là Y', 'Giải thích ý nghĩa của một ký hiệu, từ ngữ hoặc câu.
Lưu ý: Dùng để giải thích biển báo, từ mới.', 'X は Y という 意味（いみ）です', 'N4', 3, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '「立入禁止（たちいりきんし）」は 入（はい）るなという 意味（いみ）です。', '「たちいりきんし」は はいるなという いみです。', 'Tachiirikinshi có nghĩa là cấm vào.', 1);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, '〜と言っていました / 〜と伝えていただけませんか', 'Trích dẫn lời nói / Nhờ nhắn lại', 'Truyền đạt lại lời nhắn của người thứ ba hoặc nhờ ai nhắn lại giúp mình.
Lưu ý: Lịch sự khi nhắn lại thông tin.', '[Lời nói] + と 言（い）っていました | [Lời nhắn] + と 伝（つた）えていただけませんか', 'N4', 4, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '田中さんは 明日（あした） 休（やす）むと 言（い）っていました。', 'たなかさんは あした やすむと いっていました。', 'Anh Tanaka đã nói là ngày mai anh ấy sẽ nghỉ.', 1);

    END IF;

    -- ==========================================
    -- Bài 34
    -- ==========================================
    SELECT lesson_id INTO les_id FROM lessons WHERE level_id = lvl_n4_id AND (sort_order = 9 OR sort_order = 34);
    IF les_id IS NOT NULL THEN
        -- Clear existing grammar points for this lesson to re-seed cleanly
        DELETE FROM examples WHERE content_type = 'GRAMMAR' AND content_id IN (SELECT grammar_id FROM grammar_points WHERE lesson_id = les_id);
        DELETE FROM grammar_points WHERE lesson_id = les_id;

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V1-る / V1-た / Nの + とおりに + V2', 'Làm V2 theo đúng như V1 / N', 'Thực hiện hành động V2 đúng theo chỉ dẫn, mô hình hoặc thao tác đã xem/nghe.
Lưu ý: N + 通り (とうり) khi đi trực tiếp không có の.', 'V1-る / V1-た / N の + とおりに + V2', 'N4', 1, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '私（わたし）が やるとおりに、やって ください。', 'わたしが やるとおりに、やって ください。', 'Hãy làm đúng theo như tớ làm nhé.', 1),
        ('GRAMMAR', g_id, '説明書（せつめいしょ）の とおりに、組み立て（くみたて）ます。', 'せつめいしょの とおりに、くみたてます。', 'Tớ lắp ráp theo đúng như sách hướng dẫn.', 2);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V1-た / Nの + あとで + V2', 'Sau khi làm V1 / N thì làm V2', 'Xung đột trình tự thời gian rõ ràng hơn so với V-てから.
Lưu ý: V1 dùng thể quá khứ V-た.', 'V1-た / N の + あとで + V2', 'N4', 2, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '仕事（しごと）が 終（お）わった あとで、飲（の）みに 行（い）きませんか。', 'しごとが おわった あとで、のみに いきませんか。', 'Sau khi công việc xong xuôi, đi uống nước với tớ không?', 1);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V1-ないで + V2', 'Làm V2 mà không làm V1', 'Diễn tả lựa chọn làm V2 thay vì V1 hoặc làm V2 trong tình trạng thiếu V1.
Lưu ý: Phân biệt với V1-なくて (nguyên nhân).', 'V1-ないで + V2', 'N4', 3, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '砂糖（さとう）を 入（い）れないで コーヒーを 飲（の）みます。', 'さとうを いれないで コーヒーを のみます。', 'Tớ uống cà phê mà không cho đường.', 1);

    END IF;

    -- ==========================================
    -- Bài 35
    -- ==========================================
    SELECT lesson_id INTO les_id FROM lessons WHERE level_id = lvl_n4_id AND (sort_order = 10 OR sort_order = 35);
    IF les_id IS NOT NULL THEN
        -- Clear existing grammar points for this lesson to re-seed cleanly
        DELETE FROM examples WHERE content_type = 'GRAMMAR' AND content_id IN (SELECT grammar_id FROM grammar_points WHERE lesson_id = les_id);
        DELETE FROM grammar_points WHERE lesson_id = les_id;

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, '動詞の条件形 (ば形)', 'Thể Điều kiện Ba', 'Biểu thị điều kiện giả định ''Nếu ... thì ...''.
Lưu ý: Dùng cho giả định tự nhiên hoặc điều kiện cần có.', 'Nhóm 1: i -> e + ば | Nhóm 2: bỏ ます + れば | Nhóm 3: くれば / すれば | Adj-い -> ければ | N/Adj-な -> なら', 'N4', 1, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '春（はる）に なれば、花（はな）が 咲（さ）きます。', 'はるに なれば、はなが さきます。', 'Hễ mùa xuân đến thì hoa sẽ nở.', 1);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V-条件形 + いいですか', 'Nếu làm gì thì tốt? (Xin tư vấn)', 'Tương tự như V-たらいいですか, dùng khi xin lời khuyên trong hoàn cảnh giả định.
Lưu ý: Cách hỏi xin ý kiến lịch sự.', 'V-条件形 + いいですか', 'N4', 2, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, 'パスポートを 紛失（ふんしつ）したんですが、どう すれば いいですか。', 'パスポートを ふんしつしたんですが、どう すれば いいですか。', 'Tớ trót làm mất hộ chiếu rồi, tớ nên làm thế nào thì tốt đây?', 1);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V-条件形 / Adj-ば ... ほど', 'Càng ... thì càng ...', 'Diễn tả sự mức độ tăng tiến tương ứng giữa 2 vế.
Lưu ý: Nhấn mạnh sự tỉ lệ thuận.', 'V-条件形 + V-る + ほど | Adj-ば + Adj-い + ほど', 'N4', 3, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '日本語（にほんご）は 勉強（べんきょう）すれば 勉強（べんきょう）するほど 面白（おもしろ）くなります。', 'にほんごは べんきょうすれば べんきょうするほど おもしろくなります。', 'Tiếng Nhật càng học thì sẽ càng cảm thấy thú vị.', 1);

    END IF;

    -- ==========================================
    -- Bài 36
    -- ==========================================
    SELECT lesson_id INTO les_id FROM lessons WHERE level_id = lvl_n4_id AND (sort_order = 11 OR sort_order = 36);
    IF les_id IS NOT NULL THEN
        -- Clear existing grammar points for this lesson to re-seed cleanly
        DELETE FROM examples WHERE content_type = 'GRAMMAR' AND content_id IN (SELECT grammar_id FROM grammar_points WHERE lesson_id = les_id);
        DELETE FROM grammar_points WHERE lesson_id = les_id;

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V1-る / V1-ない + ように + V2', 'Làm V2 để đạt được mục đích V1', 'Khác với V-ために (dùng cho động từ ý chí), ように dùng với thể khả năng hoặc thể phủ định để chỉ mục đích hướng tới.
Lưu ý: V1 là động từ thể khả năng hoặc V-ない.', 'V1(không ý chí/khả năng)-る / V1-ない + ように + V2', 'N4', 1, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '忘（わす）れないように、メモして おきます。', 'わすれないように、メモして おきます。', 'Tớ ghi chép lại sẵn để không bị quên.', 1),
        ('GRAMMAR', g_id, '日本語（にほんご）が 話（はな）せるように、毎日（まいにち） 練習（れんしゅう）しています。', 'にほんごが はなせるように、まいにち れんしゅうしています。', 'Tớ luyện tập mỗi ngày để có thể nói được tiếng Nhật.', 2);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V-る + ように なります', 'Chuyển biến trạng thái từ không thể sang có thể', 'Diễn tả sự thay đổi về khả năng hoặc thói quen theo thời gian.
Lưu ý: Thường đi với động từ thể khả năng.', 'V(khả năng)-る + ように なります', 'N4', 2, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '最近（さいきん） 日本語（にほんご）の ニュースが 分（わ）かるように なりました。', 'さいきん にほんごの ニュースが わかるように なりました。', 'Dạo gần đây tớ đã có thể hiểu được tin tức tiếng Nhật rồi.', 1);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V-る / V-ない + ように します', 'Cố gắng duy trì một thói quen tốt', 'Thể hiện nỗ lực của bản thân để thực hiện một hành động mang tính thói quen.
Lưu ý: Nỗ lực cá nhân đều đặn.', 'V-る / V-ない + ように します / しています', 'N4', 3, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '甘（あま）い 物（もの）を 食べないように しています。', 'あまい ものを たべないように しています。', 'Tớ đang cố gắng duy trì thói quen không ăn đồ ngọt.', 1);

    END IF;

    -- ==========================================
    -- Bài 37
    -- ==========================================
    SELECT lesson_id INTO les_id FROM lessons WHERE level_id = lvl_n4_id AND (sort_order = 12 OR sort_order = 37);
    IF les_id IS NOT NULL THEN
        -- Clear existing grammar points for this lesson to re-seed cleanly
        DELETE FROM examples WHERE content_type = 'GRAMMAR' AND content_id IN (SELECT grammar_id FROM grammar_points WHERE lesson_id = les_id);
        DELETE FROM grammar_points WHERE lesson_id = les_id;

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, '動詞の受身形 (V-受身形)', 'Thể Bị động (Passive Form)', 'Diễn tả việc bị hoặc được ai đó thực hiện hành động lên mình.
Lưu ý: Người bị tác động + は + Người thực hiện + に + V-受身形.', 'Nhóm 1: i -> a + れる | Nhóm 2: bỏ ます + られる | Nhóm 3: こられる / される', 'N4', 1, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '私（わたし）は 先生（せんせい）に ほめられました。', 'わたしは せんせいに ほめられました。', 'Tôi đã được cô giáo khen ngợi.', 1),
        ('GRAMMAR', g_id, '弟（おとうと）に パソコンを 壊（こわ）されました。', 'おとうとに パソコンを こわされました。', 'Tớ bị em trai làm hỏng mất máy tính.', 2);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'N1 は N2 によって V-受身形', 'Được sáng tác / phát minh / xây dựng bởi N2', 'Dùng khi biểu thị tác giả, nhà phát minh, kiến trúc sư tạo ra tác phẩm hoặc công trình nổi tiếng.
Lưu ý: Đi với tác phẩm nghệ thuật, công trình kiến trúc.', 'N1 は N2 によって + V-受身形', 'N4', 2, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '『源氏物語（げんじものがたり）』は 紫式部（むらさきしきぶ）によって 書（か）かれました。', '『げんじものがたり』は むらさきしきぶによって かかれました。', 'Truyện Genji được viết bởi Murasaki Shikibu.', 1);

    END IF;

    -- ==========================================
    -- Bài 38
    -- ==========================================
    SELECT lesson_id INTO les_id FROM lessons WHERE level_id = lvl_n4_id AND (sort_order = 13 OR sort_order = 38);
    IF les_id IS NOT NULL THEN
        -- Clear existing grammar points for this lesson to re-seed cleanly
        DELETE FROM examples WHERE content_type = 'GRAMMAR' AND content_id IN (SELECT grammar_id FROM grammar_points WHERE lesson_id = les_id);
        DELETE FROM grammar_points WHERE lesson_id = les_id;

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V-る + のは + Adj です', 'Danh từ hóa động từ làm chủ ngữ trong câu tính từ', 'Dùng の để biến mệnh đề động từ thành danh từ đóng vai trò chủ ngữ.
Lưu ý: Biến mệnh đề V thành danh từ chủ ngữ.', 'V-る + のは + Adj です', 'N4', 1, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, 'テニスを するのは 楽（たの）しいです。', 'テニスを するのは たのしいです。', 'Chơi quần vợt rất là vui.', 1);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V-る + のが + Adj', 'Danh từ hóa động từ chỉ sở thích, năng lực, tốc độ', 'Dùng のが đi với các tính từ biểu thị mức độ, đánh giá hành động.
Lưu ý: Đi với tính từ chỉ cảm xúc, đánh giá.', 'V-る + のが + 好きです / 上手です / 遅いです', 'N4', 2, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '私（わたし）は 花（はな）を 育（そだ）てるのが 楽（たの）しみです。', 'わたしは はなを そだてるのが たのしみです。', 'Tôi rất thích việc trồng và chăm sóc hoa.', 1);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V-る / V-た + のを 忘れました / 知っていますか', 'Quên mất việc... / Có biết việc... không?', 'Danh từ hóa mệnh đề động từ làm tân ngữ trực tiếp đi với trợ từ を.
Lưu ý: Biến mệnh đề V thành tân ngữ của を.', 'V-る / V-た + のを 忘（わす）れました | 知（し）っていますか', 'N4', 3, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '牛乳（ぎゅうにゅう）を 買（か）うの を 忘れました。', 'ぎゅうにゅうを かうの を わすれました。', 'Tớ quên mất việc mua sữa rồi.', 1);

    END IF;

    -- ==========================================
    -- Bài 39
    -- ==========================================
    SELECT lesson_id INTO les_id FROM lessons WHERE level_id = lvl_n4_id AND (sort_order = 14 OR sort_order = 39);
    IF les_id IS NOT NULL THEN
        -- Clear existing grammar points for this lesson to re-seed cleanly
        DELETE FROM examples WHERE content_type = 'GRAMMAR' AND content_id IN (SELECT grammar_id FROM grammar_points WHERE lesson_id = les_id);
        DELETE FROM grammar_points WHERE lesson_id = les_id;

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V-て / V-なくて / Adj-くて / Adj-で + Mệnh đề', 'Nguyên nhân, lý do chỉ cảm xúc hoặc kết quả tự nhiên', 'Vế sau thường là động từ chỉ cảm xúc (bất ngờ, an tâm, buồn) hoặc trạng thái không mang ý chí.
Lưu ý: Vế sau không dùng câu mệnh lệnh hay rủ rê.', 'V-て / V-なくて | Adj-くて | Adj-で + Mệnh đề', 'N4', 1, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, 'ニュースを 聞（き）いて、びっくりしました。', 'ニュースを きいて、びっくりしました。', 'Nghe tin tức xong tớ đã vô cùng ngạc nhiên.', 1),
        ('GRAMMAR', g_id, '家族（かぞく）に 会（あ）えなくて、寂（さび）しいです。', 'かぞくに あえなくて、さびしいです。', 'Không được gặp gia đình tớ cảm thấy rất cô đơn.', 2);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'N で (Nguyên nhân)', 'Lý do do thiên tai, sự cố, tai nạn, bệnh tật', 'Trợ từ で chỉ nguyên nhân dẫn đến kết quả ngoài ý muốn.
Lưu ý: N là các danh từ chỉ sự cố khách quan.', 'N(thiên tai/sự cố/bệnh) + で', 'N4', 2, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '事故（じこ）で 電車（でんしゃ）が 止（と）まりました。', 'じこで でんしゃが とまりました。', 'Do tai nạn nên tàu điện đã bị dừng lại.', 1);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V/Adj/N(普通形) + ので', 'Nguyên nhân, lý do khách quan, lịch sự', 'Diễn tả lý do nhẹ nhàng, khách quan, được dùng nhiều trong xin lỗi hoặc nhờ vả lịch sự.
Lưu ý: Lịch sự và nhẹ nhàng hơn から.', 'V/Adj-い(普通形) + ので | Adj-な/N + な + ので', 'N4', 3, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '気分（きぶん）が 悪（わる）いので、早（はや）く 帰（かえ）っても いいですか。', 'きぶんが わるいので、はやく かえっても いいですか。', 'Vì trong người thấy không được khỏe, tớ xin phép về sớm được không?', 1);

    END IF;

    -- ==========================================
    -- Bài 40
    -- ==========================================
    SELECT lesson_id INTO les_id FROM lessons WHERE level_id = lvl_n4_id AND (sort_order = 15 OR sort_order = 40);
    IF les_id IS NOT NULL THEN
        -- Clear existing grammar points for this lesson to re-seed cleanly
        DELETE FROM examples WHERE content_type = 'GRAMMAR' AND content_id IN (SELECT grammar_id FROM grammar_points WHERE lesson_id = les_id);
        DELETE FROM grammar_points WHERE lesson_id = les_id;

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'Câu hỏi nghi vấn (普通形) + か + Mệnh đề', 'Câu hỏi lồng ghép có từ hỏi (khi nào, ở đâu, là ai...)', 'Lồng một câu hỏi nghi vấn vào trong một câu nói chính.
Lưu ý: Bỏ だ ở câu danh từ / tính từ な.', '[Từ hỏi + V/Adj/N(普通形)] + か + Mệnh đề chính', 'N4', 1, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '事件（じけん）が なぜ 起（お）きたか、調（しら）べて います。', 'じけんが なぜ おきたか、しらべて います。', 'Tớ đang điều tra xem tại sao vụ án lại xảy ra.', 1);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'Câu hỏi nghi vấn (普通形) + かどうか + Mệnh đề', 'Câu hỏi lồng ghép Có hay Không (Yes/No)', 'Lồng một câu hỏi xác nhận đúng/sai vào trong câu chính.
Lưu ý: Không có từ hỏi trong mệnh đề.', '[V/Adj/N(普通形)] + かどうか + Mệnh đề chính', 'N4', 2, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '間（ま）に 合（あ）うかどうか、分（わ）かりません。', 'まにあうかどうか、わかりません。', 'Tớ không biết liệu có kịp giờ hay không nữa.', 1);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V-て みます', 'Thử làm gì đó', 'Thể hiện việc thực hiện hành động để xem kết quả ra sao.
Lưu ý: Chia theo các thời V-てみます, V-てみました.', 'V-て + みます', 'N4', 3, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, 'もう 一度（いちど） 考え（かんがえ）て みます。', 'もう いちど かんがえて みます。', 'Tớ sẽ thử suy nghĩ lại một lần nữa xem sao.', 1);

    END IF;

    -- ==========================================
    -- Bài 41
    -- ==========================================
    SELECT lesson_id INTO les_id FROM lessons WHERE level_id = lvl_n4_id AND (sort_order = 16 OR sort_order = 41);
    IF les_id IS NOT NULL THEN
        -- Clear existing grammar points for this lesson to re-seed cleanly
        DELETE FROM examples WHERE content_type = 'GRAMMAR' AND content_id IN (SELECT grammar_id FROM grammar_points WHERE lesson_id = les_id);
        DELETE FROM grammar_points WHERE lesson_id = les_id;

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'N に N を やります / あげます', 'Cho / Tặng ai (cấp dưới, em nhỏ, động thực vật)', 'Thể hiện việc trao tặng cho đối tượng nhỏ tuổi hơn hoặc tưới nước cho cây, cho động vật ăn.
Lưu ý: Dùng cho cây cối, thú cưng, em nhỏ.', 'N(người nhận) に + N(vật) を + やります', 'N4', 1, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '犬（いぬ）に エサを やりました。', 'いぬに エサを やりました。', 'Tớ đã cho chó ăn rồi.', 1);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'N に N を いただきます', 'Nhận được từ ai (cấp trên, người lớn tuổi tôn kính)', 'Thể khiêm nhường của もらいます khi nhận đồ từ người trên.
Lưu ý: Khiêm nhường hạ mình khi nhận đồ.', 'N(người cho) に/から + N(vật) を + いただきます', 'N4', 2, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '社長（しゃちょう）に お土産（みやげ）を いただきました。', 'しゃちょうに おみやげを いただきました。', 'Tôi đã nhận được quà lưu niệm từ giám đốc.', 1);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'N が N を くださいます', 'Ai (cấp trên) cho / tặng mình hoặc người nhà mình', 'Thể kính ngữ của くれました.
Lưu ý: Chủ ngữ là người cấp trên ban tặng cho mình.', 'N(người cho - cấp trên) が + N を + くださいます', 'N4', 3, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '部長（ぶちょう）の 奥（おく）さんが 手紙（てがみ）を くださいました。', 'ぶちょうの おくさんが てがみを くださいました。', 'Vợ của trưởng phòng đã tặng thư cho tôi.', 1);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V-て いただきます / くださいます', 'Nhận được hành động giúp đỡ lịch sự tôn kính', 'Thể hiện sự trân trọng khi được người trên làm giúp việc gì.
Lưu ý: Trân trọng ân huệ hành động.', 'V-て + いただきます / くださいます', 'N4', 4, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '課長（かちょう）に 文法（ぶんぽう）を 説明（せつめい）して いただきました。', 'かちょうに ぶんぽうを せつめいして いただきました。', 'Tôi đã được tổ trưởng giải thích giúp phần ngữ pháp.', 1);

    END IF;

    -- ==========================================
    -- Bài 42
    -- ==========================================
    SELECT lesson_id INTO les_id FROM lessons WHERE level_id = lvl_n4_id AND (sort_order = 17 OR sort_order = 42);
    IF les_id IS NOT NULL THEN
        -- Clear existing grammar points for this lesson to re-seed cleanly
        DELETE FROM examples WHERE content_type = 'GRAMMAR' AND content_id IN (SELECT grammar_id FROM grammar_points WHERE lesson_id = les_id);
        DELETE FROM grammar_points WHERE lesson_id = les_id;

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V-る / Nの + ために', 'Mục đích vì... / cho... (có ý chí)', 'Biểu thị mục đích lớn, có sự chuẩn bị và ý chí của con người.
Lưu ý: Khác với ように (dùng thể khả năng/phủ định).', 'V-る / N の + ために', 'N4', 1, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '家（うち）を 買（か）う ために、貯金（ちょきん）して います。', 'うちを かう ために、ちょきんして います。', 'Tớ tiết kiệm tiền để mua nhà.', 1),
        ('GRAMMAR', g_id, '家族（かぞく）の ために、働（はたら）きます。', 'かぞくの ために、はたらきます。', 'Tôi làm việc vì gia đình.', 2);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V-る / N + に 使います / 便利です', 'Dùng vào việc gì / Tiện lợi cho việc gì', 'Chỉ công dụng, tính năng của một đồ vật hoặc tài nguyên.
Lưu ý: Dùng trợ từ に để chỉ mục đích sử dụng.', 'V-る に / N に + 使（つか）います / 便利（べんり）です', 'N4', 2, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, 'この ハサミは 花（はな）を 切（き）るの に 使（つか）います。', 'この ハサミは はなを きるの に つかいます。', 'Cây kéo này được dùng để cắt hoa.', 1);

    END IF;

    -- ==========================================
    -- Bài 43
    -- ==========================================
    SELECT lesson_id INTO les_id FROM lessons WHERE level_id = lvl_n4_id AND (sort_order = 18 OR sort_order = 43);
    IF les_id IS NOT NULL THEN
        -- Clear existing grammar points for this lesson to re-seed cleanly
        DELETE FROM examples WHERE content_type = 'GRAMMAR' AND content_id IN (SELECT grammar_id FROM grammar_points WHERE lesson_id = les_id);
        DELETE FROM grammar_points WHERE lesson_id = les_id;

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V-ます(bỏ) + そうです', 'Trông có vẻ sắp... (dự đoán hiện tượng sắp xảy ra)', 'Phán đoán dựa vào thị giác trực quan tức thời (Vd: Nút sắp rơi, Trời sắp mưa).
Lưu ý: Dự đoán tức thì qua hiện tượng quan sát.', 'V-ます(bỏ) + そうです', 'N4', 1, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '今（いま）にも 雨（あめ）が 降（ふ）りそうです。', 'いまにも あめが ふりそうです。', 'Trời trông có vẻ sắp mưa đến nơi rồi.', 1),
        ('GRAMMAR', g_id, 'ボタンが 取（と）れそうです。', 'ボタンが とれそうです。', 'Cái cúc áo trông sắp rơi ra rồi.', 2);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'Adj-い(bỏ い) / Adj-な + そうです', 'Trông có vẻ... (đánh giá ngoại quan)', 'Nhìn vẻ bề ngoài của sự vật/con người để suy đoán tính chất.
Lưu ý: Không dùng cho màu sắc (Vd: Không nói 赤そうです).', 'Adj-い(bỏ い) + そうです | Adj-な + そうです (Ngoại lệ: いい -> よさそうです)', 'N4', 2, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, 'この ケーキは 美味（おい）しそうです。', 'この ケーキは おいしそうです。', 'Cái bánh kem này trông có vẻ ngon đấy.', 1);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V-て きます', 'Đi đâu làm gì đó rồi quay lại / Xuất hiện sự biến đổi', '1) Rời đi làm việc rồi trở về. 2) Biến đổi từ quá khứ tới hiện tại.
Lưu ý: Rời đi rồi sẽ quay trở lại vị trí hiện tại.', 'V-て + きます', 'N4', 3, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, 'ちょっと タバコを 買（か）って きます。', 'ちょっと タバコを かって きます。', 'Tớ đi mua gói thuốc lá một chút rồi về nhé.', 1);

    END IF;

    -- ==========================================
    -- Bài 44
    -- ==========================================
    SELECT lesson_id INTO les_id FROM lessons WHERE level_id = lvl_n4_id AND (sort_order = 19 OR sort_order = 44);
    IF les_id IS NOT NULL THEN
        -- Clear existing grammar points for this lesson to re-seed cleanly
        DELETE FROM examples WHERE content_type = 'GRAMMAR' AND content_id IN (SELECT grammar_id FROM grammar_points WHERE lesson_id = les_id);
        DELETE FROM grammar_points WHERE lesson_id = les_id;

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V-ます(bỏ) / Adj + すぎます', 'Quá mức..., vượt quá giới hạn', 'Diễn tả sự vượt quá mức độ bình thường, thường mang ý nghĩa tiêu cực hoặc quá tải.
Lưu ý: Thường mang hàm ý tiêu cực quá mức.', 'V-ます(bỏ) / Adj-い(bỏ い) / Adj-な + すぎます', 'N4', 1, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '昨夜（ゆうべ） お酒（さけ）を 飲（の）みすぎました。', 'ゆうべ おさけを のみすぎました。', 'Tối qua tớ đã uống quá nhiều rượu.', 1),
        ('GRAMMAR', g_id, 'この 問題（もんだい）は 複雑（ふくざつ）すぎます。', 'この もんだいは ふくざつすぎます。', 'Bài toán này quá là phức tạp.', 2);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V-ます(bỏ) + やすいです / にくいです', 'Dễ làm / Khó làm', 'Tính chất của đối tượng khiến cho việc thực hiện hành động trở nên dễ dàng hoặc khó khăn.
Lưu ý: Biến động từ thành tính từ -い.', 'V-ます(bỏ) + やすいです / にくいです', 'N4', 2, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, 'この ペンは とても 書（か）きやすいです。', 'この ペンは とても かきやすいです。', 'Cây bút này rất là dễ viết.', 1),
        ('GRAMMAR', g_id, '東京（とうきょう）の 道（みち）は 迷（まよ）いやすいです。', 'とうきょうの みちは まよいやすいです。', 'Đường phố Tokyo rất dễ bị lạc.', 2);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'Adj-い -> く / Adj-な -> に + します', 'Làm cho trở nên... (tác động chủ quan)', 'Tác động làm thay đổi trạng thái của đối tượng (Vd: Làm cho sạch, vặn âm thanh to lên).
Lưu ý: Tác động có ý chí của con người.', 'Adj-い -> く + します | Adj-な -> に + します', 'N4', 3, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '音（おと）を 大（おお）きく します。', 'おとを おおきく します。', 'Tớ sẽ vặn âm thanh to lên.', 1);

    END IF;

    -- ==========================================
    -- Bài 45
    -- ==========================================
    SELECT lesson_id INTO les_id FROM lessons WHERE level_id = lvl_n4_id AND (sort_order = 20 OR sort_order = 45);
    IF les_id IS NOT NULL THEN
        -- Clear existing grammar points for this lesson to re-seed cleanly
        DELETE FROM examples WHERE content_type = 'GRAMMAR' AND content_id IN (SELECT grammar_id FROM grammar_points WHERE lesson_id = les_id);
        DELETE FROM grammar_points WHERE lesson_id = les_id;

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V/Adj/N(普通形) + 場合は (ばあいは)', 'Trong trường hợp... / Nếu tình huống... xảy ra', 'Dùng trong các giả định tình huống khẩn cấp, sự cố hoặc hướng dẫn thủ tục.
Lưu ý: Dùng cho văn bản, thông báo chính thức.', 'V/Adj-い(普通形) + 場合は | Adj-na + な + 場合は | N + の + 場合は', 'N4', 1, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '火事（かじ）や 地震（じしん）の 場合は、エレベーターを 使（つか）わないで ください。', 'かじや じしんの ばあいは、エレベーターを つかわないで ください。', 'Trong trường hợp hỏa hoạn hoặc động đất, xin đừng sử dụng thang máy.', 1),
        ('GRAMMAR', g_id, '領収書（りょうしゅうしょ）が 要（い）る 場合は、係（かかり）に 言（い）って ください。', 'りょうしゅうしょが いる ばあいは、かかりに いって ください。', 'Trong trường hợp cần hóa đơn, xin hãy báo với nhân viên đảm trách.', 2);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V/Adj/N(普通形) + のに', 'Mặc dù... nhưng... (bất ngờ, thất vọng, trái mong đợi)', 'Thể hiện tâm trạng bất ngờ, thất vọng hoặc không hài lòng khi kết quả vế sau trái ngược với kỳ vọng ở vế trước.
Lưu ý: Thể hiện sắc thái bất bình, tiếc nuối.', 'V/Adj-い(普通形) + のに | Adj-な/N + な + のに', 'N4', 2, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '約束（やくそく）をしたのに、彼女（かのじょ）は 来（き）ませんでした。', 'やくそくをしたのに、かのじょは きませんでした。', 'Mặc dù đã hứa rồi thế mà cô ấy lại không đến.', 1),
        ('GRAMMAR', g_id, '一生懸命（いっしょうけんめい） 勉強（べんきょう）したのに、合格（ごうかく）できませんでした。', 'いっしょうけんめい べんきょうしたのに、ごうかくできませんでした。', 'Mặc dù tớ đã cố gắng học hết sức mà vẫn không đỗ.', 2);

    END IF;

    -- ==========================================
    -- Bài 46
    -- ==========================================
    SELECT lesson_id INTO les_id FROM lessons WHERE level_id = lvl_n4_id AND (sort_order = 21 OR sort_order = 46);
    IF les_id IS NOT NULL THEN
        -- Clear existing grammar points for this lesson to re-seed cleanly
        DELETE FROM examples WHERE content_type = 'GRAMMAR' AND content_id IN (SELECT grammar_id FROM grammar_points WHERE lesson_id = les_id);
        DELETE FROM grammar_points WHERE lesson_id = les_id;

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V-る / V-ている / V-た + ところです', 'Thời điểm chuẩn bị / đang làm / vừa làm xong', 'Nhấn mạnh chính xác giai đoạn thực hiện của hành động ngay tại thời điểm nói.
Lưu ý: V-たところ là vừa xong tức thì.', 'V-る + ところです (Sắp) | V-ている + ところです (Đang) | V-た + ところです (Vừa mới)', 'N4', 1, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, 'これから 食事（しょくじ）する ところです。', 'これから しょくじする ところです。', 'Bây giờ tớ chuẩn bị dùng bữa đây.', 1),
        ('GRAMMAR', g_id, '今（いま） 原因（げんいん）を 調（しら）べている ところです。', 'いま げんいんを しらべている ところです。', 'Bây giờ tớ đang trong quá trình điều tra nguyên nhân.', 2),
        ('GRAMMAR', g_id, 'たった今（いま） バスが 出（で）た ところです。', 'たったいま バスが でた ところです。', 'Xe buýt vừa mới lăn bánh xong tức thì.', 3);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V-た + ばかりです', 'Vừa mới làm xong (cảm giác thời gian chưa lâu của người nói)', 'Khác với V-たところ (vừa xong tức thì), V-たばかり thể hiện cảm giác tâm lý mới xảy ra cách đây chưa lâu (Vd: Mới đến Nhật 1 tháng).
Lưu ý: Mang cảm giác tâm lý mới xảy ra.', 'V-た + ばかりです', 'N4', 2, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '先月（せんげつ） 日本（にほん）へ 来（き）た ばかりです。', 'せんげつ にほんへ きた ばかりです。', 'Tớ mới sang Nhật hồi tháng trước thôi.', 1);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V/Adj/N(普通形) + はずです', 'Chắc chắn là... (suy đoán có căn cứ chắc chắn)', 'Đưa ra phán đoán chắc chắn dựa trên logic, tài liệu hoặc chứng cứ rõ ràng.
Lưu ý: Dựa trên căn cứ chắc chắn.', 'V/Adj-い(普通形) + はずです | Adj-な + な + はずです | N + の + はずです', 'N4', 3, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '田中さんは 今日（きょう） 来（く）る はずです。', 'たなかさんは きょう くる はずです。', 'Chắc chắn hôm nay anh Tanaka sẽ đến.', 1);

    END IF;

    -- ==========================================
    -- Bài 47
    -- ==========================================
    SELECT lesson_id INTO les_id FROM lessons WHERE level_id = lvl_n4_id AND (sort_order = 22 OR sort_order = 47);
    IF les_id IS NOT NULL THEN
        -- Clear existing grammar points for this lesson to re-seed cleanly
        DELETE FROM examples WHERE content_type = 'GRAMMAR' AND content_id IN (SELECT grammar_id FROM grammar_points WHERE lesson_id = les_id);
        DELETE FROM grammar_points WHERE lesson_id = les_id;

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V/Adj/N(普通形) + そうです', 'Nghe nói là... (truyền đạt thông tin nghe lại)', 'Dùng truyền đạt lại tin tức, tin đồn nghe từ người khác hoặc báo chí mà không thêm suy đoán cá nhân.
Lưu ý: Đi với thể thông thường (kể cả N/Adj-な + だ).', 'V/Adj-い(普通形) + そうです | Adj-な/N + だ + そうです', 'N4', 1, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '天気予報（てんきよほう）によると、明日（あした）は 寒（さむ）くなる そうです。', 'てんきよほうによると、あしたは さむくなる そうです。', 'Theo dự báo thời tiết thì nghe nói ngày mai trời sẽ trở lạnh.', 1),
        ('GRAMMAR', g_id, 'クララさんは 昔（むかし） バレリーナだった そうです。', 'クララさんは むかし バレリーナだった そうです。', 'Nghe nói ngày xưa cô Clara từng là vũ công múa bale.', 2);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V/Adj/N(普通形) + ようです', 'Hình như là..., dường như (phán đoán từ căn cứ giác quan)', 'Dựa vào thông tin mắt thấy, tai nghe hoặc cảm nhận trực tiếp của bản thân để đưa ra suy đoán.
Lưu ý: Suy đoán qua cảm nhận trực quan.', 'V/Adj-い(普通形) + ようです | Adj-な + な + ようです | N + の + ようです', 'N4', 2, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '人（ひと）が 大勢（おおぜい） 集（あつ）まっていますね。事故（じこ）の ようです。', 'ひとが おおぜい あつまっていますね。じこの ようです。', 'Đông người tập trung quá nhỉ. Hình như là có tai nạn.', 1);

    END IF;

    -- ==========================================
    -- Bài 48
    -- ==========================================
    SELECT lesson_id INTO les_id FROM lessons WHERE level_id = lvl_n4_id AND (sort_order = 23 OR sort_order = 48);
    IF les_id IS NOT NULL THEN
        -- Clear existing grammar points for this lesson to re-seed cleanly
        DELETE FROM examples WHERE content_type = 'GRAMMAR' AND content_id IN (SELECT grammar_id FROM grammar_points WHERE lesson_id = les_id);
        DELETE FROM grammar_points WHERE lesson_id = les_id;

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, '動詞の使役形 (V-使役形)', 'Thể Sai khiến (Causative Form)', 'Diễn tả việc bắt ai làm gì hoặc cho phép ai làm gì.
Lưu ý: N1(bề trên) + は + N2(bề dưới) + に + N3 を + V-使役形.', 'Nhóm 1: i -> a + せる | Nhóm 2: bỏ ます + させる | Nhóm 3: こさせる / させる', 'N4', 1, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '課長（かちょう）は 部下（ぶか）を 出張（しゅっちょう）させます。', 'かちょうは ぶかを しゅっちょうさせます。', 'Tổ trưởng bắt cấp dưới đi công tác.', 1),
        ('GRAMMAR', g_id, '子供（こども）に 自由（じゆう）に 遊（あそ）ばせます。', 'こどもに じゆうに あそばせます。', 'Tôi cho phép con cái tự do chơi đùa.', 2);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'V-使役形 + ていただけませんか', 'Xin phép cho tôi được làm gì', 'Mẫu câu xin phép vô cùng lịch sự khi muốn người khác cho phép mình làm việc gì.
Lưu ý: Rất lịch sự khi xin nghỉ, xin về sớm.', 'V-使役形-て + いただけませんか', 'N4', 2, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '気分（きぶん）が 悪（わる）いので、早退（そうたい）させて いただけませんか。', 'きぶんが わるいので、そうたいさせて いただけませんか。', 'Vì trong người thấy không được khỏe, anh/chị cho phép em xin về sớm được không ạ?', 1);

    END IF;

    -- ==========================================
    -- Bài 49
    -- ==========================================
    SELECT lesson_id INTO les_id FROM lessons WHERE level_id = lvl_n4_id AND (sort_order = 24 OR sort_order = 49);
    IF les_id IS NOT NULL THEN
        -- Clear existing grammar points for this lesson to re-seed cleanly
        DELETE FROM examples WHERE content_type = 'GRAMMAR' AND content_id IN (SELECT grammar_id FROM grammar_points WHERE lesson_id = les_id);
        DELETE FROM grammar_points WHERE lesson_id = les_id;

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, '尊敬語 (Sonkeigo - Tôn kính ngữ)', 'Động từ kính ngữ đặc biệt & Cấu trúc tôn kính', 'Dùng để nâng cao vị thế và thể hiện sự tôn kính tuyệt đối đối với hành động của cấp trên, đối tác, khách hàng.
Lưu ý: Dành riêng cho hành động của đối phương / cấp trên.', 'Đặc biệt: いらっしゃいます (行/来/い), おっしゃいます (言), ご覧になります (見), なさいます (し)...', 'N4', 1, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '社長（しゃちょう）は もう お帰り（かえ）に なりました。', 'しゃちょうは もう おかえりに なりました。', 'Giám đốc đã đi về rồi ạ.', 1),
        ('GRAMMAR', g_id, '何を ご覧（らん）に なっていますか。', 'なにを ごらんに なっていますか。', 'Ngài đang xem gì đấy ạ?', 2);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'お V-ます(bỏ) になります', 'Cấu trúc chuyển động từ thường thành tôn kính ngữ', 'Công thức tạo kính ngữ cho động từ nhóm 1 và nhóm 2.
Lưu ý: Không dùng cho động từ nhóm 3.', 'お + V-ます(bỏ) + になります', 'N4', 2, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '部長（ぶちょう）は 新聞（しんぶん）を お読み（よみ）に なっています。', 'ぶちょうは しんぶんを およみに なっています。', 'Trưởng phòng đang đọc báo ạ.', 1);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'お V-ます(bỏ) ください', 'Kính ngữ nhờ vả / Mời làm gì', 'Mời khách hàng hoặc cấp trên làm gì một cách trang trọng.
Lưu ý: Mời mọc trang trọng.', 'お + V-ます(bỏ) + ください | ご + N + ください', 'N4', 3, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, 'どうぞ こちらに お掛け（かけ） ください。', 'どうぞ こちらに おかけ ください。', 'Xin mời ngài ngồi vào đây ạ.', 1);

    END IF;

    -- ==========================================
    -- Bài 50
    -- ==========================================
    SELECT lesson_id INTO les_id FROM lessons WHERE level_id = lvl_n4_id AND (sort_order = 25 OR sort_order = 50);
    IF les_id IS NOT NULL THEN
        -- Clear existing grammar points for this lesson to re-seed cleanly
        DELETE FROM examples WHERE content_type = 'GRAMMAR' AND content_id IN (SELECT grammar_id FROM grammar_points WHERE lesson_id = les_id);
        DELETE FROM grammar_points WHERE lesson_id = les_id;

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, '謙譲語 (Kenjougo - Khiêm nhường ngữ)', 'Động từ khiêm nhường đặc biệt & Cấu trúc khiêm nhường', 'Hạ thấp hành động của bản thân hoặc người thuộc phía mình để nâng cao sự tôn trọng với đối phương.
Lưu ý: Dành riêng cho hành động của bản thân.', 'Đặc biệt: 参ります (行/来), おります (い), 申します (言), いたします (し), いただきます (食/飲/もら)...', 'N4', 1, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '私（わたし）は IMCの ミラーと 申（もう）します。', 'わたしは IMCの ミラーと もうします。', 'Tôi tên là Miller đến từ công ty IMC ạ.', 1),
        ('GRAMMAR', g_id, '明日（あした） 10時（じゅうじ）に 参（まい）ります。', 'あした じゅうじに まいります。', 'Ngày mai vào lúc 10 giờ tôi sẽ đến ạ.', 2);

        INSERT INTO grammar_points (lesson_id, pattern, meaning, explanation, structure, jlpt_level, sort_order, status)
        VALUES (les_id, 'お V-ます(bỏ) します / ご N します', 'Cấu trúc khiêm nhường ngữ chung', 'Biểu thị hành động mình làm giúp hoặc hướng đến đối phương với thái độ hạ mình.
Lưu ý: Hành động có liên quan / giúp đỡ đối phương.', 'お + V-ます(bỏ) + します | ご + N(hán tự) + します', 'N4', 2, 'PUBLISHED')
        RETURNING grammar_id INTO g_id;

        INSERT INTO examples (content_type, content_id, japanese_text, furigana, translation_vi, sort_order)
        VALUES 
        ('GRAMMAR', g_id, '重（おも）そうですね。お持ち（もち）しましょうか。', 'おもそうですね。おもちしましょうか。', 'Trông có vẻ nặng nhỉ. Để tôi mang giúp ngài nhé.', 1),
        ('GRAMMAR', g_id, '本日（ほんじつ）の 予定（よてい）を ご案内（あんない）いたします。', 'ほんじつの よていを ごあんないいたします。', 'Tôi xin phép được hướng dẫn lịch trình ngày hôm nay ạ.', 2);

    END IF;

END $$;