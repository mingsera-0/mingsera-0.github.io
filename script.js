/* =========================================================
   Dayoung Kang Portfolio
   1) 인트로: 도망다니는 원 → 손으로 박수치듯 잡기 → 제목으로 이동 → 손이 열리며 제목 등장
      + 다시 잡기: 손이 다시 닫히고 원이 튀어나와 인트로로 돌아감
   2) 내비게이션 / 작품 상세 화면 (주소 #/work/키 → 뒤로가기로 원래 화면 복귀)
   3) 메일 봉투 열기 / 주소 복사
   4) 스크롤하면 부드럽게 나타나기
   ========================================================= */
(function () {
    'use strict';

    /* ---------- 작품 데이터 ----------
       키 = HTML의 data-key, 주소 = #/work/키
       name: 작품 이름 (상세 화면 큰 제목)
       tags: 메인 이미지 위 이름표의 분류
       items: 작품 정보 목록 [{ caption: 작품명·연도, materials: 재료·크기 }] (여러 점이면 여러 개)
       year / materials: items 대신 간단히 쓸 때 (연도 / 재료)
       desc: 작품 설명  → 모두 ko(한국어) · en(영어) · ja(일본어)
       images: 상세 화면 왼쪽 사진 (예: ['images/artwork1.jpg'])
               비워두면 메인 사진, 그것도 없으면 회색 자리 한 칸으로 표시
       ※ 일본어(ja)의 | 표시는 줄이 바뀌어도 되는 자리 (단어 중간에서 끊기지 않게). 화면에는 안 보여요
       lights: 전구 버튼으로 바꾸는 사진 { on: 켜진 사진, off: 꺼진 사진 } (처음엔 켜진 사진)
       ratio:  상세 사진 비율 (기본 '3 / 4' 세로. 더 길게 '2 / 3', 덜 길게 '4 / 5', 원래 비율 그대로 'auto')
       focus:  사진을 자를 때 중심 (기본 '50% 50%' 가운데.
               '45% 50%' → 조금 왼쪽을 중심으로, '50% 40%' → 조금 위쪽을 중심으로)
       ※ '임시 문구'라고 적힌 작품은 실제 내용으로 바꿔주세요 */
    const WORKS = {
        // 이력 페이지 (#/about) — 내용은 index.html의 profile-page에서 직접 수정
        'profile': { name: 'About', template: 'profile' },
        'fluid-series': {
            name: 'Fluid Series', tags: 'Art Work · Glass · Metal',
            items: [
                {
                    caption: {
                        ko: '〈Fluid Series No.1〉, 2026',
                        en: 'Fluid Series No.1, 2026',
                        ja: '〈Fluid Series No.1〉, 2026'
                    },
                    materials: {
                        ko: '파티네이션한 적동, 블로잉 유리, 아크릴 물감, 전구, 130×120×480mm',
                        en: 'Patinated copper, blown glass, acrylic paint, light bulb, 130×120×480mm',
                        ja: '緑青仕上げの|銅、|吹きガラス、|アクリル絵具、|電球、|130×120×480mm'
                    }
                }
            ],
            desc: {
                ko: '라바램프 속 라바는 떠올랐다 가라앉기를 끝없이 반복한다. 꿈도 그렇다. 현실에 밀려 잠시 가라앉아도 사라지지 않고 언젠가 다시 떠오른다. 〈Fluid Series〉는 그렇게 흐르던 꿈을 단단한 형태로 붙잡아 둔 조명이다. 유리 속 작은 기포는 흠처럼 보이지만 불을 켜면 가장 먼저 반짝인다. 감추고 싶던 불완전함이 오히려 그 사람만의 빛이 된다. 보는 사람마다 이 램프에서 각자의 꿈을 발견하기를 바란다.',
                en: 'The lava in a lava lamp rises and sinks, over and over. Dreams are the same. Pushed down by reality, they may sink for a while, but they never disappear; someday they rise again. Fluid Series is a lamp that holds those drifting dreams in solid form. The tiny bubbles in the glass look like flaws, yet they are the first to sparkle when the light comes on. The imperfections you once wanted to hide become a light that is yours alone. I hope everyone who looks at this lamp finds a dream of their own in it.',
                ja: 'ラバランプの|中の|ラバは、|浮かんでは|沈む|ことを|果てしなく|繰り返す。|夢も|同じだ。|現実に|押されて|しばらく|沈んでも、|消える|ことは|なく、|いつか|また|浮かび上がる。|〈Fluid Series〉は、|そうして|流れていた|夢を|確かな|かたちに|留めた|照明である。|ガラスの|中の|小さな|気泡は|傷のように|見えるが、|明かりを|灯すと|真っ先に|きらめく。|隠したかった|不完全さこそが、|その人だけの|光になる。|見る人が|それぞれ、|この|ランプの|中に|自分だけの|夢を|見つけて|くれる|ことを|願っている。'
            },
            images: ['images/artwork1.jpg'],
            ratio: '3 / 4',
            focus: '50% 50%'
        },
        'layer-series': {
            name: 'Layer Series', tags: 'Art Work · Furniture · Light',
            items: [
                {
                    caption: {
                        ko: '〈Layer Series 콘솔〉, 2026',
                        en: 'Layer Series Console, 2026',
                        ja: '〈Layer Series コンソール〉, 2026'
                    },
                    materials: {
                        ko: '스테인리스 스틸, 천, 전구, 1325×580×685mm',
                        en: 'Stainless steel, fabric, light bulb, 1325×580×685mm',
                        ja: 'ステンレス、|布、|電球、|1325×580×685mm'
                    }
                },
                {
                    caption: {
                        ko: '〈Layer Series 플로어 조명〉, 2026',
                        en: 'Layer Series Floor Lamp, 2026',
                        ja: '〈Layer Series フロアランプ〉, 2026'
                    },
                    materials: {
                        ko: '스테인리스 스틸, 천, 전구, 플라스틱, 250×250×1310mm',
                        en: 'Stainless steel, fabric, light bulb, plastic, 250×250×1310mm',
                        ja: 'ステンレス、|布、|電球、|プラスチック、|250×250×1310mm'
                    }
                },
                {
                    caption: {
                        ko: '〈Layer Series 사이드 테이블〉, 2026',
                        en: 'Layer Series Side Table, 2026',
                        ja: '〈Layer Series サイドテーブル〉, 2026'
                    },
                    materials: {
                        ko: '스테인리스 스틸, 천, 전구, 350×350×480mm',
                        en: 'Stainless steel, fabric, light bulb, 350×350×480mm',
                        ja: 'ステンレス、|布、|電球、|350×350×480mm'
                    }
                }
            ],
            desc: {
                ko: '비행기가 두꺼운 구름층을 뚫고 올라선 순간 창밖에는 산맥이 겹겹이 펼쳐져 있었다. 앞을 가로막는 벽처럼 보이던 구름은 사실 지나갈 수 있는 얇은 층이었다. 〈Layer Series〉는 그 순간의 해방감을 담은 가구다. 불이 꺼져 있을 때는 속을 알 수 없는 하나의 덩어리지만 불을 켜면 그 안에 쌓여 있던 층들이 빛과 함께 드러난다. 우리를 막고 있다고 느끼는 것들도 어쩌면 빛이 통과하는 얇은 층일지 모른다. 그 너머에는 늘 다음 풍경이 있다.',
                en: 'The moment the plane broke through a thick layer of clouds, mountain ranges unfolded outside the window, one behind another. The clouds that had looked like a wall blocking the way were, in fact, thin layers I could pass through. Layer Series is furniture that holds the sense of release from that moment. With the light off, each piece is a single mass that keeps its inside hidden; with the light on, the layers stacked within appear along with the light. Perhaps the things we feel are holding us back are also just thin layers that let the light through. Beyond them, there is always another view.',
                ja: '飛行機が|厚い|雲の|層を|突き抜けた|瞬間、|窓の|外には|山並みが|幾重にも|広がっていた。|行く手を|阻む|壁のように|見えていた|雲は、|実は|通り抜けられる|薄い|層だった。|〈Layer Series〉は、|その|瞬間の|解放感を|込めた|家具である。|明かりが|消えていると、|中の|見えない|ひとつの|かたまりだが、|明かりを|灯すと、|その|内に|重なっていた|層が|光とともに|現れる。|私たちを|阻んでいると|感じる|ものも、|もしかすると|光が|通り抜ける|薄い|層なのかもしれない。|その|向こうには、|いつも|次の|景色が|ある。'
            },
            // 전구 버튼: 켜진 사진 / 꺼진 사진 (처음엔 켜진 사진)
            lights: { on: 'images/artwork2.jpg', off: 'images/artwork2_1.jpg' },
            ratio: 'auto'    // 가로 사진 원래 비율 그대로
        },
        'perfect-ambiguity': {
            name: '완벽한 애매함', tags: 'Art Work · Book',
            items: [
                {
                    caption: { ko: '〈완벽한 애매함〉, 2026', en: 'Perfect Ambiguity, 2026', ja: '〈完璧な曖昧さ〉, 2026' },
                    materials: { ko: '작가노트, 기획 · 글 · 편집 디자인, 210×280mm', en: 'Artist’s book, concept · writing · editorial design, 210×280mm', ja: '作家ノート、|企画・|執筆・|エディトリアルデザイン、|210×280mm' }
                }
            ],
            desc: {
                ko: '〈완벽한 애매함〉은 〈Layer\u00A0Series〉와 〈Fluid\u00A0Series〉를 만들며 쓴 작가노트다. 나는 오랫동안 작품에 깊은 서사와 무거운 메시지를 쌓아야 좋은 작업이라고 믿었지만, 그 방식은 늘 버거웠다. DMZ 전시 현장에서 작가가 아무리 완벽하게 의도를 쌓아도 그 완벽함은 관객에게 그대로 도착하지 않는다는 것을 보았고, 완벽은 작가의 머릿속에서만 성립하는 상태라는 것을 알게 되었다. 그 뒤로 나는 의도와 결과 사이의 간극을 지워야 할 문제로 보지 않는다. 〈Layer\u00A0Series〉에서 벽처럼 보이던 구름이 사실 빛이 통과하는 얇은 층이었듯, 〈Fluid\u00A0Series〉에서 라바를 덜어낸 라바램프가 오히려 꿈을 단단한 금속으로 붙잡듯, 내 작업은 그 애매한 틈에서 시작된다. 보는 사람마다 다르게 읽는 오역도 반긴다. 자기 눈에 보이는 대로 사물을 해석하는 일이 그 사물과 애착을 쌓는 방식이라고 믿기 때문이다. 거창한 메시지를 전하기보다 사람과 사물이 부담 없이 마주할 수 있는 거리에서 작동하는 언어, 이 책은 그 언어를 찾아가는 기록이다.',
                en: 'Perfect Ambiguity is an artist’s book written while making Layer\u00A0Series and Fluid\u00A0Series. For a long time I believed good work meant building up deep narratives and heavy messages, but that way of working always felt like too much. At the DMZ exhibition, I saw that no matter how perfectly an artist builds an intention, that perfection never arrives at the audience as it is. Perfection, I realized, exists only inside the artist’s head. Since then, I no longer see the gap between intention and result as something to erase. Just as the clouds that looked like a wall in Layer\u00A0Series turned out to be thin layers that let light through, and just as the lava lamp in Fluid\u00A0Series, stripped of its lava, holds the dream firmly in metal, my work begins in that ambiguous gap. I welcome misreadings, too, because interpreting an object the way it looks to you is how you grow attached to it. Rather than delivering grand messages, I look for a language that works at a distance where people and objects can meet without pressure. This book is the record of that search.',
                ja: '〈完璧な曖昧さ〉は、|〈Layer\u00A0Series〉と|〈Fluid\u00A0Series〉を|つくりながら|書いた|作家ノートである。|私は|長いあいだ、|作品に|深い|物語と|重い|メッセージを|積み重ねてこそ|よい|作品だと|信じてきたが、|その|やり方は|いつも|重荷だった。|DMZの|展示現場で、|作家が|どれほど|完璧に|意図を|積み上げても、|その|完璧さは|観客に|そのまま|届かないことを|目にし、|完璧とは|作家の|頭の|中でだけ|成り立つ|状態なのだと|知った。|それ以来、|私は|意図と|結果の|あいだの|隙間を、|消すべき|問題とは|考えない。|〈Layer\u00A0Series〉で|壁のように|見えた|雲が|実は|光を|通す|薄い|層だったように、|〈Fluid\u00A0Series〉で|ラバを|取り除いた|ラバランプが|かえって|夢を|硬い|金属に|つなぎとめるように、|私の|作品は|その|曖昧な|隙間から|始まる。|見る|人ごとに|違って|読まれる|「誤訳」も|歓迎する。|自分の|目に|映る|ままに|ものを|解釈することが、|その|ものへの|愛着を|育てる|方法だと|信じているからだ。|大げさな|メッセージを|伝えるよりも、|人と|ものが|気負わずに|向き合える|距離で|はたらく|言葉。|この|本は、|その|言葉を|探していく|記録である。'
            },
            // 앞표지 → 질문 → 답 → 과정(흑백) → 손 → 조명 갓 → 메모 → 구리 → 마지막 펼침면 → 뒷표지
            images: [
                'images/pa-cover-front.jpg',
                'images/pa-spread-1.jpg',
                'images/pa-spread-2.jpg',
                'images/pa-spread-3.jpg',
                'images/pa-spread-4.jpg',
                'images/pa-spread-5.jpg',
                'images/pa-spread-6.jpg',
                'images/pa-spread-7.jpg',
                'images/pa-spread-8.jpg',
                'images/pa-cover-back.jpg'
            ],
            ratio: 'auto'    // 펼침면이 잘리지 않게 원래 비율 그대로
        },
        'giwa-series': {
            name: 'Giwa Series', tags: 'Art Work · Ceramic · Metal',
            items: [
                {
                    caption: { ko: '〈기와 – 접시 L, 돌빛〉, 2023', en: 'Giwa – Plate L, Stone, 2023', ja: '〈Giwa – 皿 L、石色〉, 2023' },
                    materials: { ko: '도자, 황동, 250×250×70mm', en: 'Ceramic, brass, 250×250×70mm', ja: '陶磁、|真鍮、|250×250×70mm' }
                },
                {
                    caption: { ko: '〈기와 – 접시 L, 먹빛〉, 2023', en: 'Giwa – Plate L, Ink, 2023', ja: '〈Giwa – 皿 L、墨色〉, 2023' },
                    materials: { ko: '도자, 황동에 은도금, 250×250×70mm', en: 'Ceramic, silver-plated brass, 250×250×70mm', ja: '陶磁、|銀めっきの|真鍮、|250×250×70mm' }
                },
                {
                    caption: { ko: '〈기와 – 그릇 L, 돌빛〉, 2023', en: 'Giwa – Bowl L, Stone, 2023', ja: '〈Giwa – 器 L、石色〉, 2023' },
                    materials: { ko: '도자, 황동, 260×260×80mm', en: 'Ceramic, brass, 260×260×80mm', ja: '陶磁、|真鍮、|260×260×80mm' }
                },
                {
                    caption: { ko: '〈기와 – 그릇 S, 옥빛〉, 2023', en: 'Giwa – Bowl S, Jade, 2023', ja: '〈Giwa – 器 S、翡翠色〉, 2023' },
                    materials: { ko: '도자, 황동에 은도금, 160×160×75mm', en: 'Ceramic, silver-plated brass, 160×160×75mm', ja: '陶磁、|銀めっきの|真鍮、|160×160×75mm' }
                },
                {
                    caption: { ko: '〈기와 – 그릇 S, 옥빛〉, 2023', en: 'Giwa – Bowl S, Jade, 2023', ja: '〈Giwa – 器 S、翡翠色〉, 2023' },
                    materials: { ko: '도자, 황동, 160×160×75mm', en: 'Ceramic, brass, 160×160×75mm', ja: '陶磁、|真鍮、|160×160×75mm' }
                },
                {
                    caption: { ko: '〈기와 – 그릇 S, 달빛〉, 2023', en: 'Giwa – Bowl S, Moonlight, 2023', ja: '〈Giwa – 器 S、月白〉, 2023' },
                    materials: { ko: '도자, 황동, 160×160×75mm', en: 'Ceramic, brass, 160×160×75mm', ja: '陶磁、|真鍮、|160×160×75mm' }
                }
            ],
            desc: {
                ko: '기와는 흙으로 빚은 한 장의 조각이지만 여러 장이 겹쳐지며 하나의 지붕을 이룬다. 〈기와〉 시리즈는 기와의 곡선과 형태를 그릇으로 옮기고, 그 위에 결합할 금속을 사용자가 직접 고르도록 한 작업이다. 같은 그릇이라도 황동을 더하면 따뜻해지고 은빛을 더하면 차분해진다. 서리빛, 먹빛, 솔빛, 안개빛의 흙과 금속의 조합에 따라 사물은 저마다 다른 표정을 갖는다. 완성은 사용하는 사람의 선택으로 이루어진다.',
                en: 'A giwa, the traditional Korean roof tile, is a single piece shaped from clay, yet many of them overlap to form one roof. The Giwa series carries the curves and forms of the roof tile into tableware, and lets the user choose the metal that joins it. The same vessel feels warmer with brass and calmer with silver. Depending on how clay in frost, ink, pine, and mist tones meets the metal, each object takes on its own expression. The work is completed by the choice of the person who uses it.',
                ja: '瓦は|土から|生まれた|一枚の|かけらだが、|幾枚も|重なり合って|ひとつの|屋根を|つくる。|〈Giwa〉シリーズは、|瓦の|曲線と|かたちを|器に|写し取り、|そこに|組み合わせる|金属を|使う人が|自ら|選べるようにした|作品である。|同じ|器でも、|真鍮を|添えれば|温かみが|増し、|銀を|添えれば|静けさが|生まれる。|霜色、|墨色、|松葉色、|霞色の|土と|金属の|組み合わせによって、|器は|それぞれ|異なる|表情を|見せる。|完成は、|使う人の|選択に|よって|もたらされる。'
            },
            // 세로 대표 사진 → 먹빛 접시 → 금속을 고르는 구조 → 옥빛·은도금 → 황동
            images: [
                'images/artwork3_1.jpg',
                'images/artwork3_2.jpg',
                'images/artwork3_3.jpg',
                'images/artwork3_4.jpg',
                'images/artwork3_5.jpg',
                'images/artwork3_6.jpg'
            ],
            ratio: 'auto'    // 사진마다 원래 비율 그대로 (세로·가로 섞임)
        },
        'aimaimusi': {
            name: 'aimaimusi', tags: 'Brand Identity',
            template: 'brand',     // 작품 페이지가 아니라 브랜드 페이지 레이아웃
            lead: {
                ko: '애매함의 틈에서 사람과 사물이 다정하게 만나길 바라는 디자인 스튜디오',
                en: 'A design studio hoping people and objects meet tenderly in the gaps of ambiguity',
                ja: '曖昧さの|すき間で、|人と|ものが|やさしく|出会うことを|願う|デザインスタジオ'
            },
            desc: {
                ko: '일본어로 애매함을 뜻하는 ‘아이마이(曖昧)’와 벌레를 뜻하는 ‘무시(虫)’를 합친 이름입니다. ‘책벌레’라는 말처럼 벌레에도 사랑스러운 구석이 있듯, 어디에도 딱 맞지 않는 애매함도 작고 사랑스러운 것으로 바라봅니다. ‘아이마이’는 영어의 ‘I’와 ‘My’로도 들려 ‘나의 애매함’이라는 뜻도 품고 있습니다.',
                en: 'The name combines aimai (曖昧), Japanese for ambiguity, and mushi (虫), meaning bug. Just as the word “bookworm” shows there is something lovable even in a bug, aimaimusi sees the ambiguity that never quite fits anywhere as something small and lovable. “Aimai” also echoes the English “I” and “My,” carrying the meaning “my ambiguity.”',
                ja: '日本語で|曖昧さを|意味する|「あいまい(曖昧)」と、|虫を|意味する|「むし(虫)」を|合わせた|名前です。|「本の虫」という|言葉のように|虫にも|愛らしい|ところが|あるように、|どこにも|ぴったり|はまらない|曖昧さも、|小さく|愛おしい|ものとして|見つめます。|「あいまい」は|英語の|「I」と|「My」にも|聞こえ、|「わたしの|曖昧さ」という|意味も|込められています。'
            },
            info: [
                { label: 'Year', value: '2026' },
                { label: 'Role', value: { ko: '브랜딩 · 로고 · 그래픽 디자인 (1인)', en: 'Branding, logo, graphic design (solo)', ja: 'ブランディング・|ロゴ・|グラフィック|デザイン|(個人制作)' } },
                { label: 'Tools', value: 'Adobe Illustrator, Adobe Photoshop, aicron' }
            ]
        },
        'sushi-zukan': {
            name: '스시도감', tags: 'Content · Planning · Web',
            template: 'case',      // 프로젝트 페이지 (브랜드 페이지와 같은 레이아웃)
            note: { word: 'すし図鑑', text: 'Sushi Zukan' },
            link: 'https://mingsera-0.github.io/sushi/',
            // 실제 화면 영상: 왼쪽 PC / 오른쪽 모바일
            videos: [
                { src: 'images/sushi-pc.mp4', poster: 'images/sushi-pc-poster.jpg', ratio: '1600 / 814', kind: 'pc' },
                { src: 'images/sushi-mobile.mp4', poster: 'images/sushi-mobile-poster.jpg', ratio: '600 / 1100', kind: 'mobile' }
            ],
            lead: {
                ko: '먹고도 이름을 모르는 초밥을 위한 도감',
                en: 'A guide to the sushi you’ve eaten but can’t name',
                ja: '食べたのに|名前が|わからない、|寿司の|ための|図鑑'
            },
            desc: {
                ko: '일본 초밥집 메뉴판은 일본 사람에게도 어렵습니다. 스시도감은 초밥을 종류별로 모아 이름과 발음, 맛, 생김새를 한눈에 찾아볼 수 있게 만든 웹 도감입니다.',
                en: 'Sushi menus in Japan are hard to read, even for Japanese people. Sushi Zukan sorts sushi by type so you can look up its name, pronunciation, taste, and appearance at a glance.',
                ja: '日本の|寿司屋の|メニューは、|日本人にも|わかりにくいものです。|すし図鑑は|寿司を|種類別に|集め、|名前と|読み方、|味、|見た目を|ひと目で|調べられる|ウェブ図鑑です。'
            },
            info: [
                { label: 'Year', value: '2026' },
                { label: 'Role', value: { ko: '기획 · 디자인 · 개발 (1인)', en: 'Planning, design, development (solo)', ja: '企画・|デザイン・|開発|(個人制作)' } },
                { label: 'Tools', value: 'HTML, CSS, JavaScript, Nano Banana 2' }
            ],
            why: {
                title: {
                    ko: '메뉴판은 읽기 어렵고, 먹고 나면 이름이 기억나지 않습니다',
                    en: 'Hard to read on the menu, hard to remember after you eat',
                    ja: 'メニューは|読みにくく、|食べた|あとは|名前を|思い出せません'
                },
                // 이유는 이어 쓰지 않고 하나씩 나눔
                reasons: [
                    { ko: '같은 참치라도 부위에 따라 이름이 달라짐', en: 'The same tuna goes by a different name for each cut', ja: '同じ|マグロでも、|部位に|よって|名前が|変わる' },
                    { ko: '생김새가 비슷해 눈으로 구별하기 어려움', en: 'Many look so alike that they’re hard to tell apart', ja: '見た目が|似ていて、|目で|見分けにくい' },
                    { ko: '종류가 워낙 많아 일본 사람도 다 알지 못함', en: 'There are so many that even Japanese people don’t know them all', ja: '種類が|あまりに|多く、|日本人でも|すべては|知らない' }
                ],
                names: ['中とろ','大とろ','赤身','メバチマグロ','キハダマグロ','ネギトロ','カツオ','マカジキ','メカジキ','サーモン','平目','ホシガレイ','マツカワガレイ','サメガレイ','マダイ','イシダイ','キンメダイ','ブリ','ハマチ','カンパチ','シマアジ','アジ','イワシ','サバ','コハダ','サンマ','甘えび','ボタンエビ','車海老','ホタテ','赤貝','つぶ貝','ほっき貝','イカ','タコ','イクラ','ウニ','数の子','とびこ','穴子','えんがわ','玉子'],
                // 그래서 무엇을 하려는지 (목적)
                goal: {
                    ko: '모르는 초밥도 쉽게 찾아보고 망설임 없이 주문할 수 있도록, 이름과 발음, 생김새를 한곳에 모았습니다.',
                    en: 'To make any sushi easy to look up and easy to order, I brought its name, pronunciation, and look together in one place.',
                    ja: '知らない|寿司も|すぐに|調べて|迷わず|注文できるように、|名前と|読み方、|見た目を|一か所に|集めました。'
                }
            },
            features: [
                { icon: 'grid',   title: { ko: '분류', en: 'Categories', ja: '分類' },
                  text: { ko: '초밥집 메뉴판과 같은 8가지로 분류', en: 'Eight groups, the same as on a sushi menu', ja: '寿司屋の|メニューと|同じ|8つの|分類' } },
                { icon: 'speech', title: { ko: '이름', en: 'Names', ja: '名前' },
                  text: { ko: '일본어 이름 옆에 한국어 발음 표기', en: 'Korean pronunciation beside each Japanese name', ja: '日本語の|名前の|横に|韓国語の|読み方' } },
                { icon: 'search', title: { ko: '검색', en: 'Search', ja: '検索' },
                  text: { ko: '한국어든 일본어든, 발음이나 뜻으로도 검색', en: 'Search in Korean or Japanese, by sound or by meaning', ja: '韓国語でも|日本語でも、|読みや|意味でも|検索できる' } },
                { icon: 'star',   title: { ko: '맛', en: 'Taste', ja: '味' },
                  text: { ko: '단맛·향·감칠맛은 별점으로, 식감은 말로', en: 'Stars for sweetness, aroma, and umami; words for texture', ja: '甘み・|香り・|旨みは|星で、|食感は|言葉で' } },
                { icon: 'level',  title: { ko: '난이도', en: 'Level', ja: '難易度' },
                  text: { ko: '초·중·상으로 나눠 처음이라면 ‘초’부터', en: 'Three levels, so beginners know where to start', ja: '初・|中・|上に|分け、|初めてなら|「初」から' } },
                { icon: 'eye',    title: { ko: '구분법', en: 'Look-alikes', ja: '見分け方' },
                  text: { ko: '닮은 초밥과 구별하는 포인트 4가지', en: 'Four points to tell it from look-alikes', ja: '似た|寿司と|見分ける|4つの|ポイント' } }
            ],
            design: {
                parts: [
                    {
                        title: { ko: '목록', en: 'List', ja: '一覧' },
                        layout: 'wide',
                        img: 'images/sushi-list.jpg',
                        points: [
                            { ko: '꾸밈은 덜어내고, 같은 크기의 네모 칸에 초밥을 하나씩 담음', en: 'No decoration — every sushi in a square frame of the same size', ja: '飾りを|省き、|同じ|大きさの|四角い|枠に|寿司を|一つずつ' },
                            { ko: '칸이 같아 색과 결의 차이가 바로 비교됨', en: 'Identical frames make color and texture easy to compare', ja: '枠が|同じ|なので、|色や|身の|違いを|すぐ|比較' },
                            { ko: 'Nano Banana 2로 모든 사진의 빛과 각도를 맞춰 통일감을 줌', en: 'Light and angle matched across every photo with Nano Banana 2', ja: 'Nano Banana 2で|すべての|写真の|光と|角度を|統一' }
                        ]
                    },
                    {
                        title: { ko: '상세 정보', en: 'Detail', ja: '詳細' },
                        layout: 'side',
                        img: 'images/sushi-detail.jpg',
                        points: [
                            { label: { ko: '이름', en: 'Name', ja: '名前' },
                              text: { ko: '일본어 이름은 크게, 한자는 한 글자씩 네모에 담음', en: 'Japanese name set large, each kanji in its own box', ja: '日本語の|名前は|大きく、|漢字は|一文字ずつ|四角に' } },
                            { label: { ko: '사진', en: 'Photo', ja: '写真' },
                              text: { ko: '위아래 선 사이에 사진 하나만 두고 여백을 넉넉히 줘 형태에 집중하게 함', en: 'One photo between two lines with plenty of space, so the shape stands out', ja: '上下の|線の|間に|写真を|一枚だけ|置き、|余白を|広く|とって|形に|集中' } },
                            { label: { ko: '설명', en: 'Text', ja: '説明' },
                              text: { ko: '맛을 설명하는 핵심 단어만 굵게 써 훑어만 봐도 맛이 그려짐', en: 'Only key taste words in bold, so a quick skim tells you the flavor', ja: '味を|表す|キーワード|だけを|太字に|し、|ざっと|見るだけで|味が|わかる' } },
                            { label: { ko: '맛', en: 'Taste', ja: '味' },
                              text: { ko: '단맛·향·감칠맛은 별점으로 비교, 식감은 말로 풀어 씀', en: 'Stars for sweetness, aroma, and umami; words for texture', ja: '甘み・|香り・|旨みは|星で|比較、|食感は|言葉で' } },
                            { label: { ko: '구분법', en: 'Look-alikes', ja: '見分け方' },
                              text: { ko: '번호를 붙인 네 칸에 구분 포인트를 담아 눈앞의 초밥과 하나씩 맞춰 볼 수 있음', en: 'Four numbered points to check one by one against the sushi in front of you', ja: '番号を|振った|四つの|枠に|ポイントを|まとめ、|目の前の|寿司と|一つずつ|照合' } }
                        ]
                    }
                ]
            },
            mockups: [
                { src: 'images/sushi-mockup-1.jpg', r: 1.449 },
                { src: 'images/sushi-mockup-2.jpg', r: 1.519 }
            ],
            mockupNote: 'Mockups were created with generative AI.'
        },
        'neurojeo': {
            name: '느러져', tags: 'Content · YouTube · Branding',
            template: 'channel',   // 유튜브 채널: aimaimusi와 같은 브랜드 페이지 틀
            note: { word: '늘어져', text: { ko: '축 늘어진', en: 'lazy, slumped', ja: 'だらーん' } },
            lead: {
                ko: '늘어지는 하루, 맛있는 한 끼',
                en: 'A lazy day, a tasty meal',
                ja: 'だらっとした|一日に、|おいしい|ひと皿'
            },
            desc: {
                ko: '아무것도 하기 싫은 날에도 맛있는 한 끼는 챙기자는 마음으로 만든 음식 채널입니다. 집에서 편하게 만들어 먹는 한 끼와 일본 곳곳에서 맛본 음식을 담았고, 롱폼 영상과 쇼츠를 함께 기획하고 제작해 직접 운영했습니다.',
                en: 'A food channel built on one idea: even on days you don’t feel like doing anything, a good meal is worth it. It features easy meals made at home and food tasted around Japan. I planned, produced, and ran both long-form videos and Shorts.',
                ja: '何も|したくない|日でも、|おいしい|ひと皿は|ちゃんと|食べようという|思いで|作った|フード|チャンネルです。|家で|気楽に|作る|ごはんと、|日本の|各地で|味わった|料理を|紹介し、|長尺動画と|ショートを|企画・|制作して|運営しました。'
            },
            info: [
                { label: 'Year', value: '2024' },
                { label: 'Role', value: { ko: '채널 기획 · 브랜딩 · 촬영 · 편집 (1인)', en: 'Channel planning, branding, filming, editing (solo)', ja: 'チャンネル企画・|ブランディング・|撮影・|編集|(個人制作)' } },
                { label: 'Format', value: { ko: '롱폼 · 쇼츠', en: 'Long-form, Shorts', ja: '長尺動画・|ショート' } },
                { label: 'Tools', value: 'Premiere Pro, After Effects, Illustrator, Photoshop' }
            ],
            hint: { ko: '입 주변을 클릭하면 팝콘을 먹어요', en: 'Click near the mouth to feed it popcorn', ja: '口の|まわりを|クリックすると|ポップコーンを|食べます' },
            hintTouch: { ko: '꾹 눌러 팝콘을 들고 입 근처에서 놓아 주세요', en: 'Press and hold for popcorn, then let go near the mouth', ja: '長押しで|ポップコーンを|持ち、|口の|近くで|離してください' },
            logo: {
                ko: '채널 이름의 첫 글자 ‘느’로 맛있게 먹는 얼굴을 그렸습니다. 둥글고 두꺼운 획은 축 늘어진 몸처럼 느슨하고 편안한 인상을 줍니다.',
                en: 'The first letter of the channel name, “느,” became a face enjoying a good meal. Thick, rounded strokes feel loose and relaxed, like a body sprawled out on a lazy day.',
                ja: 'チャンネル名の|最初の|文字|「느」で、|おいしそうに|食べる|顔を|描きました。|丸く|太い|線が、|だらーんと|くつろいだ|体のような|ゆるさと|心地よさを|伝えます。'
            },
            parts: [
                { jamo: 'ㄴ', title: { ko: '코', en: 'Nose', ja: '鼻' },
                  text: { ko: '‘느’의 ㄴ을 비스듬히 세워 코로 표현', en: 'The ㄴ of “느,” set at a slant as the nose', ja: '「느」の|ㄴを|斜めに|立てて|鼻に' } },
                { jamo: 'ㅡ', title: { ko: '입', en: 'Mouth', ja: '口' },
                  text: { ko: 'ㅡ를 둥글게 휘어 맛있게 먹고 웃는 입으로 표현', en: 'The ㅡ curved into a mouth smiling after a tasty bite', ja: 'ㅡを|丸く|曲げ、|おいしく|食べて|笑う|口に' } },
                { jamo: '‿', title: { ko: '볼', en: 'Cheek', ja: '頬' },
                  text: { ko: '입꼬리 끝을 살짝 말아 올려 음식을 머금은 볼을 표현', en: 'A small curl at the corner of the mouth for a cheek full of food', ja: '口角の|先を|少し|巻き上げ、|食べ物を|ほおばった|頬に' } }
            ],
            banner: {
                ko: '유튜브 채널 배너입니다. 타원형 라벨에 로고를 담고 종이 질감을 더해 정겨운 분위기를 냈습니다.',
                en: 'The YouTube channel banner. The logo sits in an oval label with a paper texture for a warm, homey feel.',
                ja: 'YouTubeチャンネルの|バナーです。|楕円の|ラベルに|ロゴを|収め、|紙の|質感を|重ねて|親しみの|ある|雰囲気に|しました。'
            },
            slogan: {
                ko: '채널의 한 줄 소개이자 슬로건입니다. 부담 없이 따라 할 수 있는 한 끼라는 채널의 성격을 담았습니다.',
                en: 'The channel’s one-line introduction and slogan, capturing its spirit: meals anyone can follow without pressure.',
                ja: 'チャンネルの|ひと言|紹介であり、|スローガンです。|気軽に|まねできる|ひと皿という|チャンネルの|性格を|込めました。'
            },
            sloganText: '늘어지는 날엔 맛있는 식사',
            colors: ['#B12630', '#EEE6D5', '#123467'],
            videos: {
                copy: {
                    ko: '집에서 만든 요리 영상과 일본 여행 중 맛본 음식 영상을 함께 올렸습니다. 모든 썸네일에 엠블럼과 굵고 둥근 자막을 넣어, 요리와 여행으로 주제가 달라도 한눈에 느러져의 영상임을 알 수 있게 했습니다.',
                    en: 'The channel mixed home-cooking videos with food from trips around Japan. Every thumbnail carries the emblem and bold, rounded captions, so whether it is cooking or travel, each video is recognizable as 느러져 at a glance.',
                    ja: '家で|作る|料理の|動画と、|日本を|旅しながら|味わった|料理の|動画を|あわせて|投稿しました。|すべての|サムネイルに|エンブレムと|太く|丸い|テロップを|入れ、|料理でも|旅でも、|ひと目で|느러져の|動画だと|わかるように|しました。'
                },
                // 3 × 3: 구운주먹밥·오트밀미역죽·바나나케이크 / 오차즈케·쇼유라멘·베이글샌드위치 / 일본 시골동네·나고야·다카야마
                thumbs: ['images/nr-thumb-1.jpg', 'images/nr-thumb-2.jpg', 'images/nr-thumb-5.jpg',
                         'images/nr-thumb-3.jpg', 'images/nr-thumb-4.jpg', 'images/nr-thumb-9.jpg',
                         'images/nr-thumb-6.jpg', 'images/nr-thumb-7.jpg', 'images/nr-thumb-8.jpg']
            },
            mockups: [
                { src: 'images/nr-mockup-pc.jpg', r: 1.339 },
                { src: 'images/nr-mockup-mobile.jpg', r: 1 }
            ],
            mockupNote: 'Some mockups were created with generative AI.'
        },
        'ai-motion': {
            name: 'What’s Your Dream?', tags: 'Content · Concept Film · AI',
            template: 'case', kind: 'film',   // 스시도감과 같은 틀에 영상 내용
            note: { word: 'aimaimusi', text: { ko: '컨셉 필름', en: 'Concept film', ja: 'コンセプトフィルム' } },
            lead: {
                ko: 'AI로 만든 아이마이무시 라바램프 컨셉 필름 3편',
                en: 'Three AI-made concept films for the aimaimusi lava lamp',
                ja: 'AIで|つくった|aimaimusi|ラバランプの|コンセプトフィルム|3本'
            },
            desc: {
                ko: '라바램프 속에서 떠오르고 가라앉는 덩어리를 꿈으로 보고, 하나의 덩어리가 누군가의 꿈을 상징하는 사물로 계속 바뀌다 라바램프로 돌아오는 3편의 영상을 만들었습니다. 이미지와 영상, 음악은 AI로 만들고 Photoshop, After Effects, Premiere Pro로 다듬어 엮었습니다.',
                en: 'Seeing the blob that rises and sinks inside a lava lamp as a dream, I made three films in which a single blob keeps turning into objects that stand for someone’s dream, then returns to the lava lamp. The images, motion, and music were made with AI, then refined and edited in Photoshop, After Effects, and Premiere Pro.',
                ja: 'ラバランプの|中で|浮かんでは|沈む|かたまりを|夢と|見立て、|ひとつの|かたまりが|誰かの|夢を|象徴する|ものへと|変わり続け、|ラバランプに|戻ってくる|3本の|映像を|つくりました。|画像・|映像・|音楽は|AIで|生成し、|Photoshop、|After Effects、|Premiere Proで|整えて|編集しました。'
            },
            info: [
                { label: 'Year', value: '2026' },
                { label: 'Role', value: { ko: '기획 · AI 생성 · 편집 (1인)', en: 'Concept, AI generation, editing (solo)', ja: '企画・|AI生成・|編集|(個人制作)' } },
                { label: 'Format', value: { ko: '3편 (0:26 · 0:23 · 0:36), 3840×2160', en: '3 episodes (0:26 · 0:23 · 0:36), 3840×2160', ja: '3本|(0:26 · 0:23 · 0:36)、|3840×2160' } },
                { label: 'Tools', value: 'Nano Banana 2, Seedance 2.0 Fast, ByteDance Upscaler, Aicron Music · Photoshop, After Effects, Premiere Pro' }
            ],
            why: {
                title: { ko: '당신의 꿈은 무엇인가요?', en: 'What’s your dream?', ja: 'あなたの|夢は|何ですか?' },
                reasons: [
                    { ko: '라바램프 속 덩어리처럼, 꿈은 마음속에서 떠오르고 가라앉음', en: 'Like the blobs in a lava lamp, dreams rise and sink within us', ja: 'ラバランプの|かたまりの|ように、|夢は|心の|中で|浮かんでは|沈む' },
                    { ko: '꿈이라는 한 단어에 소망, 목표, 무의식이 겹쳐 있음', en: 'The single word “dream” holds wishes, goals, and the unconscious at once', ja: '「夢」と|いう|ひとつの|言葉に、|願い・|目標・|無意識が|重なっている' },
                    { ko: '글로 설명하기보다 감각적인 영상이 더 직관적으로 전해짐', en: 'A sensory film conveys this more directly than written explanation', ja: '文章で|説明するより、|感覚的な|映像の|ほうが|直感的に|伝わる' }
                ],
                goal: {
                    ko: '그래서 답을 정해 주는 대신 질문을 던지고, 보는 사람이 자기 꿈을 채워 넣도록 했습니다.',
                    en: 'So instead of giving an answer, the films ask a question and let viewers fill in their own dreams.',
                    ja: 'だから|答えを|決める|代わりに|問いを|投げかけ、|見る|人が|自分の|夢を|重ねられるように|しました。'
                }
            },
            full: { src: 'images/dream-film.mp4', poster: 'images/dream-film.jpg', time: '1:25' },
            episodes: [
                { no: 'Ep 1', time: '0:26', color: '#e8707a', theme: { ko: '미술 · 공예 · 추상 · 베이킹', en: 'Art · Craft · Abstract · Baking', ja: '美術・|工芸・|抽象・|ベーキング' }, sb: 'images/dream-board-1.jpg', src: 'images/dream-ep1.mp4', poster: 'images/dream-ep1.jpg' },
                { no: 'Ep 2', time: '0:23', color: '#3fae8c', theme: { ko: '기계 · 스포츠 · 경찰', en: 'Machines · Sports · Police', ja: '機械・|スポーツ・|警察' }, sb: 'images/dream-board-2.jpg', src: 'images/dream-ep2.mp4', poster: 'images/dream-ep2.jpg' },
                { no: 'Ep 3', time: '0:36', color: '#4c9be0', theme: { ko: '카페 · 바다 · 수영', en: 'Café · Sea · Swimming', ja: 'カフェ・|海・|水泳' }, sb: 'images/dream-board-3.jpg', src: 'images/dream-ep3.mp4', poster: 'images/dream-ep3.jpg' }
            ],
            revise: [
                { ko: '편마다 주제를 하나로 정리하고 끝을 라바램프와 로고로 맞춤', en: 'One theme per episode, each ending on the lava lamp and logo', ja: '1本ごとに|テーマを|ひとつに|絞り、|最後は|ラバランプと|ロゴで|そろえる' },
                { ko: '화면 전환을 늘리고 화면을 넓게 써서 리듬을 살림', en: 'More transitions and a wider use of the frame for better rhythm', ja: '画面転換を|増やし、|画面を|広く|使って|リズムを|出す' },
                { ko: '20초×3편, 1920×1080에서 길이를 편마다 조절하고 3840×2160으로 키움', en: 'From 20 s × 3 at 1920×1080 to varied lengths at 3840×2160', ja: '20秒×3本・|1920×1080から、|長さを|調整し|3840×2160に' }
            ],
            steps: [
                { title: { ko: '이미지 생성', en: 'Images', ja: '画像生成' }, tools: 'Nano Banana 2 → Photoshop', imgs: ['images/dream-step-1.jpg'],
                  points: [
                    { ko: '모든 사물을 같은 유리 질감과 색으로 생성해 하나의 덩어리처럼 보이게 함', en: 'Every object generated with the same glassy texture and color, so it reads as one blob', ja: 'すべての|ものを|同じ|ガラスの|質感と|色で|生成し、|ひとつの|かたまりに|見せる' },
                    { ko: '노드로 생성과 수정을 이어 가며 장면을 늘림', en: 'Generation and edits chained in nodes to build out the scenes', ja: 'ノードで|生成と|修正を|つなげ、|場面を|増やす' },
                    { ko: 'Photoshop으로 형태와 색을 다듬음', en: 'Shapes and colors refined in Photoshop', ja: 'Photoshopで|形と|色を|整える' }
                  ] },
                { title: { ko: '영상 생성', en: 'Motion', ja: '映像生成' }, tools: 'Seedance 2.0 Fast → After Effects', imgs: ['images/dream-step-2a.jpg', 'images/dream-step-2b.jpg'],
                  points: [
                    { ko: '앞뒤 장면을 시작·끝 프레임으로 넣어 덩어리가 다음 사물로 변하는 영상을 생성', en: 'Start and end frames used to generate the blob morphing into the next object', ja: '前後の|場面を|始点・|終点フレームに|入れ、|かたまりが|次の|ものへ|変わる|映像を|生成' },
                    { ko: 'After Effects로 클립을 이어 붙여 하나의 흐름으로 편집', en: 'Clips joined into one continuous flow in After Effects', ja: 'After Effectsで|クリップを|つなぎ、|ひとつの|流れに|編集' }
                  ] },
                { title: { ko: '업스케일', en: 'Upscale', ja: 'アップスケール' }, tools: 'ByteDance Upscaler', imgs: ['images/dream-step-3.jpg'],
                  points: [
                    { ko: '생성한 클립을 3840×2160 화질로 키움', en: 'Generated clips upscaled to 3840×2160', ja: '生成した|クリップを|3840×2160に|アップスケール' }
                  ] },
                { title: { ko: '사운드', en: 'Sound', ja: 'サウンド' }, tools: 'Aicron Music (Suno, Style only) → Premiere Pro', imgs: ['images/dream-step-4a.jpg', 'images/dream-step-4b.jpg'],
                  points: [
                    { ko: '가사 없는 배경음악을 분위기만 정해 생성', en: 'Instrumental background music generated from a style prompt only', ja: '歌詞の|ない|BGMを|スタイル指定だけで|生成' },
                    { ko: 'Premiere Pro로 효과음과 배경음악을 넣어 마무리', en: 'Sound effects and music laid in and finished in Premiere Pro', ja: 'Premiere Proで|効果音と|BGMを|入れて|仕上げ' }
                  ] }
            ]
        }
    };

    const BASE_TITLE = document.title;
    const root = document.documentElement;
    const body = document.body;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- 유틸 ---------- */
    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
    function lerp(a, b, t) { return a + (b - a) * t; }
    function easeInOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
    function easeOutBack(t) {
        const c1 = 1.25, c3 = c1 + 1;
        return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
    }
    function cssPx(name) {
        return parseFloat(getComputedStyle(root).getPropertyValue(name)) || 0;
    }
    // 스크롤 위치를 애니메이션 없이 바로 이동
    function jumpTo(y) {
        const prev = root.style.scrollBehavior;
        root.style.scrollBehavior = 'auto';
        window.scrollTo(0, y);
        root.style.scrollBehavior = prev;
    }


    /* =========================================================
       작품 이미지에 마우스를 올리면 나오는 이름표
       ========================================================= */
    document.querySelectorAll('.work-item[data-key]').forEach(function (item) {
        const d = WORKS[item.getAttribute('data-key')];
        if (!d) return;
        item.setAttribute('aria-label', d.name + ' 자세히 보기');
        const cap = document.createElement('div');
        cap.className = 'work-caption';
        cap.innerHTML = '<span class="cap-name"></span><span class="cap-tags"></span>';
        cap.querySelector('.cap-name').textContent = d.name;
        cap.querySelector('.cap-tags').textContent = d.tags;
        item.querySelector('.img-box').appendChild(cap);
        // 사진 파일을 못 찾으면 회색 자리 그대로 보이게
        const img = item.querySelector('img');
        if (img) img.addEventListener('error', function () { img.remove(); });
    });


    /* =========================================================
       스크롤하면 부드럽게 나타나기
       ========================================================= */
    let revealIO = null;
    function startReveal() {
        const els = document.querySelectorAll('.reveal:not(.is-in)');
        if (!('IntersectionObserver' in window) || reduceMotion) {
            els.forEach(function (el) { el.classList.add('is-in'); });
            return;
        }
        if (!revealIO) {
            revealIO = new IntersectionObserver(function (entries) {
                entries.forEach(function (en) {
                    if (en.isIntersecting) {
                        en.target.classList.add('is-in');
                        revealIO.unobserve(en.target);
                    }
                });
            }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
        }
        els.forEach(function (el) { revealIO.observe(el); });
    }


    /* =========================================================
       상세 화면 (같은 창 안에서 전환 · 뒤로가기 지원)
       ========================================================= */
    const viewMain = document.getElementById('viewMain');
    const viewDetail = document.getElementById('viewDetail');
    const detailBack = document.getElementById('detailBack');
    let mainScrollY = 0;
    let openedFromMain = false;   // 메인에서 눌러 들어왔는지 (뒤로가기 버튼 처리용)
    let pendingScroll = null;     // 상세 화면에서 메뉴를 눌렀을 때, 메인으로 돌아간 뒤 이동할 곳

    function routeKey() {
        if (location.hash === '#/about') return 'profile';     // 이력 페이지
        const m = location.hash.match(/^#\/work\/([\w-]+)/);
        return m && WORKS[m[1]] ? m[1] : null;
    }

    /* ---------- 언어 (한국어 · 영어 · 일본어) ---------- */
    const LANGS = ['ko', 'en', 'ja'];
    let lang = 'ko';
    try {
        const saved = localStorage.getItem('portfolio-lang');
        if (LANGS.indexOf(saved) !== -1) lang = saved;
    } catch (err) { /* 저장 불가 환경이면 무시 */ }

    const detailTitle = document.getElementById('detailTitle');
    const detailInfo = document.getElementById('detailInfo');
    const detailImages = document.getElementById('detailImages');
    const detailStage = document.getElementById('detailStage');
    const brandPage = document.getElementById('brandPage');
    const profilePage = document.getElementById('profilePage');
    const casePage = document.getElementById('casePage');
    const channelPage = document.getElementById('channelPage');
    const brandInfo = brandPage;   // 브랜드 페이지 전체가 번역 대상
    const brandHero = document.getElementById('brandHero');
    const bulbBtn = document.getElementById('bulbToggle');
    let currentKey = null;

    /* ---------- 전구: 불 켜기 / 끄기 ---------- */
    function setLight(on, box) {
        box = box || detailImages.querySelector('.has-lights');
        if (box) box.classList.toggle('is-on', on);
        bulbBtn.classList.toggle('is-on', on);
        bulbBtn.setAttribute('aria-pressed', String(on));
        bulbBtn.querySelector('.sr-only').textContent = on ? '불 끄기' : '불 켜기';
    }
    bulbBtn.addEventListener('click', function () {
        setLight(!bulbBtn.classList.contains('is-on'));
    });

    function pick(v) {
        if (v == null) return '';
        if (typeof v === 'string') return v;
        return v[lang] || v.ko || '';
    }
    // '|' 자리에서만 줄이 바뀌도록 (일본어 단어가 중간에 끊기지 않게)
    function setText(el, text) {
        if (text.indexOf('|') === -1) { el.textContent = text; return; }
        el.textContent = '';
        text.split('|').forEach(function (part, i) {
            if (i) el.appendChild(document.createElement('wbr'));
            el.appendChild(document.createTextNode(part));
        });
    }
    // 영어: 마지막 단어 하나만 다음 줄로 떨어지지 않게 (마지막 두 단어를 붙여둠)
    function noOrphan(text) {
        return lang === 'en' ? text.replace(/ (\S+)$/, '\u00A0$1') : text;
    }
    /* ---------- 이력 페이지 내용 (한국어 · 영어 · 일본어) ---------- */
    const PROFILE = {
        name: 'Dayoung Kang',
        sub: { ko: '강다영', en: '강다영', ja: 'カン・ダヨン' },
        left: [
            { h: 'Contact', lines: [
                { html: '<a href="mailto:aimaimusi88@gmail.com">aimaimusi88@gmail.com</a>' },
                { html: '<a href="https://www.instagram.com/aimaimusi/" target="_blank" rel="noopener">Instagram @aimaimusi</a>' }
            ] },
            { h: 'Education', items: [
                { t: { ko: '영등포여자고등학교', en: 'Yeongdeungpo Girls\' High School', ja: '永登浦女子高等学校' },
                  m: '2018.03 – 2021.02' },
                { t: { ko: '서울과학기술대학교', en: 'Seoul National University of Science and Technology', ja: 'ソウル科学技術大学' },
                  m: '2021.03 – 2027.02',
                  d: { ko: '금속공예디자인 전공, 시각디자인 부전공', en: 'Major in Metal Art & Design, Minor in Visual Design', ja: '金属工芸デザイン専攻、視覚デザイン副専攻' } }
            ] },
            { h: 'Skills', rows: [
                ['Graphic', 'Illustrator, Photoshop, InDesign'],
                ['3D', 'Rhino, ZBrush'],
                ['Motion', 'Premiere Pro, After Effects'],
                ['Web', 'HTML, CSS, JavaScript']
            ] }
        ],
        right: [
            { h: 'Experiences', items: [
                { t: { ko: '나이키 나고야 사카에점, 일본', en: 'NIKE Nagoya Sakae, Japan', ja: 'NIKE 名古屋栄、日本' },
                  m: { ko: 'VMS 담당 · FPP(준사원) | 2025.04 – 2025.12', en: 'Visual Merchandising & Styling | 2025.04 – 2025.12', ja: 'VMS担当 · FPP(準社員) | 2025.04 – 2025.12' },
                  d: { ko: ['본사 시즌별 VMS 가이드라인에 따른 디스플레이, 마네킹 스타일링, 상품 진열 기획·실행', '신제품 출시와 캠페인 시기에 맞춘 매장 레이아웃 및 연출 전환'],
                       en: ['Planned and executed displays, mannequin styling, and product layouts under seasonal VMS guidelines', 'Changed store layouts and styling for product launches and campaigns'],
                       ja: ['本社のシーズン別VMSガイドラインに沿ったディスプレイ、マネキンスタイリング、商品陳列の企画・実行', '新商品発売やキャンペーンに合わせた売場レイアウトと演出の切り替え'] } },
                { t: { ko: '2024 DMZ OPEN 전시 〈통로〉', en: '2024 DMZ OPEN Exhibition 〈Passage〉', ja: '2024 DMZ OPEN 展〈通路〉' },
                  m: { ko: '전시 스탭 · (주)시월이앤씨 | 2024.09 – 2024.11', en: 'Exhibition Staff | 2024.09 – 2024.11', ja: '展示スタッフ | 2024.09 – 2024.11' },
                  d: { ko: ['경기도·경기관광공사 주최 현대미술 전시 현장 운영', '임진각 평화누리, 평화 곤돌라, 갤러리 그리브스 등 여러 전시 공간의 관람 동선 관리 및 관람객 안내'],
                       en: ['On-site operation of a contemporary art exhibition hosted by Gyeonggi Province and Gyeonggi Tourism Organization', 'Managed visitor flow and guided visitors across venues including Imjingak Pyeonghwa-Nuri, the Peace Gondola, and Gallery Greaves'],
                       ja: ['京畿道・京畿観光公社主催の現代美術展の現場運営', '臨津閣平和ヌリ、平和ゴンドラ、ギャラリー・グリーブスなど複数会場の観覧動線管理と来場者案内'] } }
            ] },
            { h: 'Selected Activities', years: [
                ['2026', { ko: 'Artist Book 『완벽한 애매함』', en: 'Artist Book 『완벽한 애매함』', ja: 'アーティストブック『완벽한 애매함』' }],
                ['', { ko: 'Studio 아이마이무시(aimaimusi)', en: 'Studio aimaimusi', ja: 'Studio aimaimusi' }],
                ['', { ko: '단체전 《공명 共鳴》, 《Material, beyond Metal》', en: 'Group exhibitions 《共鳴 Resonance》, 《Material, beyond Metal》', ja: 'グループ展《共鳴》、《Material, beyond Metal》' }],
                ['2025', { ko: '〈흑룡 마스코트 디자인 공모전〉 3위, 서울과학기술대학교', en: '3rd Prize, Black Dragon Mascot Design Competition, SeoulTech', ja: '〈黒龍マスコットデザインコンテスト〉3位、ソウル科学技術大学' }],
                ['2024', { ko: '녹색지대 Craft Object Showcase', en: '녹색지대 Craft Object Showcase', ja: '녹색지대 Craft Object Showcase' }],
                ['', { ko: '환영합니다 Pop-up Presentation', en: '환영합니다 Pop-up Presentation', ja: '환영합니다 Pop-up Presentation' }]
            ] }
        ]
    };
    function fillProfile() {
        function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
        function block(b) {
            let out = '<section class="pf-block"><h2>' + b.h + '</h2>';
            if (b.lines) b.lines.forEach(function (l) { out += '<p>' + l.html + '</p>'; });
            if (b.items) b.items.forEach(function (it) {
                out += '<div class="pf-item"><h3>' + esc(pick(it.t)) + '</h3><p class="pf-meta">' + esc(pick(it.m)) + '</p>';
                const d = pick(it.d);
                if (d) [].concat(d).forEach(function (line) { out += '<p class="pf-desc">' + esc(line) + '</p>'; });
                out += '</div>';
            });
            if (b.rows) {
                out += '<dl class="pf-rows">';
                b.rows.forEach(function (r) { out += '<dt>' + esc(pick(r[0])) + '</dt><dd>' + esc(pick(r[1])) + '</dd>'; });
                out += '</dl>';
            }
            if (b.years) {
                out += '<ol class="pf-years">';
                b.years.forEach(function (r) { out += '<li><span>' + r[0] + '</span><span>' + esc(pick(r[1])) + '</span></li>'; });
                out += '</ol>';
            }
            return out + '</section>';
        }
        document.getElementById('pfLeft').innerHTML =
            '<header class="pf-name"><h1>' + PROFILE.name + '</h1><p>' + pick(PROFILE.sub) + '</p></header>' +
            PROFILE.left.map(block).join('');
        document.getElementById('pfRight').innerHTML = PROFILE.right.map(block).join('');
        profilePage.setAttribute('lang', lang);
    }

    function fillTexts(key) {
        const d = WORKS[key];
        const meta = detailInfo.querySelector('.detail-meta');
        const items = d.items || [{ caption: d.year || '', materials: d.materials }];
        meta.innerHTML = '';
        // 작품이 4점 이상이면 두 줄(2열)로 정리
        meta.classList.toggle('is-grid', items.length >= 4);
        items.forEach(function (it) {
            const cap = pick(it.caption);
            const mat = pick(it.materials);
            const group = document.createElement('div');
            group.className = 'meta-item';
            if (cap) {
                const p = document.createElement('p');
                p.className = 'detail-caption';
                p.setAttribute('data-t', '');
                setText(p, cap);
                group.appendChild(p);
            }
            if (mat) {
                const p = document.createElement('p');
                p.className = 'detail-materials';
                p.setAttribute('data-t', '');
                setText(p, mat);
                group.appendChild(p);
            }
            meta.appendChild(group);
        });
        setText(detailInfo.querySelector('.detail-desc'), noOrphan(pick(d.desc)));
        detailInfo.setAttribute('lang', lang);
    }

    function showDetail(key) {
        const d = WORKS[key];
        currentKey = key;
        const isBrand = d.template === 'brand';
        const isProfile = d.template === 'profile';
        const isCase = d.template === 'case';
        const isChannel = d.template === 'channel';
        detailStage.hidden = isBrand || isProfile || isCase || isChannel;
        channelPage.hidden = !isChannel;
        brandPage.hidden = !isBrand;
        profilePage.hidden = !isProfile;
        casePage.hidden = !isCase;
        if (isProfile) {
            bulbBtn.hidden = true;
            fillProfile();
        } else if (isCase) {
            fillCase(key);
            bulbBtn.hidden = true;
        } else if (isChannel) {
            fillChannel(key);
            bulbBtn.hidden = true;
        } else if (isBrand) {
            fillBrand(key);
            bulbBtn.hidden = true;
        } else {
            detailTitle.textContent = d.name;
            fillTexts(key);
            renderImages(key, d);
        }

        if (!viewMain.hidden) mainScrollY = window.scrollY;
        viewMain.hidden = true;
        viewDetail.hidden = false;
        body.classList.add('is-detail');
        // 애니메이션 다시 재생
        viewDetail.style.animation = 'none';
        void viewDetail.offsetWidth;
        viewDetail.style.animation = '';
        jumpTo(0);
        updateNav();
        document.title = d.name + ' — Dayoung Kang';
        // 브랜드 페이지: 처음엔 로고가 모여 있다가 흩어짐
        if (isBrand && brandHero._aimai) brandHero._aimai.assemble(1600);
    }

    /* ---------- 브랜드 페이지 글 ---------- */
    const BRAND_NOTES = {
        aimai: { ko: '애매함', en: 'ambiguity', ja: 'あいまい' },
        musi:  { ko: '벌레',   en: 'bug',       ja: 'むし' }
    };
    // 브랜드 페이지의 섹션 설명
    const BRAND_COPY = {
        logo: {
            ko: '꼬물거리는 애벌레를 글자로 옮겼습니다. 글자마다 크기와 높이, 기울기를 조금씩 달리해 통통 튀는 움직임을 담았고, 같은 글자를 가지런히 세운 워드마크도 함께 만들었습니다. ‘i’의 점은 동그라미 두 개가 붙은 애벌레의 몸통으로, 명함과 스티커에 반복되는 그래픽 요소가 됩니다. 동그라미 다섯 개를 이어 붙인 심볼은 애벌레를 가장 단순하게 옮긴 모양입니다.',
            en: 'The logo turns a wriggling caterpillar into letters. Each letter differs slightly in size, height, and tilt to carry its bouncy movement, and a wordmark sets the same letters neatly in a row. The dot of the “i” is the caterpillar’s body, two circles joined together, which repeats as a graphic element on business cards and stickers. The symbol, five circles linked in a row, is the caterpillar in its simplest form.',
            ja: 'もぞもぞと|動く|芋虫を|文字に|写しました。|文字ごとに|大きさや|高さ、|傾きを|少しずつ|変えて|弾むような|動きを|込め、|同じ|文字を|まっすぐ|並べた|ワードマークも|用意しました。|「i」の|点は|丸が|ふたつ|つながった|芋虫の|胴体で、|名刺や|ステッカーに|繰り返し|使われる|グラフィック|要素に|なります。|丸を|五つ|つなげた|シンボルは、|芋虫を|もっとも|シンプルに|かたちにした|ものです。'
        },
        slogan: {
            ko: '보는 사람마다 다르게 읽어도 괜찮다는 마음을 담은 한마디입니다. 마음껏 오역해 주세요.',
            en: 'A single line saying it is fine for everyone to read things differently. Feel free to misread.',
            ja: '見る人に|よって|違う|読み方を|しても|いいという|思いを|込めた|ひと言です。|どうぞ|自由に|誤読してください。'
        }
    };
    function fillBrand(key) {
        const d = WORKS[key];
        setText(brandInfo.querySelector('.case-lead'), noOrphan(pick(d.lead)));
        setText(brandInfo.querySelector('.brand-desc'), noOrphan(pick(d.desc)));
        const meta = brandInfo.querySelector('.case-meta');
        meta.innerHTML = '';
        d.info.forEach(function (it) {
            const row = document.createElement('div');
            row.className = 'case-meta-row';
            const dt = document.createElement('dt'); setText(dt, pick(it.label));
            const dd = document.createElement('dd'); setText(dd, pick(it.value));
            row.appendChild(dt); row.appendChild(dd);
            meta.appendChild(row);
        });
        brandInfo.querySelectorAll('[data-note]').forEach(function (el) {
            el.textContent = pick(BRAND_NOTES[el.getAttribute('data-note')]);
        });
        brandInfo.querySelectorAll('[data-copy]').forEach(function (el) {
            setText(el, noOrphan(pick(BRAND_COPY[el.getAttribute('data-copy')])));
        });
        brandInfo.setAttribute('lang', lang);
    }

    /* ---------- 프로젝트 페이지 (스시도감) : 브랜드 페이지와 같은 틀 ---------- */
    const CASE_ICONS = {
        grid:   '<rect x="3.5" y="3.5" width="7" height="7"/><rect x="13.5" y="3.5" width="7" height="7"/><rect x="3.5" y="13.5" width="7" height="7"/><rect x="13.5" y="13.5" width="7" height="7"/>',
        speech: '<path d="M4 4.5h16v11H10l-4.5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>',
        search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.3 15.3 20.5 20.5"/>',
        star:   '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/>',
        level:  '<path d="M4.5 20v-5M12 20V10M19.5 20V4"/>',
        eye:    '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>'
    };
    function el(tag, cls, text) {
        const e = document.createElement(tag);
        if (cls) e.className = cls;
        if (text != null) setText(e, text);
        return e;
    }
    function caseSec(label, tint) {
        const sec = el('section', 'brand-sec' + (tint ? ' is-case-tint' : ''));
        const row = el('div', 'contents brand-row');
        row.appendChild(el('h2', 'brand-label', label));
        const body = el('div', 'case-body');
        row.appendChild(body);
        sec.appendChild(row);
        return { sec: sec, body: body };
    }
    function fillCase(key) {
        const d = WORKS[key];
        if (d.kind === 'film') { fillFilm(key); return; }
        casePage.innerHTML = '';

        // 1) 어두운 표지: 제목 / 설명 상자 (aimaimusi와 같은 자리)
        const cover = el('section', 'brand-cover');
        const intro = el('div', 'contents brand-intro');
        const h1 = el('h1', 'brand-title case-title');
        const part = el('span', 'part');
        part.appendChild(el('span', 'part-word', d.name));
        const note = el('span', 'part-note');
        note.appendChild(el('b', null, d.note.word));
        note.appendChild(el('span', null, d.note.text));
        part.appendChild(note);
        h1.appendChild(part);
        intro.appendChild(h1);

        const box = el('div', 'brand-text case-text-box');
        box.appendChild(el('p', 'case-lead', noOrphan(pick(d.lead))));
        box.appendChild(el('p', 'brand-desc', noOrphan(pick(d.desc))));
        const meta = el('dl', 'case-meta');
        d.info.forEach(function (it) {
            const row = el('div', 'case-meta-row');
            row.appendChild(el('dt', null, pick(it.label)));
            row.appendChild(el('dd', null, pick(it.value)));
            meta.appendChild(row);
        });
        box.appendChild(meta);
        const a = el('a', 'case-visit');
        a.href = d.link;
        a.target = '_blank';
        a.rel = 'noopener';
        a.innerHTML = '<span>Visit site</span><span class="case-visit-arrow" aria-hidden="true">↗</span>';
        box.appendChild(a);
        intro.appendChild(box);
        cover.appendChild(intro);
        casePage.appendChild(cover);

        // 2) 실제 사이트 화면 영상: 왼쪽 PC, 오른쪽 모바일 (높이를 맞춤)
        const hero = el('section', 'case-hero');
        const heroIn = el('div', 'contents case-devices');
        d.videos.forEach(function (vd) {
            const v = document.createElement('video');
            v.className = 'case-video is-' + vd.kind;
            v.src = vd.src;
            v.poster = vd.poster;
            v.style.aspectRatio = vd.ratio;
            v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true;
            v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
            v.setAttribute('aria-label', d.name + (vd.kind === 'pc' ? ' PC 화면' : ' 모바일 화면'));
            heroIn.appendChild(v);
            if (v.play) v.play().catch(function () { /* 자동재생이 막히면 첫 장면만 보임 */ });
        });
        hero.appendChild(heroIn);
        casePage.appendChild(hero);

        // 3) Why: 문제 한 줄 → 이유 셋(나눠서) → 이름 벽 → 그래서(목적)
        const why = caseSec('Why');
        why.body.appendChild(el('p', 'case-statement', noOrphan(pick(d.why.title))));
        const rs = el('ol', 'case-reasons');
        d.why.reasons.forEach(function (r, i) {
            const li = el('li');
            li.appendChild(el('span', 'cr-no', String(i + 1).padStart(2, '0')));
            li.appendChild(el('span', 'cr-text', pick(r)));
            rs.appendChild(li);
        });
        why.body.appendChild(rs);
        const wall = el('ul', 'case-names');
        wall.setAttribute('lang', 'ja');
        wall.setAttribute('aria-hidden', 'true');
        d.why.names.forEach(function (n) { wall.appendChild(el('li', null, n)); });
        why.body.appendChild(wall);
        const goal = el('p', 'case-goal');
        goal.innerHTML = '<span class="cg-arrow" aria-hidden="true">→</span>';
        goal.appendChild(el('span', null, noOrphan(pick(d.why.goal))));
        why.body.appendChild(goal);
        casePage.appendChild(why.sec);

        // 4) Features: 아이콘 + 한 줄
        const ft = caseSec('Features', true);
        const grid = el('ul', 'case-features');
        d.features.forEach(function (f) {
            const li = el('li', 'case-feature');
            li.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + CASE_ICONS[f.icon] + '</svg>';
            li.appendChild(el('p', 'cf-title', pick(f.title)));
            li.appendChild(el('p', 'cf-text', pick(f.text)));
            grid.appendChild(li);
        });
        ft.body.appendChild(grid);
        casePage.appendChild(ft.sec);

        // 5) Design: 01 목록 / 02 상세 정보
        const ds = caseSec('Design');
        d.design.parts.forEach(function (pt, i) {
            const part = el('div', 'case-part is-' + pt.layout);
            const head = el('p', 'case-part-title');
            head.appendChild(el('span', 'cp-no', String(i + 1).padStart(2, '0')));
            head.appendChild(el('span', null, pick(pt.title)));
            part.appendChild(head);
            const fig = el('figure', 'case-shot');
            const img = document.createElement('img');
            img.src = pt.img; img.alt = d.name + ' ' + pick(pt.title); img.loading = 'lazy';
            img.onload = updateScrollbar;
            img.onerror = function () { img.remove(); fig.classList.add('is-empty'); };
            fig.appendChild(img);
            part.appendChild(fig);
            const ul = el('ul', 'case-part-points');
            pt.points.forEach(function (p) {
                const li = el('li');
                if (p.label) {
                    li.appendChild(el('span', 'pp-label', pick(p.label)));
                    li.appendChild(el('span', 'pp-text', noOrphan(pick(p.text))));
                } else {
                    li.appendChild(el('span', 'pp-text', noOrphan(pick(p))));
                }
                ul.appendChild(li);
            });
            part.appendChild(ul);
            ds.body.appendChild(part);
        });
        casePage.appendChild(ds.sec);

        // 목업: aimaimusi처럼 이름표 없이 넓게, 두 장의 높이를 맞춤
        if (d.mockups) {
            const mk = el('section', 'brand-sec brand-gallery');
            const full = el('div', 'contents brand-full');
            const apps = el('div', 'brand-apps');
            const row = el('div', 'apps-row');
            d.mockups.forEach(function (m, i) {
                const fig = el('figure', 'app');
                fig.style.setProperty('--r', m.r);
                const mi = document.createElement('img');
                mi.src = m.src; mi.alt = d.name + ' 목업 ' + (i + 1); mi.loading = 'lazy';
                mi.onload = updateScrollbar;
                mi.onerror = function () { mi.remove(); };
                fig.appendChild(mi);
                row.appendChild(fig);
            });
            apps.appendChild(row);
            apps.appendChild(el('p', 'apps-note', d.mockupNote));
            full.appendChild(apps);
            mk.appendChild(full);
            casePage.appendChild(mk);
        }

        // 6) 마지막: 스시도감 로고타입 (사이트의 제목 디자인 그대로)
        const end = el('section', 'case-end');
        end.innerHTML = '<a class="zukan-logo" href="' + d.link + '" target="_blank" rel="noopener" aria-label="스시도감 사이트 열기">' +
            '<span class="zl-main" lang="ja">すし図鑑</span>' +
            '<span class="zl-sub"><span>스</span><span>시</span><span>도</span><span>감</span></span></a>';
        casePage.appendChild(end);

        casePage.setAttribute('lang', lang);
    }

    /* ---------- 영상 페이지 (What’s Your Dream?): 스시도감과 같은 틀 ----------
       표지 → 영상 → Why(질문) → Episodes(스토리보드 3편) → Process(4단계) */
    function filmImg(src, alt) {
        const img = document.createElement('img');
        img.src = src; img.alt = alt; img.loading = 'lazy';
        img.onload = updateScrollbar;
        img.onerror = function () { img.remove(); };
        return img;
    }
    function fillFilm(key) {
        const d = WORKS[key];
        casePage.innerHTML = '';

        // 1) 어두운 표지
        const cover = el('section', 'brand-cover');
        const intro = el('div', 'contents brand-intro');
        const h1 = el('h1', 'brand-title case-title');
        const part = el('span', 'part');
        part.appendChild(el('span', 'part-word', d.name));
        const note = el('span', 'part-note');
        note.appendChild(el('b', null, d.note.word));
        note.appendChild(el('span', null, pick(d.note.text)));
        part.appendChild(note);
        h1.appendChild(part);
        intro.appendChild(h1);
        const box = el('div', 'brand-text case-text-box');
        box.appendChild(el('p', 'case-lead', noOrphan(pick(d.lead))));
        box.appendChild(el('p', 'brand-desc', noOrphan(pick(d.desc))));
        const meta = el('dl', 'case-meta');
        d.info.forEach(function (it) {
            const row = el('div', 'case-meta-row');
            row.appendChild(el('dt', null, pick(it.label)));
            row.appendChild(el('dd', null, pick(it.value)));
            meta.appendChild(row);
        });
        box.appendChild(meta);
        intro.appendChild(box);
        cover.appendChild(intro);
        casePage.appendChild(cover);

        // 2) 영상 3편: 나란히 동시에 반복 재생 (소리는 꺼진 채 시작, 버튼으로 한 편만 켬)
        const hero = el('section', 'film-hero');
        const heroIn = el('div', 'contents film-trio');
        const vids = [];
        const SND_OFF = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="m16 9.5 5 5m0-5-5 5"/></svg>';
        const SND_ON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
        d.episodes.forEach(function (e) {
            const fig = el('figure', 'film-clip');
            const frame = el('div', 'film-frame');
            const v = document.createElement('video');
            v.src = e.src; v.poster = e.poster;
            v.muted = true; v.loop = true; v.playsInline = true; v.autoplay = true;
            v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.preload = 'auto';
            frame.appendChild(v);
            const btn = el('button', 'film-sound');
            btn.type = 'button';
            btn.innerHTML = SND_OFF;
            btn.setAttribute('aria-label', e.no + ' sound');
            btn.setAttribute('aria-pressed', 'false');
            btn.addEventListener('click', function () {
                const turnOn = v.muted;
                vids.forEach(function (o) {
                    o.v.muted = true;
                    o.btn.innerHTML = SND_OFF;
                    o.btn.setAttribute('aria-pressed', 'false');
                    o.fig.classList.remove('is-sound');
                });
                if (turnOn) {
                    v.muted = false;
                    btn.innerHTML = SND_ON;
                    btn.setAttribute('aria-pressed', 'true');
                    fig.classList.add('is-sound');
                    v.play().catch(function () {});
                }
            });
            frame.appendChild(btn);
            fig.appendChild(frame);
            const cap = el('figcaption', 'film-ep-head');
            const dot = el('span', 'film-dot'); dot.style.background = e.color;
            cap.appendChild(dot);
            cap.appendChild(el('span', 'film-ep-no', e.no));
            cap.appendChild(el('span', 'film-ep-theme', pick(e.theme)));
            cap.appendChild(el('span', 'film-ep-time', e.time));
            fig.appendChild(cap);
            heroIn.appendChild(fig);
            vids.push({ v: v, btn: btn, fig: fig });
        });
        hero.appendChild(heroIn);
        casePage.appendChild(hero);
        // 화면에 보일 때만 재생 → 다른 페이지로 나가면 멈추고 소리도 꺼짐
        const io = new IntersectionObserver(function (es) {
            es.forEach(function (en) {
                const v = en.target;
                if (en.isIntersecting) v.play().catch(function () {});
                else v.pause();
            });
        });
        vids.forEach(function (o) { io.observe(o.v); });

        // 3) Why: 질문 → 이유 셋 → 그래서
        const why = caseSec('Why', true);
        why.body.appendChild(el('p', 'case-statement', noOrphan(pick(d.why.title))));
        const rs = el('ol', 'case-reasons');
        d.why.reasons.forEach(function (r, i) {
            const li = el('li');
            li.appendChild(el('span', 'cr-no', String(i + 1).padStart(2, '0')));
            li.appendChild(el('span', 'cr-text', pick(r)));
            rs.appendChild(li);
        });
        why.body.appendChild(rs);
        const goal = el('p', 'case-goal');
        goal.innerHTML = '<span class="cg-arrow" aria-hidden="true">→</span>';
        goal.appendChild(el('span', null, noOrphan(pick(d.why.goal))));
        why.body.appendChild(goal);
        casePage.appendChild(why.sec);

        // 4) Episodes: 편마다 색 점 · 번호 · 길이 · 주제 + 수정 스토리보드
        const ep = caseSec('Episodes');
        d.episodes.forEach(function (e) {
            const p = el('div', 'film-ep');
            const head = el('p', 'film-ep-head');
            const dot = el('span', 'film-dot'); dot.style.background = e.color;
            head.appendChild(dot);
            head.appendChild(el('span', 'film-ep-no', e.no));
            head.appendChild(el('span', 'film-ep-theme', pick(e.theme)));
            head.appendChild(el('span', 'film-ep-time', e.time));
            p.appendChild(head);
            // 콘티: 컷을 번호와 함께 한 장으로 합친 이미지
            const fig = el('figure', 'film-shot');
            fig.appendChild(filmImg(e.sb, d.name + ' ' + e.no + ' storyboard'));
            p.appendChild(fig);
            ep.body.appendChild(p);
        });
        const rvp = el('div', 'case-part is-wide film-revise');
        const rvh = el('p', 'case-part-title');
        rvh.appendChild(el('span', null, pick({ ko: '스토리보드를 고치며', en: 'Revising the storyboard', ja: '絵コンテの|修正' })));
        rvp.appendChild(rvh);
        const rv = el('ul', 'case-part-points');
        d.revise.forEach(function (q) { rv.appendChild(el('li', null, noOrphan(pick(q)))); });
        rvp.appendChild(rv);
        ep.body.appendChild(rvp);
        casePage.appendChild(ep.sec);

        // 5) Process: 단계마다 번호 · 이름 · 툴 + 작업 화면 + 포인트
        const ps = caseSec('Process', true);
        d.steps.forEach(function (s, i) {
            const p = el('div', 'case-part is-wide film-step');
            const head = el('p', 'case-part-title');
            head.appendChild(el('span', 'cp-no', String(i + 1).padStart(2, '0')));
            head.appendChild(el('span', null, pick(s.title)));
            p.appendChild(head);
            p.appendChild(el('p', 'film-tools', s.tools));
            const row = el('div', 'film-shots' + (s.imgs.length > 1 ? ' is-pair' : ''));
            s.imgs.forEach(function (src, k) {
                const fig = el('figure', 'film-shot');
                fig.appendChild(filmImg(src, d.name + ' ' + pick(s.title) + ' ' + (k + 1)));
                row.appendChild(fig);
            });
            p.appendChild(row);
            const ul = el('ul', 'case-part-points');
            s.points.forEach(function (q) { ul.appendChild(el('li', null, noOrphan(pick(q)))); });
            p.appendChild(ul);
            ps.body.appendChild(p);
        });
        casePage.appendChild(ps.sec);

        // 6) 맨 끝: 3편을 이어 붙인 전체 영상을 크게 (보이면 소리 없이 재생, 컨트롤로 소리 켬)
        const full = el('section', 'film-full');
        const fullIn = el('div', 'contents');
        const fh = el('div', 'film-full-head');
        fh.appendChild(el('h2', null, pick({ ko: '전체 영상', en: 'Full film', ja: '本編' })));
        fh.appendChild(el('span', null, 'Ep 1 – Ep 3 · ' + d.full.time));
        fullIn.appendChild(fh);
        const fv = document.createElement('video');
        fv.src = d.full.src; fv.poster = d.full.poster;
        fv.controls = true; fv.muted = true; fv.loop = true; fv.playsInline = true; fv.preload = 'metadata';
        fv.setAttribute('muted', ''); fv.setAttribute('playsinline', '');
        // 전체 영상 소리를 켜면 위 3편의 소리는 끔
        fv.addEventListener('volumechange', function () {
            if (!fv.muted) vids.forEach(function (o) {
                o.v.muted = true; o.btn.innerHTML = SND_OFF;
                o.btn.setAttribute('aria-pressed', 'false'); o.fig.classList.remove('is-sound');
            });
        });
        vids.forEach(function (o) {
            o.btn.addEventListener('click', function () { if (!o.v.muted) fv.muted = true; });
        });
        fullIn.appendChild(fv);
        full.appendChild(fullIn);
        casePage.appendChild(full);
        io.observe(fv);

        casePage.setAttribute('lang', lang);
    }

    /* ---------- 유튜브 채널 페이지 (느러져) ---------- */
    // 원본 PNG를 따라 그린 선들 (픽셀 비교로 맞춤: 로고 98%, 글자 99% 일치)
    const NR_RED = '#B12630', NR_CREAM = '#EEE6D5', NR_NAVY = '#123467';
    // 심볼 A: 볼이 오른쪽으로 말린 모양 (0 0 800 800 기준, 굵기 69)
    const NR_A = {
        nose:  'M254.3,193.2 L198.2,361 Q311.8,432.9 452.9,368.7',
        mouth: 'M113,528.1 C178,583.3 253.6,598.2 311,598 C424.3,596.6 506.8,573.2 586.3,514.6',
        cheek: 'M544,430.1 C564,477.8 618.1,522.2 685.9,521.5'
    };
    // 심볼 B: 볼이 아래로 떨어지는 모양 (배너·프로필·엠블럼에 쓰인 것)
    const NR_B = {
        nose:  'M304.1,231.6 L249.2,398.2 Q364.3,469.9 503.8,405.5',
        mouth: 'M138.1,463.7 C180.8,521.3 259.5,570 391.2,567.5 C469.2,565.8 552.8,538.1 623.1,473',
        cheek: 'M623.9,391.6 C621.5,454.6 616.5,481 686.6,541.9'
    };
    // 워드마크 '느러져' (원본 1017,610 기준 좌표, 굵기 24.46)
    const NR_WORD = ["M 85.4 35.2 L 67.6 88.7 Q 104.8 111.6 149.2 90.9", "M 32.2 109.2 C 48.7 132.3 81.8 147.4 129.3 141.2 C 106.6 144.6 157.8 141.2 181.6 116.2", "M 187.5 86.2 C 182.6 118.7 203.5 130.1 207.5 134.5", "M 218.7 35.2 L 290.9 35.2 C 300.1 35.0 301.6 41.2 301.2 48.3 C 301.8 58.1 297.8 67.0 287.0 65.7 L 225.2 66.1 C 218.8 69.3 218.5 72.8 219.3 79.2 L 219.3 93.9 C 218.6 109.1 229.5 121.6 257.4 122.5 C 273.6 122.8 289.2 120.0 310.5 114.0", "M 320.2 84.3 L 331.1 84.3", "M 343.4 31.8 L 343.4 141.6", "M 374.6 35.2 L 455.6 35.2", "M 433.2 37.9 Q 410.3 89.2 374.1 123.3", "M 426.4 83.3 Q 447.3 100.4 455.0 125.8", "M 471.2 58.3 L 482.2 58.3", "M 471.2 84.7 L 494.2 84.8", "M 494.3 31.7 L 494.4 141.6"];
    const NR_WORD_W = 24.46;
    // 슬로건 '늘어지는 날엔 맛있는 식사' 외곽선 (원본 이미지 좌표)
    const NR_SLOGAN = 'M1268.12,847.50 L1268.00,857.25 L1268.50,857.88 L1276.38,858.38 L1296.25,858.38 L1297.00,857.62 L1297.12,854.62 L1296.25,853.50 L1274.62,853.25 L1273.62,852.25 L1273.88,848.25 L1273.25,847.25 L1268.88,847.00ZM1311.50,857.50 L1312.12,857.88 L1317.38,857.62 L1320.62,854.50 L1323.12,849.75 L1324.12,849.12 L1328.50,849.12 L1331.38,850.25 L1333.00,852.00 L1333.62,856.25 L1334.38,856.88 L1339.25,856.50 L1339.88,855.62 L1339.75,852.25 L1338.75,849.50 L1335.25,846.12 L1332.12,845.00 L1325.25,844.50 L1323.50,843.00 L1319.88,843.12 L1318.38,844.75 L1317.62,848.00 L1316.00,851.50ZM1372.50,849.12 L1370.50,845.38 L1368.62,844.00 L1365.38,843.00 L1364.12,841.62 L1359.88,842.25 L1357.88,845.00 L1354.38,843.75 L1353.25,842.62 L1350.12,843.00 L1348.25,844.62 L1347.12,847.75 L1346.50,855.25 L1347.75,856.75 L1351.38,856.12 L1351.88,855.50 L1352.25,849.62 L1353.50,848.62 L1355.62,848.88 L1356.88,849.88 L1357.25,854.75 L1358.75,855.75 L1361.25,855.38 L1362.50,854.50 L1362.88,848.38 L1363.50,847.75 L1365.50,848.25 L1366.75,849.50 L1367.50,853.25 L1368.50,854.62 L1371.25,854.38 L1372.75,853.50ZM1236.75,842.38 L1236.50,844.25 L1237.75,845.62 L1256.38,846.62 L1257.12,847.62 L1256.38,848.25 L1237.50,847.25 L1236.12,848.75 L1236.00,855.25 L1236.50,855.88 L1238.00,856.38 L1260.38,857.62 L1261.88,857.00 L1262.38,854.62 L1261.25,853.38 L1242.25,852.25 L1241.50,851.38 L1242.12,850.88 L1261.62,851.75 L1262.62,850.38 L1262.88,844.00 L1262.50,843.25 L1238.12,841.50ZM1376.12,843.12 L1377.38,852.00 L1378.50,853.50 L1403.12,849.88 L1404.12,848.38 L1403.75,845.38 L1402.38,844.75 L1383.50,847.50 L1382.50,846.12 L1381.88,842.38 L1381.12,841.50 L1377.88,841.62 L1376.75,842.12ZM1196.00,841.50 L1195.00,848.12 L1195.00,851.50 L1195.75,852.50 L1219.50,855.12 L1220.75,855.00 L1221.62,854.12 L1221.88,850.88 L1221.38,850.12 L1201.88,847.88 L1201.12,846.75 L1201.75,843.12 L1201.38,841.62 L1200.50,841.00 L1198.38,840.75ZM1196.50,835.00 L1196.62,837.50 L1198.50,838.38 L1221.00,840.88 L1222.50,840.75 L1223.38,838.88 L1223.50,836.62 L1221.88,835.50 L1199.88,833.00 L1197.38,833.12ZM1401.88,832.00 L1401.00,830.88 L1399.38,830.50 L1376.25,834.00 L1375.12,834.88 L1375.12,837.38 L1375.50,838.50 L1377.00,839.38 L1400.25,835.88 L1401.75,835.00ZM1446.88,838.88 L1444.88,830.50 L1443.88,829.50 L1418.88,835.12 L1417.88,836.12 L1418.38,839.12 L1419.25,840.00 L1439.00,835.50 L1440.12,836.12 L1441.12,840.12 L1442.12,841.00 L1445.00,840.62 L1446.38,839.88ZM1293.50,821.75 L1292.38,822.38 L1292.00,824.38 L1292.00,843.50 L1292.88,844.62 L1296.12,844.75 L1297.38,843.25 L1297.75,823.75 L1296.62,821.88ZM1269.75,823.38 L1268.00,826.25 L1267.00,832.25 L1267.25,837.50 L1269.00,842.00 L1270.75,843.62 L1274.00,844.62 L1279.00,844.00 L1281.62,842.12 L1282.75,840.00 L1283.62,836.38 L1284.75,836.00 L1285.25,836.50 L1285.25,844.00 L1286.12,844.62 L1289.62,844.50 L1290.38,843.12 L1290.50,822.38 L1286.88,821.50 L1285.38,822.50 L1285.25,829.38 L1284.62,830.12 L1283.62,829.50 L1282.25,824.62 L1279.50,822.12 L1274.38,821.50 L1271.62,822.12ZM1275.12,826.38 L1276.75,826.62 L1277.62,827.50 L1278.25,829.50 L1278.00,837.62 L1276.00,839.75 L1274.88,839.75 L1273.25,838.38 L1272.62,835.50 L1273.00,828.75 L1273.88,827.12ZM1326.50,821.75 L1324.75,821.12 L1310.12,822.38 L1309.75,825.38 L1310.50,840.50 L1311.12,841.75 L1315.88,841.88 L1326.00,839.75 L1327.50,838.50ZM1316.25,826.75 L1320.38,826.62 L1321.50,827.38 L1321.88,835.00 L1320.38,836.50 L1316.75,837.12 L1315.88,836.38 L1315.38,827.50ZM1238.25,820.75 L1237.00,833.75 L1237.00,838.75 L1237.50,839.62 L1246.50,839.88 L1255.50,838.88 L1257.38,840.88 L1260.25,841.12 L1261.62,840.25 L1262.12,833.62 L1265.12,832.38 L1265.50,828.50 L1262.62,826.50 L1262.75,821.88 L1262.25,821.12 L1258.38,820.62 L1257.38,821.38 L1256.75,832.38 L1255.88,833.88 L1248.75,835.00 L1243.25,835.12 L1242.38,834.38 L1243.00,821.25 L1242.25,820.50 L1240.25,820.25ZM1334.12,820.00 L1330.62,820.25 L1329.50,821.62 L1330.25,839.12 L1330.62,840.50 L1331.75,841.00 L1335.25,840.88 L1335.88,840.38 L1335.88,833.50 L1336.62,832.75 L1338.38,832.50 L1338.88,831.62 L1338.75,827.75 L1335.75,826.50 L1335.38,821.62ZM1353.50,819.25 L1347.38,820.38 L1344.75,822.25 L1343.12,825.12 L1342.62,829.75 L1343.25,834.88 L1345.00,838.25 L1348.38,840.75 L1353.25,841.12 L1356.12,840.62 L1359.38,838.88 L1361.75,835.50 L1362.12,829.50 L1360.50,823.62 L1358.25,821.00ZM1351.75,824.38 L1353.88,824.88 L1356.00,827.38 L1356.62,830.88 L1355.88,834.00 L1353.62,836.00 L1350.50,835.62 L1349.00,834.00 L1348.38,831.75 L1348.38,827.88 L1348.88,826.25 L1350.00,825.00ZM1364.50,818.00 L1363.50,818.38 L1363.00,819.25 L1364.25,833.38 L1365.12,838.88 L1367.12,839.75 L1369.25,839.38 L1370.50,838.38 L1368.50,818.50 L1367.75,817.88ZM1102.12,818.12 L1101.50,820.25 L1102.50,821.75 L1121.62,826.88 L1122.62,828.25 L1120.88,828.75 L1101.50,823.25 L1100.12,824.50 L1098.25,831.00 L1098.88,832.62 L1123.25,839.75 L1124.88,839.38 L1125.88,837.50 L1125.38,836.00 L1107.25,831.00 L1105.12,830.12 L1104.62,829.25 L1105.50,828.50 L1124.12,833.75 L1126.25,833.88 L1126.88,833.38 L1128.88,826.75 L1128.50,824.75 L1103.12,817.50ZM1372.50,818.38 L1374.00,830.00 L1375.00,831.75 L1392.00,828.62 L1398.75,826.75 L1400.62,825.12 L1400.00,821.62 L1399.38,821.00 L1397.88,821.00 L1388.50,824.00 L1379.88,825.50 L1379.25,824.88 L1378.38,818.62 L1377.62,817.12 L1373.88,817.00ZM1199.00,816.50 L1198.25,819.00 L1197.12,828.75 L1198.00,830.50 L1210.12,831.62 L1222.75,831.62 L1224.00,830.62 L1224.62,827.00 L1223.50,826.00 L1211.12,826.25 L1204.38,825.75 L1203.75,825.12 L1204.12,817.12 L1203.38,816.25 L1199.62,816.00ZM1192.50,814.75 L1190.50,815.00 L1189.62,816.88 L1184.62,849.62 L1185.50,850.88 L1189.38,851.25 L1190.25,850.12 L1195.50,816.12 L1194.50,815.12ZM1169.62,812.00 L1168.50,813.62 L1168.25,816.38 L1170.00,817.38 L1170.00,818.62 L1168.12,824.00 L1166.12,832.62 L1164.00,846.25 L1166.00,847.50 L1168.62,847.75 L1169.25,847.25 L1173.12,828.12 L1173.75,827.12 L1174.75,826.88 L1176.75,828.00 L1177.50,830.50 L1177.50,836.75 L1176.00,848.25 L1176.50,848.88 L1180.12,849.62 L1181.25,848.38 L1182.75,839.12 L1182.88,828.12 L1180.62,822.88 L1178.12,821.12 L1175.88,820.88 L1175.38,819.75 L1176.50,818.12 L1185.25,819.38 L1186.38,817.25 L1186.50,815.38 L1184.38,814.12ZM1103.12,813.50 L1103.12,814.75 L1104.25,815.62 L1128.62,822.38 L1130.12,821.62 L1130.75,820.12 L1130.75,818.12 L1129.12,817.12 L1107.50,811.12 L1104.50,810.75ZM1416.75,810.38 L1415.38,812.50 L1414.75,817.50 L1415.25,825.75 L1416.75,832.62 L1418.25,833.25 L1421.00,832.62 L1422.00,831.62 L1420.38,819.62 L1421.50,818.12 L1423.38,818.12 L1425.75,819.88 L1426.88,821.88 L1429.38,830.00 L1431.00,830.25 L1433.38,829.62 L1434.38,828.25 L1432.62,820.75 L1429.88,815.62 L1427.50,813.25 L1424.88,812.25 L1421.38,812.50 L1420.38,809.62ZM1142.38,807.62 L1140.62,808.50 L1138.50,810.62 L1136.12,814.88 L1135.12,817.88 L1132.75,829.50 L1132.50,834.50 L1133.25,838.50 L1134.88,841.12 L1137.38,842.88 L1139.75,843.62 L1144.62,843.12 L1148.50,839.38 L1150.62,834.88 L1152.00,830.00 L1152.62,829.50 L1153.75,829.75 L1154.75,830.88 L1151.75,845.50 L1153.50,846.50 L1156.50,846.88 L1157.75,844.38 L1163.75,816.25 L1164.25,811.62 L1160.50,810.25 L1159.00,810.88 L1156.25,823.12 L1155.75,824.00 L1154.75,824.12 L1153.38,823.25 L1153.88,814.38 L1152.62,810.88 L1150.25,808.62 L1147.38,807.50ZM1145.88,812.50 L1147.88,813.75 L1148.50,815.25 L1148.00,823.62 L1144.62,835.50 L1142.62,838.12 L1140.50,838.50 L1138.88,837.50 L1138.12,835.50 L1138.88,826.25 L1142.12,814.88 L1143.75,813.00ZM1435.75,804.88 L1432.88,806.00 L1432.50,807.50 L1437.12,827.12 L1438.12,828.12 L1439.12,828.25 L1442.38,827.38 L1442.88,825.12 L1438.38,806.50 L1437.62,805.12ZM1444.50,803.12 L1444.00,805.25 L1446.12,817.12 L1451.88,836.75 L1453.62,837.50 L1456.25,836.62 L1457.38,835.12 L1454.88,827.50 L1451.25,812.88 L1451.25,811.62 L1452.25,810.88 L1454.50,811.75 L1457.00,815.38 L1463.25,833.50 L1464.88,833.88 L1468.12,832.50 L1468.50,831.25 L1463.75,816.88 L1461.50,811.75 L1458.75,807.62 L1456.38,805.38 L1453.88,804.25 L1450.12,804.62 L1449.38,802.50 L1448.62,801.88ZM1107.50,798.50 L1105.00,806.75 L1105.88,808.50 L1131.25,815.38 L1132.00,814.75 L1132.88,812.25 L1132.38,810.75 L1113.25,805.25 L1112.12,804.38 L1113.38,800.12 L1113.12,799.12 L1112.00,798.12 L1109.38,797.50 L1108.38,797.62ZM1462.88,796.12 L1461.12,796.88 L1460.38,798.12 L1470.25,829.12 L1471.25,831.38 L1472.88,831.75 L1475.88,830.62 L1476.50,828.88 L1470.88,812.50 L1470.88,810.25 L1472.50,809.62 L1473.00,808.88 L1472.75,806.88 L1471.50,804.62 L1469.00,804.62 L1468.38,804.00 L1465.88,796.50 L1465.00,795.88Z';

    function nrSymbol(sym, color, w) {
        return '<g fill="none" stroke="' + color + '" stroke-width="' + (w || 69) + '" stroke-linecap="round" stroke-linejoin="round">' +
            '<path d="' + sym.nose + '"/><path d="' + sym.mouth + '"/><path d="' + sym.cheek + '"/></g>';
    }
    // 로고 + 슬로건 (원본 배치 그대로)
    function nrLockupSVG() {
        const word = NR_WORD.map(function (d) { return '<path d="' + d + '"/>'; }).join('');
        // 엠블럼: 움직이는 얼굴과 같은 기본 얼굴 (원 반지름 517단위 → 17px, 얼굴은 오른쪽 아래로 치우침)
        const es = 17 / 517;
        const emb = '<circle cx="1295.5" cy="577" r="17" fill="none" stroke="' + NR_NAVY + '" stroke-width="2.6"/>' +
            '<g transform="translate(1295.5 577) scale(' + es.toFixed(5) + ') translate(-356.4 -320.7)">' + nrSymbol(NR_A, NR_NAVY, 76) + '</g>';
        return '<svg class="nr-lockup-svg" viewBox="1010 540 540 335" role="img" aria-label="느러져 — 늘어지는 날엔 맛있는 식사">' + emb +
            '<g transform="translate(1017 610)" fill="none" stroke="' + NR_RED + '" stroke-width="' + NR_WORD_W + '" stroke-linecap="round" stroke-linejoin="round">' + word + '</g>' +
            '<path d="' + NR_SLOGAN + '" fill="' + NR_NAVY + '" fill-rule="evenodd"/></svg>';
    }
    function nrWordSVG(color) {
        return '<svg class="nr-word-svg" viewBox="0 0 526 174" role="img" aria-label="느러져">' +
            '<g fill="none" stroke="' + color + '" stroke-width="' + NR_WORD_W + '" stroke-linecap="round" stroke-linejoin="round">' +
            NR_WORD.map(function (d) { return '<path d="' + d + '"/>'; }).join('') + '</g></svg>';
    }

    /* ===== 움직이는 얼굴 ===== */
    // 정리된 러프 두 개를 그대로 따름
    // · 씹기: 입 왼쪽 끝은 고정 → 오른쪽이 왼쪽으로 줄어들며 곧게 펴지고, 볼은 입 끝을 가로지르는 짧은 세로 획이 됨.
    //         그때 원의 왼쪽 아래가 볼록. 다시 로고 모양으로 돌아옴.
    // · 먹기: 팝콘이 입 왼쪽에 오면 입이 짧은 직선 → 납작한 타원 → 둥근 '아'로 열리고, 원 아래가 늘어남.
    //         벌린 채 숨 쉬듯 기다리다가, 클릭하면 앙 다물고 빠르게 씹음.
    const NR_FACE = { R: 517, ringW: 62, lineW: 66, ox: 43.6, oy: 75.3 };
    function NeuroFace(box) {
        const R = NR_FACE.R, NS = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(NS, 'svg');
        svg.setAttribute('class', 'nr-face-live');
        svg.innerHTML =
            '<g fill="none" stroke="' + NR_CREAM + '" stroke-linecap="round" stroke-linejoin="round">' +
                '<path class="nf-ring" pathLength="1"/>' +
                '<path class="nf-mouth" pathLength="1"/>' +
                '<path class="nf-upper"/>' +
                '<path class="nf-cheek" pathLength="1"/>' +
                '<path class="nf-nose" pathLength="1"/>' +
            '</g>' +
            '<g class="nf-crumbs" fill="' + NR_CREAM + '"></g>' +
            '<g class="nf-cursor"></g>';
        box.appendChild(svg);
        const q = function (c) { return svg.querySelector(c); };
        const elRing = q('.nf-ring'), elMouth = q('.nf-mouth'), elUp = q('.nf-upper'),
              elCheek = q('.nf-cheek'), elNose = q('.nf-nose'), gCur = q('.nf-cursor'), gCrumbs = q('.nf-crumbs');
        const crumbs = [];
        let mouthPx = [0, 0];
        // 팝콘: 동그라미 네 개를 겹친 실루엣, 꽉 찬 색
        gCur.innerHTML = '<g fill="' + NR_CREAM + '"><circle cx="-2" cy="-34" r="36"/><circle cx="-36" cy="4" r="34"/>' +
                         '<circle cx="30" cy="10" r="38"/><circle cx="-6" cy="34" r="33"/></g>';

        function sub(p) { return [p[0] - 400 + NR_FACE.ox, p[1] - 396 + NR_FACE.oy]; }
        const nose = [[254.3, 193.2], [198.2, 361], [311.8, 432.9], [452.9, 368.7]].map(sub);
        const mouth = [[113, 528.1], [178, 583.3], [253.6, 598.2], [311, 598], [424.3, 596.6], [506.8, 573.2], [586.3, 514.6]].map(sub);
        const cheek = [[544, 430.1], [564, 477.8], [618.1, 522.2], [685.9, 521.5]].map(sub);
        const L = mouth[0], Rt = mouth[6], span = Rt[0] - L[0];
        const nTop = nose[0];
        // 씹을 때 볼: 입 끝을 위아래로 가로지르는 짧은 세로 획 (입 끝 기준)
        const tick = [[10, -70], [4, -30], [-2, 14], [10, 58]];

        function spring(v, k, d) { return { v: v, t: v, vel: 0, k: k, d: d }; }
        function step(s, dt) { const a = s.k * (s.t - s.v) - s.d * s.vel; s.vel += a * dt; s.v += s.vel * dt; }
        const S = {
            lx: spring(0, 120, 21), ly: spring(0, 120, 21),
            o: spring(0, 300, 30),          // '아' 벌린 정도
            flip: spring(0, 260, 28),       // 코 좌우 뒤집기 (오른쪽으로 먹을 때)
            sq: spring(1, 520, 30),         // 앙 물 때 짧게 탱
            curS: spring(1, 420, 24)
        };
        let time = 0, phase = 0, fastUntil = -10, speed = 1;
        let W = 0, H = 0, cx = 0, cy = 0, k = 1, mouse = null;
        let waiting = false, popReady = true, popBackAt = 0, oSide = -1;   // oSide: -1 왼쪽, 1 오른쪽

        function resize() {
            const r = box.getBoundingClientRect();
            W = r.width; H = r.height;
            svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
            cx = W / 2; cy = H / 2;
            k = Math.min(H * 0.3, W * 0.25) / (R + NR_FACE.ringW / 2);
            elRing.setAttribute('stroke-width', NR_FACE.ringW * k);
            [elMouth, elUp, elCheek, elNose].forEach(function (p) { p.setAttribute('stroke-width', NR_FACE.lineW * k); });
        }
        function pt(p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }
        function ringPath(pts) {
            const n = pts.length; let d = 'M' + pt(pts[0]);
            for (let i = 0; i < n; i++) {
                const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
                d += 'C' + pt([p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]) + ' ' +
                     pt([p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]) + ' ' + pt(p2);
            }
            return d + 'Z';
        }
        function rotAbout(p, c, r) {
            return [c[0] + (p[0] - c[0]) * Math.cos(r) - (p[1] - c[1]) * Math.sin(r), c[1] + (p[0] - c[0]) * Math.sin(r) + (p[1] - c[1]) * Math.cos(r)];
        }
        function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
        const smooth = function (t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
        // '아' 입이 열리는 자리 (입 왼쪽 끝에서 오른쪽으로 원 하나)
        const ORX = 138, ORY = 122;
        const OC = [L[0] + ORX * 0.95 + 62, L[1] + 58];   // 왼쪽으로 먹을 때: 코 아래
        const OC_R = [OC[0] + 150, OC[1]];                  // 오른쪽으로 먹을 때: 고개를 돌려 오른쪽 입가
        const LOOKX = 95, LOOKY = 64;                       // 마우스를 따라 얼굴선이 움직이는 폭 (잘 보이게 크게)
        function oCenter(sd) { return sd < 0 ? OC : OC_R; }

        function frame(dt) {
            time += dt;
            // 팝콘이 '아' 자리 가까이 오면 벌리고 기다림
            // 왼쪽·오른쪽 입가 중 팝콘이 가까운 쪽에서 기다림
            waiting = false;
            if (mouse && popReady) {
                [-1, 1].forEach(function (sd) {
                    if (waiting) return;
                    const z = waitPoint(sd);
                    const zx = (mouse[0] - z[0]) / (R * k * 0.34), zy = (mouse[1] - z[1]) / (R * k * 0.36);
                    if (zx * zx + zy * zy < 1) { waiting = true; oSide = sd; }
                });
            }
            if (!popReady && time > popBackAt) { popReady = true; S.curS.v = 0; S.curS.vel = 0; S.curS.t = 1; }
            S.o.t = waiting ? 1 : 0;
            // 바라보기 (정면을 유지한 채 시선만)
            let tx, ty;
            if (waiting) { tx = oSide * 0.9; ty = 0.3; }        // 먹으려고 그쪽으로 고개를 돌림
            else if (mouse) { tx = (mouse[0] - cx) / (W * 0.4); ty = (mouse[1] - cy) / (H * 0.5); }
            else { tx = 0.2 * Math.sin(time * 0.42); ty = 0.1 * Math.sin(time * 0.31 + 1.3); }
            S.lx.t = clamp(tx, -1, 1); S.ly.t = clamp(ty, -1, 1);
            for (const key in S) step(S[key], dt);

            // 씹기 박자: 평소 1.4초에 한 번, 먹은 뒤 2초 동안 0.6초에 한 번
            const fast = time < fastUntil ? 1 : Math.max(0, 1 - (time - fastUntil) / 1.0);
            speed += ((1 + 1.35 * fast) - speed) * Math.min(1, dt * 6);
            const open = clamp(S.o.v, 0, 1.1);
            phase += dt * (2 * Math.PI / 1.4) * speed * (1 - 0.9 * smooth(open));   // 벌리고 있을 땐 거의 멈춤
            // c: 0 = 로고 모양, 1 = 가장 오므린 모양. 오므린 상태에 조금 더 머무름
            const shut = 1 - smooth(open);
            function cAt(ph) { return Math.pow(smooth(0.5 - 0.5 * Math.cos(ph)), 1.35) * shut; }   // 가장 오므린 순간은 짧게
            const c = cAt(phase);              // 입
            const cN = cAt(phase - 0.55);      // 코는 조금 늦게 따라옴
            const cK = cAt(phase + 0.3);       // 볼은 조금 먼저
            const cR = cAt(phase - 0.3);       // 원(턱)은 입보다 살짝 늦게
            const sw = Math.sin(phase) * shut; // 좌우로 오가는 성분
            const bob = 7 * cR;                // 씹을 때 얼굴 전체가 살짝 내려앉음

            const lx = S.lx.v, ly = S.ly.v, sq = S.sq.v, sx = 1 + (1 - sq) * 0.7;
            // 고개 방향: 얼굴선은 그쪽으로 크게 옮겨 가며 살짝 좁아지고 기울어짐 (원은 동그랗게 유지)
            const turnS = 1 - 0.12 * Math.abs(lx), turnR = lx * 0.07;
            function P(p, depth) {
                let x = p[0], y = p[1];
                if (depth) {
                    x *= turnS;
                    const rx = x * Math.cos(turnR) - y * Math.sin(turnR), ry = x * Math.sin(turnR) + y * Math.cos(turnR);
                    x = rx + lx * LOOKX * depth; y = ry + ly * LOOKY * depth;
                }
                x *= sx; y = (y + bob * (0.4 + 0.6 * depth)) * sq;
                return [cx + x * k, cy + y * k];
            }

            // 원: 씹으면 왼쪽 아래가 볼록, '아' 하면 아래쪽이 늘어남
            const N = 48, ring = [];
            for (let i = 0; i < N; i++) {
                const th = i / N * Math.PI * 2, s = Math.sin(th), co = Math.cos(th);
                const below = Math.max(0, s);
                let r = R;
                const d1 = Math.atan2(Math.sin(th - 2.25), Math.cos(th - 2.25));
                r += cR * 28 * Math.exp(-d1 * d1 / 0.3);                 // 왼쪽 아래 볼
                r += cR * 10 * below * below;                            // 턱 쪽이 살짝 무거워짐
                r -= cR * 6 * Math.pow(Math.max(0, -s), 2);
                r += open * 64 * below * below;                          // 턱이 내려감
                r -= open * 10 * Math.pow(Math.max(0, -s), 2);            // 위는 살짝 줄어 부피 유지
                r += 6 * (lx * co + ly * s);
                ring.push(P([co * r + lx * 18, s * r + ly * 12], 0));
            }
            elRing.setAttribute('d', ringPath(ring));

            // 코: 모양은 그대로. 오므릴 때 아랫획이 살짝 짧아지고, '아' 하면 위로 올라감
            const nMid = [(nose[0][0] + nose[3][0]) / 2, (nose[1][1] + nose[3][1]) / 2];
            S.flip.t = waiting && oSide > 0 ? 1 : (S.o.v > 0.3 && oSide > 0 ? S.flip.t : 0);
            const flip = smooth(clamp(S.flip.v, 0, 1));
            const n = nose.map(function (p, i) {
                let q2 = rotAbout(p, nMid, -0.06 * cN + 0.03 * sw);
                if (i >= 2) q2 = [q2[0] - 30 * cN * (i - 1) / 2, q2[1]];          // 아랫획이 살짝 짧아짐
                // 오른쪽으로 먹을 땐 코를 좌우로 뒤집어 고개 방향이 바뀐 걸 보여줌
                if (flip > 0) q2 = [nMid[0] + (q2[0] - nMid[0]) * (1 - 2 * flip), q2[1]];
                return P([q2[0] + 6 * sw, q2[1] + 10 * cN - 44 * open], 1);
            });
            elNose.setAttribute('d', 'M' + pt(n[0]) + 'L' + pt(n[1]) + 'Q' + pt(n[2]) + ' ' + pt(n[3]));

            // 다문 입: 왼쪽 끝 고정, 오른쪽이 줄어들수록 곧게 펴짐
            const ms = 1 - 0.36 * c;                    // 가로 길이
            const bend = 1 - 0.62 * c;                   // 휘어짐 (가장 오므려도 살짝 곡선이 남음)
            // 모이는 중심도 움직임: 오므릴 땐 왼쪽 1/4쯤으로 모이며 입 전체가 살짝 내려가고 기울어짐
            const piv = [L[0] + span * (0.22 + 0.08 * sw), L[1] + 10];
            const closed = mouth.map(function (p) {
                const tau = (p[0] - L[0]) / span;
                const st = [L[0] + span * tau, L[1] + (Rt[1] - L[1]) * tau * 0.35];   // 곧게 편 선 (거의 수평)
                let q2 = mix(st, p, bend);
                q2 = [piv[0] + (q2[0] - piv[0]) * ms, q2[1]];
                q2 = rotAbout(q2, piv, 0.05 * sw + 0.03 * c);
                return [q2[0] + 10 * sw, q2[1] + 16 * c + 4 * Math.sin(phase * 2) * shut];
            });
            // '아': 짧은 직선 → 납작한 타원 → 둥근 입. 열린 채 숨 쉬듯 아주 조금 커졌다 작아짐
            const br = 1 + 0.03 * Math.sin(time * 2.2) * smooth(open);
            const KP = 0.5523, rx = ORX * br, ry = ORY * br * smooth(clamp((open - 0.15) / 0.85, 0, 1)) + 4;
            const E = oCenter(oSide);
            mouthPx = P(E, 0.72);
            const low = [[E[0] - rx, E[1]], [E[0] - rx, E[1] + KP * ry], [E[0] - KP * rx, E[1] + ry], [E[0], E[1] + ry],
                         [E[0] + KP * rx, E[1] + ry], [E[0] + rx, E[1] + KP * ry], [E[0] + rx, E[1]]];
            const up = low.map(function (p) { return [p[0], 2 * E[1] - p[1]]; });
            const w1 = smooth(open * 1.6);              // 먼저 짧게 모이고
            const lo = closed.map(function (p, i) { return P(mix(p, low[i], w1), 0.72); });
            const hi = closed.map(function (p, i) { return P(mix(p, up[i], w1), 0.72); });
            function curve(m) { return 'M' + pt(m[0]) + 'C' + pt(m[1]) + ' ' + pt(m[2]) + ' ' + pt(m[3]) + 'C' + pt(m[4]) + ' ' + pt(m[5]) + ' ' + pt(m[6]); }
            elMouth.setAttribute('d', curve(lo));
            elUp.setAttribute('d', curve(hi));
            elUp.style.opacity = open > 0.02 ? 1 : 0;

            // 볼: 로고의 갈래 ↔ 입 끝을 가로지르는 짧은 세로 획. '아' 할 땐 사라짐
            const end = closed[6];
            const vis = 1 - smooth(open * 2.2);
            const ch = cheek.map(function (p, i) {
                const logoP = [end[0] + (p[0] - Rt[0]), end[1] + (p[1] - Rt[1])];
                const tickP = [end[0] + tick[i][0], end[1] + tick[i][1]];
                const q2 = mix(logoP, tickP, cK);
                return P(mix(end, q2, vis), 0.74);
            });
            elCheek.setAttribute('d', 'M' + pt(ch[0]) + 'C' + pt(ch[1]) + ' ' + pt(ch[2]) + ' ' + pt(ch[3]));
            elCheek.style.opacity = vis > 0.04 ? 1 : 0;

            // 부스러기: 톡 튀었다가 떨어지며 사라짐
            for (let i = crumbs.length - 1; i >= 0; i--) {
                const cb = crumbs[i];
                cb.vy += 1100 * dt; cb.x += cb.vx * dt; cb.y += cb.vy * dt; cb.life -= dt;
                cb.el.setAttribute('cx', cb.x.toFixed(1)); cb.el.setAttribute('cy', cb.y.toFixed(1));
                cb.el.setAttribute('opacity', clamp(cb.life / 0.25, 0, 1).toFixed(2));
                if (cb.life <= 0) { cb.el.remove(); crumbs.splice(i, 1); }
            }

            // 커서 팝콘
            if (mouse && popReady) {
                gCur.style.display = '';
                gCur.setAttribute('transform', 'translate(' + mouse[0].toFixed(1) + ' ' + mouse[1].toFixed(1) + ') scale(' + (Math.max(0, S.curS.v) * popScale()).toFixed(3) + ')');
            } else gCur.style.display = 'none';
        }
        function popScale() { return Math.max(0.45, k * 1.75); }
        // 기다리는 자리: '아' 입 왼쪽 가장자리 근처
        function waitPoint(sd) {
            const o = oCenter(sd);
            const x = o[0] * 0.9 + sd * ORX * 0.75 + sd * 0.9 * LOOKX * 0.72, y = o[1] + 0.3 * LOOKY * 0.72;
            return [cx + x * k, cy + y * k];
        }

        function local(e) { const r = box.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
        box.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') mouse = local(e); });
        box.addEventListener('pointerleave', function () { mouse = null; });
        box.addEventListener('pointerdown', function (e) {
            if (e.pointerType !== 'mouse') return;     // 터치는 아래 '꾹 누르기'로 따로 처리
            mouse = local(e);
            S.curS.vel -= 3;
            if (waiting) eat();
        });
        // 앙: 다물고, 팝콘은 사라졌다가 잠시 뒤 다시 생김. 2초 동안 빨리 씹음
        function eat() {
            waiting = false;
            const base = mouse || mouthPx;
            const sizes = [1, 0.75, 0.55];
            for (let i = 0; i < 3; i++) {
                const el = document.createElementNS(NS, 'circle');
                el.setAttribute('r', (Math.max(4, 20 * popScale()) * sizes[i]).toFixed(1));
                gCrumbs.appendChild(el);
                const dir = (i - 1) * 0.9 + (Math.random() - 0.5) * 0.4;
                crumbs.push({ el: el, x: base[0] + dir * 14, y: base[1] + 6,
                    vx: dir * 110 + oSide * -30, vy: -200 - Math.random() * 90 + i * 40, life: 0.55 + i * 0.07 });
            }
            S.o.t = 0; S.o.vel -= 4;
            S.sq.vel -= 0.6;
            popReady = false; popBackAt = time + 0.8;
            fastUntil = time + 2;
        }

        // 모바일: 꾹 누르면 손가락 밑에 팝콘이 생겨 따라다니고, 입 근처에서 손을 떼면 먹음
        let holding = false, holdTimer = 0, touchStart = null;
        // 팝콘은 손가락에 가려지지 않게 손끝 조금 위에 띄움
        function tLocal(t) { const r = box.getBoundingClientRect(); return [t.clientX - r.left, t.clientY - r.top - 48]; }
        function endHold(feed) {
            clearTimeout(holdTimer);
            if (holding && feed && waiting) eat();
            holding = false; touchStart = null; mouse = null;
            box.classList.remove('is-holding');
        }
        box.addEventListener('touchstart', function (e) {
            if (e.touches.length !== 1) { endHold(false); return; }
            touchStart = tLocal(e.touches[0]);
            clearTimeout(holdTimer);
            holdTimer = setTimeout(function () {
                holding = true;
                mouse = touchStart;
                S.curS.v = 0; S.curS.vel = 0; S.curS.t = 1;   // 팝콘이 톡 생겨남
                box.classList.add('is-holding');
                if (navigator.vibrate) navigator.vibrate(10);
            }, 320);
        }, { passive: true });
        box.addEventListener('touchmove', function (e) {
            const p = tLocal(e.touches[0]);
            if (holding) { e.preventDefault(); mouse = p; return; }   // 들고 있는 동안은 화면이 스크롤되지 않게
            if (touchStart && Math.hypot(p[0] - touchStart[0], p[1] - touchStart[1]) > 10) { clearTimeout(holdTimer); touchStart = null; }
        }, { passive: false });
        box.addEventListener('touchend', function (e) { if (holding) e.preventDefault(); endHold(true); });
        box.addEventListener('touchcancel', function () { endHold(false); });
        box.addEventListener('contextmenu', function (e) { if (holding || touchStart) e.preventDefault(); });

        function drawIn() {
            [[elRing, 0, 900], [elNose, 650, 450], [elMouth, 980, 520], [elCheek, 1380, 300]].forEach(function (a) {
                a[0].style.strokeDasharray = '1 1';
                a[0].animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }],
                    { duration: a[2], delay: a[1], easing: 'cubic-bezier(0.6,0,0.3,1)', fill: 'both' });
                // 그려지기 전엔 둥근 끝이 점처럼 보이지 않게 숨김
                a[0].animate([{ visibility: 'hidden' }, { visibility: 'hidden' }], { duration: a[1] + 30 });
            });
        }
        let raf = 0, last = 0, visible = false, drawn = false;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        function loop(ts) {
            const dt = Math.min(0.033, (ts - (last || ts)) / 1000); last = ts;
            frame(dt);
            raf = visible ? requestAnimationFrame(loop) : 0;
        }
        const io = new IntersectionObserver(function (es) {
            visible = es[0].isIntersecting && !reduce;
            if (visible && !raf) { last = 0; raf = requestAnimationFrame(loop); }
            if (visible && !drawn) { drawn = true; drawIn(); }
        }, { threshold: 0.15 });
        resize();
        frame(0);
        io.observe(box);
        const ro = new ResizeObserver(function () { resize(); frame(0); });
        ro.observe(box);
        return { destroy: function () { io.disconnect(); ro.disconnect(); cancelAnimationFrame(raf); visible = false; } };
    }

    let nrLive = null;
    function fillChannel(key) {
        const d = WORKS[key];
        if (nrLive) { nrLive.destroy(); nrLive = null; }
        channelPage.innerHTML = '';

        // 1) 표지
        const cover = el('section', 'brand-cover');
        const intro = el('div', 'contents brand-intro');
        const h1 = el('h1', 'brand-title case-title');
        const part = el('span', 'part');
        part.appendChild(el('span', 'part-word', d.name));
        const note = el('span', 'part-note');
        note.appendChild(el('b', null, d.note.word));
        note.appendChild(el('span', null, pick(d.note.text)));
        part.appendChild(note);
        h1.appendChild(part);
        intro.appendChild(h1);
        const box = el('div', 'brand-text');
        box.appendChild(el('p', 'case-lead', noOrphan(pick(d.lead))));
        box.appendChild(el('p', 'brand-desc', noOrphan(pick(d.desc))));
        const meta = el('dl', 'case-meta');
        d.info.forEach(function (it) {
            const row = el('div', 'case-meta-row');
            row.appendChild(el('dt', null, pick(it.label)));
            row.appendChild(el('dd', null, pick(it.value)));
            meta.appendChild(row);
        });
        box.appendChild(meta);
        intro.appendChild(box);
        cover.appendChild(intro);
        channelPage.appendChild(cover);

        // 2) 움직이는 얼굴 (여백 끝에서 끝까지)
        const heroSec = el('section', 'nr-hero-sec');
        const heroIn = el('div', 'contents');
        const stage = el('div', 'nr-stage');
        stage.setAttribute('role', 'img');
        stage.setAttribute('aria-label', '느러져 로고: 팝콘을 먹는 얼굴');
        const touchOnly = window.matchMedia('(hover: none)').matches;
        stage.appendChild(el('p', 'nr-hint', pick(touchOnly && d.hintTouch ? d.hintTouch : d.hint)));
        heroIn.appendChild(stage);
        heroSec.appendChild(heroIn);
        channelPage.appendChild(heroSec);

        // 3) Logo: 큰 엠블럼에 부위 표시 + 설명
        const lg = el('section', 'brand-sec');
        const lgIn = el('div', 'contents');
        const lgRow = el('div', 'brand-row');
        lgRow.appendChild(el('h2', 'brand-label', 'Logo'));
        lgRow.appendChild(el('p', 'brand-lead', noOrphan(pick(d.logo))));
        lgIn.appendChild(lgRow);
        const anatRow = el('div', 'brand-row nr-anatomy-row');
        anatRow.appendChild(el('span', 'brand-label'));
        const anat = el('div', 'nr-anatomy');
        anatRow.appendChild(anat);
        // 엠블럼 (원 + 심볼 A), 표시선과 번호
        anat.insertAdjacentHTML('beforeend',
            '<figure class="nr-emblem"><svg viewBox="0 0 1000 1000" aria-hidden="true">' +
            '<circle cx="500" cy="500" r="360" fill="none" stroke="' + NR_RED + '" stroke-width="43"/>' +
            '<g transform="translate(500 500) scale(0.696) translate(-356.4 -320.7)">' + nrSymbol(NR_A, NR_RED, 69) + '</g>' +
            '<g class="nr-callouts" fill="none" stroke="#1a1a1a" stroke-width="2.6">' +
                '<path d="M409,470 L230,200 L90,200"/><circle cx="409" cy="470" r="9" fill="#1a1a1a"/>' +
                '<path d="M468,693 L260,860 L90,860"/><circle cx="468" cy="693" r="9" fill="#1a1a1a"/>' +
                '<path d="M682,640 L800,820 L930,820"/><circle cx="682" cy="640" r="9" fill="#1a1a1a"/>' +
            '</g>' +
            '<g class="nr-callout-no" font-size="40" fill="#1a1a1a">' +
                '<text x="90" y="184">01</text><text x="90" y="844">02</text><text x="884" y="804">03</text>' +
            '</g></svg></figure>');
        const parts = el('ol', 'nr-parts');
        d.parts.forEach(function (p, i) {
            const li = el('li');
            li.appendChild(el('span', 'np-no', String(i + 1).padStart(2, '0')));
            const body = el('div', 'np-body');
            const t = el('p', 'np-title');
            t.appendChild(el('b', null, p.jamo));
            t.appendChild(el('span', null, pick(p.title)));
            body.appendChild(t);
            body.appendChild(el('p', 'np-text', noOrphan(pick(p.text))));
            li.appendChild(body);
            parts.appendChild(li);
        });
        const side = el('div', 'nr-anatomy-side');
        side.appendChild(parts);
        anat.appendChild(side);
        lgIn.appendChild(anatRow);
        const wm = el('figure', 'brand-full nr-word-row');
        wm.innerHTML = nrWordSVG(NR_RED);
        wm.appendChild(el('figcaption', 'np-cap', 'Wordmark'));
        lgIn.appendChild(wm);
        lg.appendChild(lgIn);
        channelPage.appendChild(lg);

        // 4) 로고+슬로건(베이지) → 배너(빨강), 띠 두 개를 붙여서
        const ap = el('section', 'brand-sec nr-apply');
        const apIn = el('div', 'contents');
        const bands = el('div', 'brand-full nr-bands');
        bands.insertAdjacentHTML('beforeend',
            '<figure class="nr-band nr-band-cream">' + nrLockupSVG() + '</figure>' +
            '<figure class="nr-band nr-band-red"><img src="images/nr-banner-band.jpg" alt="느러져 유튜브 채널 배너" loading="lazy"></figure>');
        const cap = el('div', 'slogan-cap');
        cap.appendChild(el('span', 'slogan-label', ''));
        cap.appendChild(el('span', 'slogan-text', noOrphan(pick(d.banner))));
        bands.appendChild(cap);
        apIn.appendChild(bands);
        ap.appendChild(apIn);
        channelPage.appendChild(ap);

        const cl = el('section', 'brand-sec is-tint nr-tint');
        const clRow = el('div', 'contents brand-row');
        clRow.appendChild(el('h2', 'brand-label', 'Color'));
        const ul = el('ul', 'brand-colors nr-colors');
        d.colors.forEach(function (c) {
            const li = el('li');
            const chip = el('span', 'nr-chip');
            chip.style.background = c;
            li.appendChild(chip);
            li.appendChild(el('span', 'hex', c.toUpperCase()));
            ul.appendChild(li);
        });
        clRow.appendChild(ul);
        cl.appendChild(clRow);
        channelPage.appendChild(cl);

        // 5) Videos: 썸네일 8장
        const vd = el('section', 'brand-sec');
        const vdIn = el('div', 'contents');
        const vdRow = el('div', 'brand-row');
        vdRow.appendChild(el('h2', 'brand-label', 'Videos'));
        vdRow.appendChild(el('p', 'brand-lead', noOrphan(pick(d.videos.copy))));
        vdIn.appendChild(vdRow);
        const vdGrid = el('div', 'brand-row nr-thumb-row');
        vdGrid.appendChild(el('span', 'brand-label'));
        const grid = el('div', 'nr-thumbs');
        d.videos.thumbs.forEach(function (src, i) {
            const f = el('figure', 'nr-thumb');
            const im = document.createElement('img');
            im.src = src; im.alt = '느러져 썸네일 ' + (i + 1); im.loading = 'lazy';
            im.onerror = function () { im.remove(); f.classList.add('is-empty'); f.setAttribute('data-file', src.split('/').pop()); };
            f.appendChild(im);
            grid.appendChild(f);
        });
        vdGrid.appendChild(grid);
        vdIn.appendChild(vdGrid);
        vd.appendChild(vdIn);
        channelPage.appendChild(vd);

        // 6) 목업: 스시도감과 같은 배치 (넓게, 두 장 높이 맞춤)
        const mk = el('section', 'brand-sec brand-gallery');
        const full = el('div', 'contents brand-full');
        const appsBox = el('div', 'brand-apps');
        const apps = el('div', 'apps-row');
        d.mockups.forEach(function (m, i) {
            const fig = el('figure', 'app');
            fig.style.setProperty('--r', m.r);
            fig.innerHTML = '<img src="' + m.src + '" alt="느러져 목업 ' + (i + 1) + '" loading="lazy">';
            apps.appendChild(fig);
        });
        appsBox.appendChild(apps);
        appsBox.appendChild(el('p', 'apps-note', d.mockupNote));
        full.appendChild(appsBox);
        mk.appendChild(full);
        channelPage.appendChild(mk);

        channelPage.setAttribute('lang', lang);
        nrLive = NeuroFace(stage);
    }

    /* ---------- 작품 페이지 사진 ---------- */
    function renderImages(key, d) {
        detailImages.innerHTML = '';
        function placeholder() {
            const ph = document.createElement('div');
            ph.className = 'img-placeholder';
            ph.style.aspectRatio = (d.ratio && d.ratio !== 'auto') ? d.ratio : (d.lights ? '4 / 3' : '3 / 4');
            return ph;
        }
        function photoBox() {
            const box = document.createElement('div');
            box.className = 'detail-photo';
            if (d.ratio === 'auto') box.classList.add('is-natural');
            else if (d.ratio) box.style.aspectRatio = d.ratio;
            return box;
        }
        function photo(src, cls) {
            const img = document.createElement('img');
            img.src = src;
            img.alt = d.name;
            if (cls) img.className = cls;
            if (d.focus) img.style.objectPosition = d.focus;
            img.onload = updateScrollbar;
            return img;
        }

        if (d.lights) {
            // 꺼진 사진 위에 켜진 사진을 겹쳐두고, 전구 버튼으로 켜진 사진을 보였다 숨김
            const box = photoBox();
            box.classList.add('has-lights');
            const off = photo(d.lights.off, 'photo-off');
            const on = photo(d.lights.on, 'photo-on');
            let failed = 0;
            [off, on].forEach(function (img) {
                img.onerror = function () {
                    img.remove();
                    if (++failed === 2) box.replaceWith(placeholder());
                    updateScrollbar();
                };
            });
            box.appendChild(off);
            box.appendChild(on);
            detailImages.appendChild(box);
            setLight(true, box);
            bulbBtn.hidden = false;
        } else {
            bulbBtn.hidden = true;
            const list = (d.images || []).slice();
            if (!list.length) {
                const mainImg = document.querySelector('.work-item[data-key="' + key + '"] img');
                if (mainImg) list.push(mainImg.getAttribute('src'));
            }
            list.forEach(function (src) {
                const box = photoBox();
                const img = photo(src);
                img.onerror = function () { img.remove(); box.style.aspectRatio = box.style.aspectRatio || '3 / 4'; updateScrollbar(); };
                box.appendChild(img);
                detailImages.appendChild(box);
            });
            if (!list.length) detailImages.appendChild(placeholder());
        }
    }

    function showMain() {
        if (!viewMain.hidden) return;
        setPanel(langFloat, false);
        viewDetail.hidden = true;
        viewMain.hidden = false;
        body.classList.remove('is-detail');
        currentKey = null;
        document.title = BASE_TITLE;
        jumpTo(mainScrollY);
        updateNav();
        if (pendingScroll) {
            const target = pendingScroll;
            pendingScroll = null;
            requestAnimationFrame(function () { scrollToTarget(target); });
        }
    }

    function render() {
        const key = routeKey();
        if (key) showDetail(key);
        else showMain();
    }

    // 작품 클릭: 주소만 바뀌고(새 창 X) 기록이 남아 뒤로가기로 돌아올 수 있음
    document.addEventListener('click', function (e) {
        const prof = e.target.closest ? e.target.closest('a[data-profile]') : null;
        if (prof) {
            setMenu(false);
            if (location.hash === '#/about') { e.preventDefault(); return; }
            if (!viewMain.hidden) mainScrollY = window.scrollY;
            openedFromMain = true;
            return;
        }
        const item = e.target.closest ? e.target.closest('.work-item[data-key]') : null;
        if (!item || viewMain.hidden) return;
        openedFromMain = true;
        mainScrollY = window.scrollY;
    });

    function goBack() {
        if (openedFromMain) {
            history.back();
        } else {
            // 상세 주소로 바로 들어온 경우: 메인으로 교체
            history.replaceState(null, '', location.pathname + location.search);
            mainScrollY = 0;
            render();
        }
        openedFromMain = false;
    }

    detailBack.addEventListener('click', goBack);
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !viewDetail.hidden) goBack();
    });
    window.addEventListener('hashchange', function () {
        if (!routeKey()) openedFromMain = false;
        render();
    });


    /* =========================================================
       내비게이션 / 메뉴 이동
       ========================================================= */
    const navbar = document.getElementById('navbar');
    const navFloat = document.getElementById('navFloat');
    const navToggle = document.getElementById('navToggle');
    const panelLinks = navFloat.querySelectorAll('.nav-panel a[data-nav]');
    const sections = ['work', 'about', 'contact'].map(function (id) { return document.getElementById(id); });
    const FLOAT_AFTER = 120;   // 이만큼(px) 내려가면 동그란 메뉴 버튼으로 바뀜

    function scrollToTarget(id) {
        if (id === 'top') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    const langFloat = document.getElementById('langFloat');
    const langToggle = document.getElementById('langToggle');
    const langLinks = langFloat.querySelectorAll('a[data-lang]');
    const LABELS = {
        nav: ['메뉴 열기', '메뉴 닫기'],
        lang: ['언어 선택', '언어 선택 닫기']
    };

    // 동그란 버튼 + 창 열고 닫기 (메뉴 / 번역 공통)
    function setPanel(float, open) {
        const toggle = float.querySelector('.nav-toggle');
        float.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.querySelector('.sr-only').textContent = (float === langFloat ? LABELS.lang : LABELS.nav)[open ? 1 : 0];
        float.querySelectorAll('.nav-panel a').forEach(function (a) { a.tabIndex = open ? 0 : -1; });
    }
    function setMenu(open) { setPanel(navFloat, open); }
    setPanel(navFloat, false);
    setPanel(langFloat, false);

    navToggle.addEventListener('click', function () {
        setPanel(navFloat, !navFloat.classList.contains('is-open'));
    });
    langToggle.addEventListener('click', function () {
        setPanel(langFloat, !langFloat.classList.contains('is-open'));
    });
    // 창 바깥을 누르거나 Esc → 닫기
    document.addEventListener('click', function (e) {
        [navFloat, langFloat].forEach(function (fl) {
            if (fl.classList.contains('is-open') && !fl.contains(e.target)) setPanel(fl, false);
        });
    });
    document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        [navFloat, langFloat].forEach(function (fl) {
            if (fl.classList.contains('is-open')) {
                setPanel(fl, false);
                fl.querySelector('.nav-toggle').focus();
                e.stopImmediatePropagation();
            }
        });
    }, true);

    /* ---------- 번역: 언어를 고르면 글이 흐려졌다가 바뀌어 나타남 ---------- */
    function markLang() {
        langLinks.forEach(function (a) {
            a.classList.toggle('is-active', a.getAttribute('data-lang') === lang);
        });
    }
    markLang();
    langLinks.forEach(function (a) {
        a.addEventListener('click', function (e) {
            e.preventDefault();
            const next = a.getAttribute('data-lang');
            setPanel(langFloat, false);
            if (next === lang) return;
            lang = next;
            try { localStorage.setItem('portfolio-lang', lang); } catch (err) { /* 무시 */ }
            markLang();
            if (!currentKey) return;
            const tpl = WORKS[currentKey].template;
            const isProfile = tpl === 'profile';
            const isBrand = tpl === 'brand';
            const isCase = tpl === 'case';
            const isChannel = tpl === 'channel';
            const rootEl = isProfile ? profilePage : isChannel ? channelPage : (isCase ? casePage : (isBrand ? brandInfo : detailInfo));
            const refill = function () {
                if (isProfile) fillProfile();
                else if (isChannel) fillChannel(currentKey);
                else if (isCase) fillCase(currentKey);
                else if (isBrand) fillBrand(currentKey);
                else fillTexts(currentKey);
            };
            if (reduceMotion) { refill(); return; }
            rootEl.classList.add('is-switching');
            clearTimeout(rootEl._t);
            rootEl._t = setTimeout(function () {
                refill();
                void rootEl.offsetWidth;
                rootEl.classList.remove('is-switching');
            }, 240);
        });
    });

    // 메뉴 클릭: 주소(#)를 바꾸지 않고 부드럽게 이동 (상세 화면이면 먼저 메인으로)
    document.addEventListener('click', function (e) {
        const a = e.target.closest ? e.target.closest('a[data-scroll]') : null;
        if (!a) return;
        e.preventDefault();
        setMenu(false);
        const id = a.getAttribute('data-scroll');
        if (!viewDetail.hidden) {
            pendingScroll = id;
            goBack();
        } else {
            scrollToTarget(id);
        }
    });

    function updateNav() {
        const inDetail = !viewDetail.hidden;
        const floating = !inDetail && window.scrollY > FLOAT_AFTER;
        navbar.classList.toggle('is-hidden', floating || inDetail);
        navFloat.classList.toggle('is-shown', floating);
        // 번역 버튼: 상세 화면 전체 (이력 페이지 포함)
        langFloat.classList.toggle('is-shown', inDetail);
        if (!floating && navFloat.classList.contains('is-open')) setMenu(false);

        // 지금 보고 있는 구역 표시 (메뉴 창의 검정 점)
        let current = 'top';
        if (!inDetail) {
            const line = window.innerHeight * 0.4;
            sections.forEach(function (sec) {
                if (sec && sec.getBoundingClientRect().top <= line) current = sec.id;
            });
        } else {
            current = (currentKey && WORKS[currentKey].template === 'profile') ? 'profile' : 'work';
        }
        panelLinks.forEach(function (a) {
            a.classList.toggle('is-active', a.getAttribute('data-nav') === current);
        });
        updateScrollbar();
    }
    window.addEventListener('scroll', updateNav, { passive: true });
    window.addEventListener('resize', updateNav);


    /* =========================================================
       오른쪽 스크롤 막대 (끌어서 이동 가능)
       ========================================================= */
    const scrollbar = document.getElementById('scrollbar');
    const thumb = document.getElementById('scrollThumb');
    let thumbH = 0, trackH = 0, maxScroll = 0;

    function updateScrollbar() {
        const docH = root.scrollHeight;
        const vh = window.innerHeight;
        maxScroll = Math.max(0, docH - vh);
        trackH = scrollbar.clientHeight;
        scrollbar.classList.toggle('is-hidden', maxScroll < 4);
        if (maxScroll < 4) return;
        thumbH = Math.max(36, trackH * vh / docH);
        const top = (window.scrollY / maxScroll) * (trackH - thumbH);
        thumb.style.height = thumbH.toFixed(1) + 'px';
        thumb.style.transform = 'translateY(' + top.toFixed(1) + 'px)';
    }
    function scrollInstant(y) {
        const prev = root.style.scrollBehavior;
        root.style.scrollBehavior = 'auto';
        window.scrollTo(0, clamp(y, 0, maxScroll));
        root.style.scrollBehavior = prev;
    }
    // 막대 끌기
    thumb.addEventListener('pointerdown', function (e) {
        e.preventDefault();
        e.stopPropagation();
        const startY = e.clientY;
        const startScroll = window.scrollY;
        const ratio = maxScroll / Math.max(1, trackH - thumbH);
        scrollbar.classList.add('is-dragging');
        thumb.setPointerCapture(e.pointerId);
        function move(ev) { scrollInstant(startScroll + (ev.clientY - startY) * ratio); }
        function up() {
            scrollbar.classList.remove('is-dragging');
            thumb.removeEventListener('pointermove', move);
            thumb.removeEventListener('pointerup', up);
            thumb.removeEventListener('pointercancel', up);
        }
        thumb.addEventListener('pointermove', move);
        thumb.addEventListener('pointerup', up);
        thumb.addEventListener('pointercancel', up);
    });
    // 막대 빈 곳 클릭 → 그 위치로 이동
    scrollbar.addEventListener('pointerdown', function (e) {
        if (e.target === thumb) return;
        const rect = scrollbar.getBoundingClientRect();
        const p = clamp((e.clientY - rect.top - thumbH / 2) / Math.max(1, trackH - thumbH), 0, 1);
        window.scrollTo({ top: p * maxScroll, behavior: 'smooth' });
    });
    // 이미지가 늦게 로드되어 길이가 바뀌어도 맞춤
    if ('ResizeObserver' in window) new ResizeObserver(updateScrollbar).observe(document.body);
    window.addEventListener('load', updateScrollbar);


    /* =========================================================
       메일 봉투
       ========================================================= */
    const envelope = document.getElementById('envelope');
    const envToggle = document.getElementById('envToggle');
    const copyBtn = document.getElementById('copyMail');
    const letterLinks = envelope.querySelectorAll('.letter-mail, .letter-copy');

    function setEnvelope(open) {
        envelope.classList.toggle('is-open', open);
        envToggle.setAttribute('aria-expanded', String(open));
        envToggle.querySelector('.sr-only').textContent = open ? '봉투 닫기' : '메일 주소 보기';
        letterLinks.forEach(function (el) { el.tabIndex = open ? 0 : -1; });
    }
    envToggle.addEventListener('click', function () {
        setEnvelope(!envelope.classList.contains('is-open'));
    });

    copyBtn.addEventListener('click', function () {
        const mail = copyBtn.getAttribute('data-mail');
        function done() {
            copyBtn.textContent = 'copied';
            clearTimeout(copyBtn._t);
            copyBtn._t = setTimeout(function () { copyBtn.textContent = 'copy'; }, 1600);
        }
        function fallback() {
            const ta = document.createElement('textarea');
            ta.value = mail;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand('copy'); } catch (err) { /* 무시 */ }
            ta.remove();
            done();
        }
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(mail).then(done, fallback);
        } else {
            fallback();
        }
    });


    /* =========================================================
       완벽한 애매함 썸네일: 흐린 화면에서 동그라미 안만 선명하게
       - 평소: 작은 동그라미가 화면 위를 천천히 떠다니며 '여기를 볼 수 있다'고 예고
       - 마우스를 올리면: 동그라미가 커지며 커서를 따라옴, 떼면 다시 떠다님
       - 화면에 보일 때만 움직임 (안 보이면 멈춤)
       ========================================================= */
    document.querySelectorAll('[data-lens]').forEach(function (box) {
        const win = box.querySelector('.pa-win');
        const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        let x = 0, y = 0, r = 0, tx = 0, ty = 0, tr = 0;
        let hover = false, visible = false, raf = 0, t0 = performance.now();
        function size() { return Math.max(70, box.clientWidth * 0.17); }
        function apply() {
            win.style.setProperty('--x', x + 'px');
            win.style.setProperty('--y', y + 'px');
            win.style.setProperty('--r', r + 'px');
        }
        // 떠다니는 길: 왼쪽 큰 글씨와 오른쪽 본문을 천천히 오가는 8자 모양
        function idle(now) {
            const t = (now - t0) / 1000;
            const w = box.clientWidth, h = box.clientHeight;
            tx = w * (0.5 + 0.34 * Math.sin(t * 0.42));
            ty = h * (0.46 + 0.26 * Math.sin(t * 0.84 + 0.6));
            tr = size() * 0.6;
        }
        function step(now) {
            if (!hover) idle(now);
            const k = hover ? 0.2 : 0.06;
            x += (tx - x) * k; y += (ty - y) * k; r += (tr - r) * 0.12;
            apply();
            raf = visible ? requestAnimationFrame(step) : 0;
        }
        function go() { if (!raf && visible) raf = requestAnimationFrame(step); }
        function local(e) {
            const b = box.getBoundingClientRect();
            return [e.clientX - b.left, e.clientY - b.top];
        }
        // 움직임 줄이기 설정: 가운데에 작은 동그라미만 고정
        if (reduceMotion) {
            const fix = function () { x = box.clientWidth / 2; y = box.clientHeight / 2; r = size() * 0.6; apply(); };
            fix(); window.addEventListener('resize', fix);
            return;
        }
        // 처음엔 가운데에서 작게 시작
        x = box.clientWidth / 2; y = box.clientHeight / 2; r = 0; apply();
        new IntersectionObserver(function (es) {
            visible = es[0].isIntersecting;
            if (visible) go();
        }).observe(box);
        if (!fine) return;
        box.addEventListener('pointerenter', function (e) {
            hover = true;
            const p = local(e); tx = p[0]; ty = p[1]; tr = size(); go();
        });
        box.addEventListener('pointermove', function (e) {
            const p = local(e); tx = p[0]; ty = p[1];
        });
        box.addEventListener('pointerleave', function () {
            hover = false;
            t0 = performance.now() - phaseNear(x / box.clientWidth) * 1000;  // 떼던 자리 근처에서 다시 떠다니기 시작
        });
        // 가로 위치(0~1)에 가까운 떠다니기 시점 찾기 → 갑자기 튀지 않게
        function phaseNear(px) {
            const s = Math.max(-1, Math.min(1, (px - 0.5) / 0.34));
            return Math.asin(s) / 0.42;
        }
    });

    /* =========================================================
       히어로 이름: 누르면 이력 페이지로 (뒤로가기로 돌아올 수 있음)
       ========================================================= */
    (function () {
        const box = document.getElementById('nameSwap');
        if (!box) return;
        // 마우스를 올리면 커서 옆에 'About me'가 따라다님 (마우스 기기에서만)
        if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
            const tip = document.createElement('div');
            tip.className = 'name-tip';
            tip.setAttribute('aria-hidden', 'true');
            tip.innerHTML = '<span>About me</span>';
            document.body.appendChild(tip);
            let tx = 0, ty = 0, x = 0, y = 0, raf = 0, on = false;
            function step() {
                x += (tx - x) * 0.25;
                y += (ty - y) * 0.25;
                tip.style.transform = 'translate(' + x + 'px,' + y + 'px)';
                if (on || Math.abs(tx - x) > 0.3 || Math.abs(ty - y) > 0.3) raf = requestAnimationFrame(step);
                else raf = 0;
            }
            box.addEventListener('pointerenter', function (e) {
                tx = x = e.clientX + 16;
                ty = y = e.clientY + 18;
                on = true;
                tip.classList.add('is-on');
                if (!raf) raf = requestAnimationFrame(step);
            });
            box.addEventListener('pointermove', function (e) {
                tx = e.clientX + 16;
                ty = e.clientY + 18;
            });
            function hide() { on = false; tip.classList.remove('is-on'); }
            box.addEventListener('pointerleave', hide);
            box.addEventListener('click', hide);
        }
        box.addEventListener('click', function () {
            openedFromMain = true;
            mainScrollY = window.scrollY;
            location.hash = '#/about';
        });
    })();


    /* =========================================================
       aimaimusi 움직이는 로고
       - 평소: 글자 하나하나가 통통 돌아다님
       - 마우스를 올리면: 로고 모양으로 모임
       ========================================================= */
    const AIMAI_W = 223.83, AIMAI_H = 41.03;
    const AIMAI_LETTERS = [
        '<path d="M1.03,21.99c1.18-2.04,3.52-3.31,7.02-3.81,2.28-.33,4.37-.16,6.27.49,1.9.65,3.03,2.23,3.39,4.74l1.37,9.56c.09.66.22,1.46.38,2.4.14.71.32,1.18.53,1.41s.51.4.89.52l.11.8-4.82.69c-.7.1-1.4-.29-1.62-.97,0,0,0,0,0-.01-.12-.36-.23-.77-.33-1.24-.64.92-1.4,1.74-2.3,2.45-1.08.84-2.35,1.37-3.83,1.58-1.89.27-3.52-.05-4.9-.95-1.38-.9-2.22-2.34-2.5-4.32-.37-2.56.36-4.56,2.17-5.99.99-.78,2.52-1.45,4.59-2.02l1.82-.49c.99-.27,1.69-.53,2.09-.79.73-.44,1.04-1.01.94-1.72-.12-.85-.5-1.4-1.14-1.64-.64-.24-1.53-.28-2.68-.11-1.29.18-2.15.63-2.6,1.35-.18.3-.31.65-.39,1.05-.12.6-.64,1.04-1.24,1.13l-2.39.34c-.96.14-1.81-.67-1.71-1.64.11-1.05.4-1.99.87-2.82ZM7.18,36.05c.57.35,1.22.47,1.96.36,1.17-.17,2.2-.67,3.09-1.5.89-.83,1.22-2.16,1-3.99l-.29-2.03c-.31.27-.64.49-.97.67-.33.18-.8.38-1.39.58l-1.19.4c-1.12.37-1.9.73-2.36,1.1-.77.62-1.08,1.45-.93,2.49.13.93.49,1.56,1.07,1.9Z"/>',
        '<path d="M32.35,2.78h0c.12,1.57-1.05,2.94-2.62,3.07l-.56.04c-1.57.12-2.94-1.05-3.07-2.62h0c-.12-1.57,1.05-2.94,2.62-3.07l.56-.04c1.57-.12,2.94,1.05,3.07,2.62ZM32.93,10.11l1.6,20.21c.07.93-.62,1.74-1.54,1.81l-2.89.23c-.93.07-1.74-.62-1.81-1.54l-1.6-20.21c-.07-.93.62-1.74,1.54-1.81l2.89-.23c.93-.07,1.74.62,1.81,1.54Z"/>',
        '<path d="M52.72,25.41c-.42-.93-1.25-1.39-2.48-1.39-1.43,0-2.39.46-2.89,1.39-.27.53-.41,1.31-.41,2.36v10.18c0,.75-.61,1.37-1.37,1.37h-2.35c-.75,0-1.37-.61-1.37-1.37v-16.42c0-.75.61-1.37,1.37-1.37h2.83c.38,0,.68.31.68.68v.05c0,.63.77.91,1.2.45.19-.2.38-.38.56-.52.97-.75,2.24-1.13,3.78-1.13,1.47,0,2.65.32,3.56.97.27.22.52.47.74.74.5.61,1.46.67,2.02.1.41-.41.86-.75,1.34-1.02,1.03-.53,2.18-.79,3.45-.79.84,0,1.68.16,2.5.49s1.57.9,2.24,1.73c.54.67.9,1.49,1.09,2.46.12.65.18,1.59.18,2.83l-.03,10.73c0,.75-.61,1.36-1.37,1.36h-2.41c-.75,0-1.37-.61-1.37-1.37v-10.85c0-.73-.12-1.33-.35-1.8-.45-.89-1.27-1.34-2.46-1.34-1.38,0-2.34.58-2.87,1.73-.27.61-.4,1.34-.4,2.2v10.06c0,.75-.61,1.37-1.37,1.37h-2.32c-.75,0-1.37-.61-1.37-1.37v-10.06c0-1.14-.12-1.97-.35-2.48Z"/>',
        '<path d="M80.58,7.76c1.56-1.48,3.93-1.98,7.13-1.51,2.08.31,3.86.99,5.36,2.05s2.07,2.74,1.73,5.02l-1.28,8.71c-.09.6-.19,1.34-.29,2.2-.06.66-.03,1.11.1,1.37s.34.48.65.68l-.11.73-4.39-.65c-.64-.09-1.15-.62-1.16-1.26,0,0,0,0,0-.01,0-.35,0-.74.03-1.17-.79.64-1.68,1.16-2.65,1.55-1.16.46-2.41.59-3.76.39-1.72-.25-3.07-.95-4.04-2.1-.98-1.15-1.33-2.62-1.06-4.42.34-2.33,1.49-3.89,3.45-4.67,1.07-.42,2.58-.62,4.53-.58l1.72.04c.93.02,1.61-.03,2.03-.14.75-.2,1.18-.62,1.27-1.25.11-.78-.08-1.35-.57-1.73-.5-.38-1.27-.64-2.31-.79-1.17-.17-2.05,0-2.62.5-.24.22-.44.49-.62.82-.26.49-.83.75-1.38.67l-2.18-.32c-.88-.13-1.41-1.06-1.07-1.88.37-.89.87-1.64,1.49-2.24ZM82.31,21.64c.41.45.95.73,1.62.83,1.07.16,2.1-.01,3.09-.5.99-.49,1.63-1.57,1.91-3.22l.27-1.85c-.34.15-.68.26-1.02.34-.34.07-.79.12-1.36.14l-1.15.04c-1.07.03-1.85.15-2.35.35-.83.34-1.32.99-1.46,1.94-.13.85.02,1.49.44,1.93Z"/>',
        '<g><rect x="108.8" y="15.67" width="5.29" height="19.96" rx="1.42" ry="1.42"/><path d="M113.29,7.68c-.74,0-1.4.34-1.84.87-.44-.53-1.1-.87-1.84-.87-1.33,0-2.41,1.08-2.41,2.41v.48c0,1.33,1.08,2.41,2.41,2.41.74,0,1.4-.34,1.84-.87.44.53,1.1.87,1.84.87,1.33,0,2.41-1.08,2.41-2.41v-.48c0-1.33-1.08-2.41-2.41-2.41Z"/></g>',
        '<path d="M137.65,14.13c-.54-.99-1.5-1.43-2.86-1.33-1.58.12-2.61.71-3.08,1.78-.25.61-.34,1.49-.25,2.64l.84,11.26c.06.83-.56,1.56-1.4,1.62l-2.6.19c-.83.06-1.56-.56-1.62-1.4l-1.36-18.16c-.06-.83.56-1.56,1.4-1.62l3.13-.23c.42-.03.78.28.81.7v.06c.06.7.93.94,1.37.4.2-.24.39-.45.58-.62,1.02-.91,2.38-1.43,4.09-1.56,1.62-.12,2.96.14,4.01.78.32.22.61.48.88.75.61.64,1.67.62,2.24-.05.42-.49.88-.9,1.4-1.24,1.1-.67,2.35-1.06,3.75-1.16.93-.07,1.87.04,2.8.34s1.81.87,2.61,1.72c.65.7,1.12,1.57,1.41,2.64.18.7.33,1.74.43,3.12l.85,11.87c.06.83-.57,1.56-1.4,1.62l-2.67.2c-.83.06-1.56-.56-1.62-1.4l-.9-12c-.06-.8-.24-1.46-.54-1.96-.57-.95-1.51-1.37-2.84-1.28-1.53.11-2.54.83-3.03,2.14-.25.7-.34,1.52-.27,2.47l.83,11.12c.06.83-.56,1.56-1.4,1.62l-2.56.19c-.83.06-1.56-.56-1.62-1.4l-.83-11.12c-.09-1.26-.29-2.16-.59-2.72Z"/>',
        '<path d="M174.82,37.46c-.06.05-.21.2-.45.44s-.52.45-.82.62c-.92.53-1.76.84-2.53.94-.77.1-1.64.05-2.6-.16-2.78-.59-4.44-1.99-4.98-4.19-.31-1.22-.23-2.9.22-5.05l2.12-9.98c.16-.74.88-1.21,1.62-1.05l2.36.5c.74.16,1.21.88,1.05,1.62l-2.12,9.98c-.23,1.07-.27,1.9-.13,2.49.25,1.05,1.02,1.71,2.33,1.99,1.68.36,2.97-.08,3.87-1.3.48-.67.84-1.6,1.1-2.81l1.88-8.87c.16-.74.88-1.21,1.62-1.05l2.3.49c.74.16,1.21.88,1.05,1.62l-3.41,16.1c-.16.74-.88,1.21-1.62,1.05l-2.1-.44c-.74-.16-1.21-.88-1.05-1.62l.28-1.32Z"/>',
        '<path d="M204.28,9.95c1.43.6,2.53,1.71,3.3,3.32.46.96-.15,2.1-1.19,2.28l-2.68.46c-.67.12-1.33-.21-1.68-.8-.15-.26-.33-.48-.52-.66-.78-.68-1.94-.89-3.49-.62-1.27.22-2.15.58-2.62,1.07-.47.49-.66,1-.57,1.54.12.67.49,1.11,1.11,1.31.63.22,2.75.41,6.38.57,2.42.15,4.31.67,5.66,1.58,1.34.92,2.16,2.23,2.45,3.91.38,2.22-.13,4.17-1.54,5.86-1.41,1.69-3.83,2.83-7.28,3.42s-6.24.31-8.17-.88c-1.36-.84-2.34-1.95-2.94-3.33-.41-.95.2-2.04,1.23-2.21l2.85-.49c.7-.12,1.4.23,1.71.87.22.44.48.77.76.99.86.65,2.27.81,4.22.47,1.15-.2,2.03-.53,2.65-.99.62-.46.87-1.03.75-1.72s-.47-1.11-1.08-1.36-2.74-.49-6.4-.71c-2.64-.19-4.56-.67-5.77-1.44-1.2-.75-1.95-2-2.25-3.75-.36-2.07.15-3.98,1.51-5.75,1.36-1.77,3.52-2.9,6.46-3.41s5.17-.32,7.12.48Z"/>',
        '<path d="M223.67,5.56h0c-.12,1.29-1.27,2.24-2.56,2.12l-.46-.04c-1.29-.12-2.24-1.27-2.12-2.56h0c.12-1.29,1.27-2.24,2.56-2.12l.46.04c1.29.12,2.24,1.27,2.12,2.56ZM223.1,11.59l-1.56,16.63c-.07.76-.75,1.32-1.51,1.25l-2.38-.22c-.76-.07-1.32-.75-1.25-1.51l1.56-16.63c.07-.76.75-1.32,1.51-1.25l2.38.22c.76.07,1.32.75,1.25,1.51Z"/>'
    ];
    const AIMAI_FIG8 = 'M34.83,33.43c4.13-3.47,6.82-8.6,6.82-14.42C41.64,8.57,33.18.11,22.75.11h-3.74C8.57.11.11,8.57.11,19.01c0,5.82,2.68,10.95,6.82,14.42C2.8,36.9.11,42.04.11,47.85c0,10.44,8.46,18.9,18.9,18.9h3.74c10.44,0,18.9-8.46,18.9-18.9,0-5.82-2.68-10.95-6.82-14.42Z';
    const SVGNS_A = 'http://www.w3.org/2000/svg';

    // 글자마다 크기(영역) 재기 — 한 번만
    const aimaiBoxes = (function () {
        const m = document.createElementNS(SVGNS_A, 'svg');
        m.setAttribute('width', '0');
        m.setAttribute('height', '0');
        m.style.position = 'absolute';
        m.style.visibility = 'hidden';
        document.body.appendChild(m);
        const boxes = AIMAI_LETTERS.map(function (markup) {
            const g = document.createElementNS(SVGNS_A, 'g');
            g.innerHTML = markup;
            m.appendChild(g);
            const bb = g.getBBox();
            const pad = 0.4;
            return { x: bb.x - pad, y: bb.y - pad, w: bb.width + pad * 2, h: bb.height + pad * 2 };
        });
        m.remove();
        return boxes;
    })();

    // 가만히 있는 로고 (로고 소개 칸용)
    function staticLogo(cls) {
        const svg = document.createElementNS(SVGNS_A, 'svg');
        svg.setAttribute('viewBox', '0 0 ' + AIMAI_W + ' ' + AIMAI_H);
        svg.setAttribute('class', cls);
        svg.innerHTML = AIMAI_LETTERS.join('');
        return svg;
    }

    function createAimai(stage, opt) {
        opt = opt || {};
        const logoRatio = opt.logoRatio || 0.6;   // 모였을 때 로고 너비 (칸 너비 대비)
        const maxLogo = opt.maxLogo || 900;
        const hoverEl = opt.hoverEl || stage;
        const letters = AIMAI_LETTERS.map(function (markup, i) {
            const bb = aimaiBoxes[i];
            const svg = document.createElementNS(SVGNS_A, 'svg');
            svg.setAttribute('class', 'aimai-letter');
            svg.setAttribute('viewBox', bb.x + ' ' + bb.y + ' ' + bb.w + ' ' + bb.h);
            svg.setAttribute('aria-hidden', 'true');
            svg.innerHTML = markup;
            stage.appendChild(svg);
            return {
                el: svg, bb: bb,
                x: 0, y: 0, vx: 0, vy: 0, rot: 0, vr: 0,
                tx: 0, ty: 0, next: 0,
                phase: Math.random() * Math.PI * 2,
                speed: 0.8 + Math.random() * 0.5
            };
        });
        let W = 0, H = 0, s = 1, ox = 0, oy = 0;
        let gather = false, forceUntil = 0, running = false, raf = 0, last = 0, started = false;

        function layout() {
            W = stage.clientWidth;
            H = stage.clientHeight;
            if (!W || !H) return;
            const lw = Math.min(W * logoRatio, maxLogo);
            s = lw / AIMAI_W;
            ox = (W - lw) / 2;
            oy = (H - AIMAI_H * s) / 2;
            letters.forEach(function (L) {
                L.w = L.bb.w * s;
                L.h = L.bb.h * s;
                L.gx = ox + (L.bb.x + L.bb.w / 2) * s;   // 모였을 때 자리 (중심)
                L.gy = oy + (L.bb.y + L.bb.h / 2) * s;
                L.el.style.width = L.w.toFixed(1) + 'px';
                L.el.style.height = L.h.toFixed(1) + 'px';
                if (!started) {
                    L.x = opt.startGathered ? L.gx : L.w / 2 + Math.random() * (W - L.w);
                    L.y = opt.startGathered ? L.gy : L.h / 2 + Math.random() * (H - L.h);
                } else {
                    L.x = clamp(L.x, L.w / 2, W - L.w / 2);
                    L.y = clamp(L.y, L.h / 2, H - L.h / 2);
                }
            });
            started = true;
            draw(performance.now());
        }
        function pick(L, now) {
            const mx = L.w / 2 + 8, my = L.h / 2 + 8;
            L.tx = mx + Math.random() * Math.max(1, W - mx * 2);
            L.ty = my + Math.random() * Math.max(1, H - my * 2);
            L.next = now + 1800 + Math.random() * 2400;
        }
        function draw(now) {
            const t = now / 1000;
            const together = gather || now < forceUntil;
            letters.forEach(function (L) {
                // 통통 튀는 느낌: 위아래로 살짝 들썩
                const bob = together ? 0 : Math.sin(t * 3.2 * L.speed + L.phase) * Math.min(6, L.h * 0.12);
                // 움직임에 따라 살짝 납작/길쭉
                const sp = Math.min(Math.hypot(L.vx, L.vy) / 6, 1);
                const sx = 1 + sp * 0.08, sy = 1 - sp * 0.06;
                L.el.style.transform = 'translate(' + (L.x - L.w / 2).toFixed(1) + 'px,' + (L.y - L.h / 2 + bob).toFixed(1) + 'px) rotate(' + L.rot.toFixed(2) + 'deg) scale(' + sx.toFixed(3) + ',' + sy.toFixed(3) + ')';
            });
        }
        function step(now) {
            raf = requestAnimationFrame(step);
            const f = Math.min(3, (now - (last || now)) / 16.667 || 1);
            last = now;
            const t = now / 1000;
            const together = gather || now < forceUntil;
            letters.forEach(function (L, i) {
                if (together) {
                    // 로고 자리로 통! 모임 (스프링)
                    L.vx += (L.gx - L.x) * 0.075 * f;
                    L.vy += (L.gy - L.y) * 0.075 * f;
                    L.vx *= Math.pow(0.8, f);
                    L.vy *= Math.pow(0.8, f);
                    L.vr += (0 - L.rot) * 0.12 * f;
                    L.vr *= Math.pow(0.72, f);
                } else {
                    if (now > L.next || Math.hypot(L.tx - L.x, L.ty - L.y) < 20) pick(L, now);
                    const dx = L.tx - L.x, dy = L.ty - L.y, d = Math.hypot(dx, dy) || 1;
                    const acc = Math.min(d * 0.002, 0.09) * L.speed * f;
                    L.vx += dx / d * acc;
                    L.vy += dy / d * acc;
                    L.vx *= Math.pow(0.95, f);
                    L.vy *= Math.pow(0.95, f);
                    // 이리저리 고개를 갸웃
                    const rt = Math.sin(t * 1.4 * L.speed + L.phase) * 14;
                    L.vr += (rt - L.rot) * 0.05 * f;
                    L.vr *= Math.pow(0.8, f);
                    // 벽에 닿으면 통 튕김
                    if (L.x < L.w / 2 && L.vx < 0) L.vx *= -0.8;
                    if (L.x > W - L.w / 2 && L.vx > 0) L.vx *= -0.8;
                    if (L.y < L.h / 2 && L.vy < 0) L.vy *= -0.8;
                    if (L.y > H - L.h / 2 && L.vy > 0) L.vy *= -0.8;
                }
                L.x += L.vx * f;
                L.y += L.vy * f;
                L.rot += L.vr * f;
            });
            // 돌아다닐 때 글자끼리 겹치면 살짝 밀어냄 (서로 톡톡 부딪히는 느낌)
            if (!together) {
                for (let i = 0; i < letters.length; i++) {
                    for (let k = i + 1; k < letters.length; k++) {
                        const A = letters[i], B = letters[k];
                        const dx = B.x - A.x, dy = B.y - A.y;
                        const d = Math.hypot(dx, dy) || 0.01;
                        const min = (Math.max(A.w, A.h) + Math.max(B.w, B.h)) * 0.42;
                        if (d < min) {
                            const push = (min - d) * 0.04 * f;
                            A.vx -= dx / d * push; A.vy -= dy / d * push;
                            B.vx += dx / d * push; B.vy += dy / d * push;
                        }
                    }
                }
            }
            draw(now);
        }
        function start() {
            if (running || reduceMotion) return;
            running = true;
            last = 0;
            raf = requestAnimationFrame(step);
        }
        function stop() {
            running = false;
            cancelAnimationFrame(raf);
        }

        hoverEl.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') gather = true; });
        hoverEl.addEventListener('pointerleave', function (e) {
            if (e.pointerType !== 'mouse') return;
            gather = false;
            // 흩어질 때 살짝 톡 튀어나가게
            letters.forEach(function (L) {
                L.vx += (Math.random() - 0.5) * 6;
                L.vy += (Math.random() - 0.5) * 6;
                L.next = 0;
            });
        });
        if (opt.tapToggle) {
            hoverEl.addEventListener('pointerdown', function (e) {
                if (e.pointerType !== 'mouse') gather = !gather;
            });
        }

        if ('ResizeObserver' in window) new ResizeObserver(layout).observe(stage);
        if ('IntersectionObserver' in window) {
            new IntersectionObserver(function (en) {
                en.forEach(function (x) { if (x.isIntersecting) { layout(); start(); } else stop(); });
            }).observe(stage);
        } else {
            start();
        }
        layout();
        if (reduceMotion) { gather = true; letters.forEach(function (L) { L.x = L.gx; L.y = L.gy; }); draw(0); }

        return {
            // 잠시 로고 모양으로 모여 있다가 흩어짐
            assemble: function (ms) {
                layout();
                letters.forEach(function (L) { L.x = L.gx; L.y = L.gy; L.vx = L.vy = 0; L.rot = 0; L.vr = 0; L.next = 0; });
                forceUntil = performance.now() + (ms || 1500);
                draw(performance.now());
            }
        };
    }

    // 이력 페이지 사진: 파일이 없으면 회색 자리만
    const profileImg = document.querySelector('.profile-photo img');
    if (profileImg) {
        if (profileImg.complete && profileImg.naturalWidth === 0) profileImg.remove();
        else profileImg.addEventListener('error', function () { profileImg.remove(); });
    }

    // 메인 썸네일과 브랜드 페이지의 움직이는 로고 연결
    // 터치 화면에서는 안내 문구를 '탭'으로
    if (window.matchMedia('(hover: none)').matches) {
        document.querySelectorAll('.brand-hint').forEach(function (h) { h.textContent = 'Tap to gather'; });
    }
    document.querySelectorAll('.aimai-stage').forEach(function (stage) {
        const isThumb = stage.getAttribute('data-aimai') === 'thumb';
        stage._aimai = createAimai(stage, isThumb
            ? { logoRatio: 0.62, maxLogo: 640, hoverEl: stage.closest('.work-item') || stage }
            : { logoRatio: 0.58, maxLogo: 820, tapToggle: true, startGathered: true });
    });
    // 로고 소개 칸: 가만히 있는 로고
    document.querySelectorAll('[data-aimai-static]').forEach(function (el) {
        el.appendChild(staticLogo('aimai-static'));
    });
    // 컬러 칩: 애매무시 몸통 모양
    document.querySelectorAll('[data-fig8]').forEach(function (el) {
        el.innerHTML = '<svg viewBox="0 0 41.76 66.86" aria-hidden="true"><path d="' + AIMAI_FIG8 + '"></path></svg>';
    });


    /* =========================================================
       인트로
       ========================================================= */
    const intro = document.getElementById('intro');
    const skipBtn = document.getElementById('introSkip');
    const replayBtn = document.getElementById('replayBtn');
    const blobPath = document.querySelector('#blob path');
    const cursorHands = document.getElementById('cursorHands');
    const handL = cursorHands.querySelector('.hand-l');
    const handR = cursorHands.querySelector('.hand-r');
    const heroTitle = document.getElementById('heroTitle');
    const heroHandL = document.querySelector('.hero-hand-l');
    const heroHandR = document.querySelector('.hero-hand-r');

    // 손 그림에서 안쪽(손바닥 쪽) 가장자리 위치 (손 너비 대비 비율) — 두 손이 맞닿는 기준선
    const HAND_INNER = 0.6 / 32;
    // 두 손 간격이 이보다 좁아지면 '맞잡은 손' 그림으로 바뀜
    const CLOSE_AT = 7;

    /* 잡기 난이도 (숫자를 바꿔서 조절)
       CATCH_PAD: 원 반지름 + 이 거리 안에서 클릭하면 잡힘 (클수록 쉬움)
       FLEE:      손을 피하는 힘 (0이면 전혀 안 피함)
       COME_AFTER: 이 시간(초)이 지나면 원이 오히려 손 쪽으로 다가옴 */
    const CATCH_PAD = 62;
    const FLEE = 0.4;
    const COME_AFTER = 6;

    let state = 'idle';            // wander → caught → travel → reveal → done  (다시 잡기: closing → wander)
    let introStart = 0;
    let rafId = 0;
    let lastT = 0;
    let ready = false;             // 손이 원을 잡을 수 있는 거리 안에 있는지

    // 포인터(마우스/손가락)
    const pointer = { x: window.innerWidth * 0.32, y: window.innerHeight * 0.55, seen: false };
    // 손(커서) 중심
    const hand = { x: pointer.x, y: pointer.y, vx: 0, sway: 0, openTilt: 5 };
    // 두 손 사이 간격 (중심에서 손 안쪽까지)
    const gap = { v: 0, vel: 0, target: 0 };

    // 원
    const N = 24;                  // 외곽선 점 개수
    const blob = {
        x: window.innerWidth * 0.5,
        y: window.innerHeight * 0.4,
        vx: 0, vy: 0,
        R: 18,                     // 반지름
        scale: 1, scaleV: 0,       // 크기 (스프링으로 통통 튐)
        squeeze: 0,                // 손에 눌린 정도 0~1
        tx: 0, ty: 0, nextPick: 0  // 돌아다닐 목표 지점
    };
    const off = new Float32Array(N);
    const offV = new Float32Array(N);
    const dirX = new Float32Array(N);
    const dirY = new Float32Array(N);
    for (let i = 0; i < N; i++) {
        const a = (i / N) * Math.PI * 2;
        dirX[i] = Math.cos(a);
        dirY[i] = Math.sin(a);
    }

    let misses = 0;
    let catchT = 0;
    let travel = null;   // { fx, fy, tx, ty, t0, dur }
    let reveal = null;   // { t0, dur, gapEnd, insetMax, edgeOffset }
    let closing = null;  // 다시 잡기: 제목 위 손이 닫히는 동안

    function openGap() { return blob.R + 16; }
    gap.v = gap.target = openGap();

    /* ---------- 탱글탱글: 원 전체에 출렁임 주기 (축 방향으로만 → 모양은 늘 둥글게) ---------- */
    function wobble(ax, ay, amount) {
        for (let i = 0; i < N; i++) {
            const d = dirX[i] * ax + dirY[i] * ay;
            offV[i] += blob.R * amount * (d * d - 0.5);
        }
    }

    /* ---------- 손 그리기 ---------- */
    function placeHands() {
        const w = cssPx('--hand-w');
        const h = cssPx('--hand-h');
        const inner = w * HAND_INNER;
        const g = Math.max(0, gap.v);
        const top = hand.y - h * 0.5;

        const angR = hand.openTilt + hand.sway;
        const angL = -hand.openTilt + hand.sway;

        handR.style.transform = 'translate(' + (hand.x + g - inner).toFixed(2) + 'px,' + top.toFixed(2) + 'px) rotate(' + angR.toFixed(2) + 'deg)';
        handL.style.transform = 'translate(' + (hand.x - g - (w - inner)).toFixed(2) + 'px,' + top.toFixed(2) + 'px) rotate(' + angL.toFixed(2) + 'deg) scaleX(-1)';
        cursorHands.classList.toggle('is-closed', gap.v < CLOSE_AT);
    }

    /* ---------- 원 그리기 (부드러운 곡선으로 점을 이음) ---------- */
    function drawBlob() {
        const s = blob.scale;
        if (s <= 0.01) { blobPath.setAttribute('d', ''); return; }
        const px = new Array(N), py = new Array(N);
        for (let i = 0; i < N; i++) {
            const r = Math.max(0.5, (blob.R + off[i]) * s);
            px[i] = blob.x + dirX[i] * r;
            py[i] = blob.y + dirY[i] * r;
        }
        let d = 'M' + px[0].toFixed(2) + ' ' + py[0].toFixed(2);
        for (let i = 0; i < N; i++) {
            const p0 = (i - 1 + N) % N, p1 = i, p2 = (i + 1) % N, p3 = (i + 2) % N;
            const c1x = px[p1] + (px[p2] - px[p0]) / 6;
            const c1y = py[p1] + (py[p2] - py[p0]) / 6;
            const c2x = px[p2] - (px[p3] - px[p1]) / 6;
            const c2y = py[p2] - (py[p3] - py[p1]) / 6;
            d += 'C' + c1x.toFixed(2) + ' ' + c1y.toFixed(2) + ' ' + c2x.toFixed(2) + ' ' + c2y.toFixed(2) + ' ' + px[p2].toFixed(2) + ' ' + py[p2].toFixed(2);
        }
        blobPath.setAttribute('d', d + 'Z');
    }

    /* ---------- 원이 돌아다닐 다음 목표 ---------- */
    function pickTarget(now) {
        const W = window.innerWidth, H = window.innerHeight;
        // 화면 전체(가장자리 6%만 빼고)를 돌아다님. 지금 자리에서 먼 곳을 골라 크게 움직이게
        let best = null, bestD = -1;
        for (let i = 0; i < 4; i++) {           // 후보 4곳 중 가장 먼 곳으로
            const cx = W * (0.06 + Math.random() * 0.88);
            const cy = H * (0.08 + Math.random() * 0.84);
            const cd = Math.hypot(cx - blob.x, cy - blob.y);
            if (cd > bestD) { bestD = cd; best = [cx, cy]; }
        }
        blob.tx = best[0];
        blob.ty = best[1];
        blob.nextPick = now + 3500 + Math.random() * 2000;
    }

    /* ---------- 제목 위 손 자리 ---------- */
    function heroTargets() {
        const w = cssPx('--hand-w');
        const inner = w * HAND_INNER;
        const rl = heroHandL.getBoundingClientRect();
        const rr = heroHandR.getBoundingClientRect();
        const leftInner = rl.right - inner;      // 왼손은 반전되어 있으므로 오른쪽 기준
        const rightInner = rr.left + inner;
        const cx = (leftInner + rightInner) / 2;
        const cy = (rr.top + rr.bottom) / 2;
        const tr = heroTitle.getBoundingClientRect();
        return {
            cx: cx, cy: cy,
            gapEnd: (rightInner - leftInner) / 2,
            insetMax: tr.width / 2,
            edgeOffset: cx - (tr.left + tr.width / 2)
        };
    }
    // 손이 열린 만큼만 제목이 보이게
    function clipTitle(g, info) {
        const inset = clamp(info.insetMax - (g - info.edgeOffset), 0, info.insetMax);
        heroTitle.style.clipPath = 'inset(-30% ' + inset.toFixed(1) + 'px -30% ' + inset.toFixed(1) + 'px)';
    }

    /* ---------- 매 프레임 ---------- */
    function frame(now) {
        rafId = requestAnimationFrame(frame);
        const f = Math.min(3, (now - (lastT || now)) / 16.667 || 1);
        lastT = now;
        const W = window.innerWidth, H = window.innerHeight;
        const elapsed = (now - introStart) / 1000;
        const R = blob.R;

        /* --- 손 위치 --- */
        const prevX = hand.x;
        if (state === 'wander' || state === 'caught') {
            const k = 1 - Math.pow(1 - 0.32, f);     // 살짝 늦게 따라오는 손
            hand.x += (pointer.x - hand.x) * k;
            hand.y += (pointer.y - hand.y) * k;
        } else if (state === 'travel' && travel) {
            const t = clamp((now - travel.t0) / travel.dur, 0, 1);
            const e = easeInOutCubic(t);
            hand.x = lerp(travel.fx, travel.tx, e);
            hand.y = lerp(travel.fy, travel.ty, e) - Math.sin(Math.PI * t) * 70;   // 살짝 포물선
            if (t >= 1) startOpen();
        }
        hand.vx = (hand.x - prevX) / f;
        // 움직이는 방향 반대로 살짝 기울어짐 (끌려오는 느낌)
        const swayTarget = (state === 'wander' || state === 'caught' || state === 'travel') ? clamp(-hand.vx * 0.9, -16, 16) : 0;
        hand.sway += (swayTarget - hand.sway) * (1 - Math.pow(0.8, f));

        /* --- 손과 원 사이 거리 --- */
        const dxh = blob.x - hand.x, dyh = blob.y - hand.y;
        const dh = Math.hypot(dxh, dyh) || 0.001;
        ready = state === 'wander' && pointer.seen && Math.hypot(blob.x - pointer.x, blob.y - pointer.y) < R + CATCH_PAD;

        /* --- 손 간격 --- */
        if (state === 'reveal' && reveal) {
            const t = clamp((now - reveal.t0) / reveal.dur, 0, 1);
            gap.v = reveal.gapEnd * easeOutBack(t);
            gap.vel = 0;
            clipTitle(gap.v, reveal);
            if (t >= 1) { finishIntro(); return; }
        } else if (state === 'closing' && closing) {
            const t = clamp((now - closing.t0) / closing.dur, 0, 1);
            gap.v = closing.gapEnd * (1 - easeInOutCubic(t));
            gap.vel = 0;
            clipTitle(gap.v, closing);
            if (t >= 1) releaseBlob(now);
        } else {
            if (state === 'caught') {
                gap.target = (now - catchT) < 90 ? R * 0.5 : 0;
                hand.openTilt += (0 - hand.openTilt) * (1 - Math.pow(0.6, f));
            } else if (state === 'travel') {
                gap.target = 0;
                hand.openTilt = 0;
            } else {
                // 잡을 수 있는 거리면 손이 살짝 오므려짐 (잡을 준비)
                gap.target = ready ? R + 4 : openGap();
                hand.openTilt += ((ready ? 1 : 5) - hand.openTilt) * (1 - Math.pow(0.85, f));
            }
            // 스프링: 맞부딪히면 통통 튐 (잡을 때는 더 세게)
            const stiff = state === 'caught' ? 0.42 : 0.24;
            gap.vel += (gap.target - gap.v) * stiff * f;
            gap.vel *= Math.pow(state === 'caught' ? 0.62 : 0.7, f);
            gap.v += gap.vel * f;
            if (gap.v < 0) {
                gap.v = 0;
                gap.vel *= -0.45;
            }
        }

        /* --- 원 움직임 --- */
        if (state === 'wander') {
            if (now > blob.nextPick || Math.hypot(blob.tx - blob.x, blob.ty - blob.y) < 40) pickTarget(now);

            // 목표 쪽으로 일정한 힘 (멀어도 너무 급하지 않게)
            const tdx = blob.tx - blob.x, tdy = blob.ty - blob.y;
            const td = Math.hypot(tdx, tdy) || 1;
            const pullT = Math.min(td * 0.0015, 0.16) * f;
            blob.vx += (tdx / td) * pullT;
            blob.vy += (tdy / td) * pullT;

            // 손이 다가오면 살짝 피함 (금방 지치고, 놓칠수록 더 순해짐)
            const flee = FLEE * Math.exp(-elapsed / 4) * Math.pow(0.5, misses);
            if (pointer.seen && dh < 140) {
                const k = (1 - dh / 140) * flee * f;
                blob.vx += (dxh / dh) * k;
                blob.vy += (dyh / dh) * k;
            }
            // 조금 지나면 오히려 손 쪽으로 다가옴
            if (pointer.seen && elapsed > COME_AFTER && dh > 30) {
                const pull = Math.min(1, (elapsed - COME_AFTER) / 4) * 0.04 * f;
                blob.vx -= (dxh / dh) * pull;
                blob.vy -= (dyh / dh) * pull;
            }
            // 화면 가장자리에서 통 튕김
            const m = blob.R + 24;
            if (blob.x < m && blob.vx < 0) { blob.vx *= -0.8; wobble(1, 0, 0.5); }
            if (blob.x > W - m && blob.vx > 0) { blob.vx *= -0.8; wobble(1, 0, 0.5); }
            if (blob.y < m && blob.vy < 0) { blob.vy *= -0.8; wobble(0, 1, 0.5); }
            if (blob.y > H - m && blob.vy > 0) { blob.vy *= -0.8; wobble(0, 1, 0.5); }

            // 손 안에 들어오면 거의 멈춤 (잡아달라는 듯)
            const damp = ready ? 0.86 : 0.96;
            blob.vx *= Math.pow(damp, f);
            blob.vy *= Math.pow(damp, f);
            const sp = Math.hypot(blob.vx, blob.vy);
            const maxV = 3.4 + 1.6 * flee;
            if (sp > maxV) { blob.vx *= maxV / sp; blob.vy *= maxV / sp; }

            blob.x += blob.vx * f;
            blob.y += blob.vy * f;
            blob.squeeze += (0 - blob.squeeze) * (1 - Math.pow(0.8, f));
        } else {
            // 잡힌 뒤에는 두 손 사이로 끌려감
            const k = 1 - Math.pow(1 - 0.45, f);
            const nx = blob.x + (hand.x - blob.x) * k;
            const ny = blob.y + (hand.y - blob.y) * k;
            blob.vx = (nx - blob.x) / f;
            blob.vy = (ny - blob.y) / f;
            blob.x = nx;
            blob.y = ny;
            const sq = state === 'caught' || state === 'travel' ? 1 : 0;
            blob.squeeze += (sq - blob.squeeze) * (1 - Math.pow(0.7, f));
        }

        /* --- 크기 (스프링이라 튀어나올 때 통! 하고 커짐) --- */
        let scaleTo = 1;
        if (state === 'wander') scaleTo = ready ? 1.12 : 1;
        else if (state === 'caught') scaleTo = (now - catchT) < 90 ? 1 : 0.3;
        else if (state === 'travel') scaleTo = 0.3;
        else scaleTo = 0;   // reveal, closing
        blob.scaleV += (scaleTo - blob.scale) * 0.2 * f;
        blob.scaleV *= Math.pow(0.74, f);
        blob.scale = Math.max(0, blob.scale + blob.scaleV * f);

        /* --- 외곽선: 늘 둥글게, 움직임에 따라 타원으로만 말랑하게 --- */
        const sp = Math.hypot(blob.vx, blob.vy);
        const ux = sp > 0.01 ? blob.vx / sp : 0, uy = sp > 0.01 ? blob.vy / sp : 0;
        const stretch = Math.min(sp / 4, 1) * 0.16;
        const breathe = R * 0.03 * Math.sin(now * 0.0024);
        for (let i = 0; i < N; i++) {
            const dot = dirX[i] * ux + dirY[i] * uy;
            // 움직이는 방향으로 살짝 길어짐
            let target = R * stretch * (dot * dot - 0.5) * 1.3 + breathe;
            // 손바닥에 눌리면 옆으로 납작, 위아래로 볼록
            if (blob.squeeze > 0.01) {
                const ax = dirX[i] * dirX[i], ay = dirY[i] * dirY[i];
                target = lerp(target, R * (-0.4 * ax + 0.28 * ay), blob.squeeze);
            }
            offV[i] += (target - off[i]) * 0.2 * f;
            offV[i] *= Math.pow(0.82, f);
            off[i] += offV[i] * f;
        }

        placeHands();
        drawBlob();
    }

    /* ---------- 잡기 ---------- */
    function tryCatch() {
        if (state !== 'wander') return;
        const d = Math.hypot(blob.x - pointer.x, blob.y - pointer.y);
        if (d < blob.R + CATCH_PAD) {
            state = 'caught';
            catchT = performance.now();
            intro.classList.add('is-caught');
            gap.vel = -18;                      // 박수치듯 빠르게 닫힘
            wobble(0, 1, 1.4);                  // 손바닥에 눌려 위아래로 출렁
            setTimeout(startTravel, 820);
        } else {
            // 헛손질: 짝! 하고 다시 벌어짐. 놓칠수록 원이 순해짐
            misses++;
            gap.vel = -10;
        }
    }

    /* ---------- 제목 위치로 이동 ---------- */
    function startTravel() {
        if (state !== 'caught') return;
        jumpTo(0);
        const t = heroTargets();
        state = 'travel';
        travel = {
            fx: hand.x, fy: hand.y, tx: t.cx, ty: t.cy,
            t0: performance.now(),
            dur: clamp(Math.hypot(t.cx - hand.x, t.cy - hand.y) * 1.6, 700, 1250)
        };
    }

    /* ---------- 손이 열리며 제목 등장 ---------- */
    function startOpen() {
        if (state !== 'travel') return;
        const t = heroTargets();
        hand.x = t.cx;
        hand.y = t.cy;
        state = 'reveal';
        reveal = t;
        reveal.t0 = performance.now();
        reveal.dur = 1150;
        intro.classList.add('is-fading');
    }

    /* ---------- 인트로 끝 ---------- */
    function finishIntro() {
        state = 'done';
        cancelAnimationFrame(rafId);
        heroTitle.style.clipPath = '';
        body.classList.remove('is-intro');
        intro.classList.add('is-gone');
        cursorHands.classList.add('is-gone');
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerdown', onDown);
        startReveal();
        updateNav();
    }

    function skipIntro() {
        if (!reduceMotion && heroTitle.animate) {
            heroTitle.animate(
                [{ opacity: 0, letterSpacing: '0.14em' }, { opacity: 1, letterSpacing: '0.07em' }],
                { duration: 900, easing: 'cubic-bezier(0.2,0.7,0.2,1)' }
            );
        }
        finishIntro();
    }

    /* ---------- 인트로 시작 (처음 접속) ---------- */
    function startIntro() {
        jumpTo(0);
        state = 'wander';
        misses = 0;
        introStart = performance.now();
        pickTarget(introStart);
        listen();
        lastT = 0;
        rafId = requestAnimationFrame(frame);
    }

    /* ---------- 다시 잡기: 제목 위의 손이 닫히고 → 원이 튀어나옴 ---------- */
    function replayIntro() {
        if (state !== 'done' || !viewDetail.hidden) return;
        replayBtn.blur();
        if (window.scrollY > 2) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            const t0 = performance.now();
            (function wait() {
                if (window.scrollY <= 2 || performance.now() - t0 > 1200) beginClosing();
                else requestAnimationFrame(wait);
            })();
        } else {
            beginClosing();
        }
    }

    function beginClosing() {
        jumpTo(0);
        const t = heroTargets();               // 손이 보이는 지금 위치를 기준으로
        heroTitle.style.clipPath = 'inset(-30% 0px -30% 0px)';
        body.classList.add('is-intro');

        intro.classList.remove('is-gone');
        intro.classList.add('is-fading', 'is-caught');   // 투명한 상태로 시작
        cursorHands.classList.remove('is-gone');
        cursorHands.classList.add('is-visible');

        hand.x = pointer.x = t.cx;
        hand.y = pointer.y = t.cy;
        hand.openTilt = 0;
        hand.sway = 0;
        gap.v = t.gapEnd;
        gap.vel = 0;
        blob.x = t.cx;
        blob.y = t.cy;
        blob.vx = blob.vy = 0;
        blob.scale = 0;
        blob.scaleV = 0;
        blob.squeeze = 0;
        off.fill(0);
        offV.fill(0);

        closing = t;
        closing.t0 = performance.now();
        closing.dur = 800;
        state = 'closing';
        listen();
        lastT = 0;
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(frame);
    }

    // 손 안에서 원이 통! 튀어나옴
    function releaseBlob(now) {
        state = 'wander';
        heroTitle.style.clipPath = '';         // 이제부터는 CSS가 제목을 가림
        intro.classList.remove('is-fading', 'is-caught');   // 흰 배경으로 돌아옴
        misses = 0;
        introStart = now;
        blob.scaleV = 0.35;                     // 통 튀어나오는 힘
        const a = Math.PI * (0.25 + Math.random() * 0.5);   // 아래쪽 방향
        const sx = Math.cos(a) * (Math.random() < 0.5 ? -1 : 1), sy = Math.sin(a);
        blob.vx = sx * 3.2;
        blob.vy = sy * 3.2;
        wobble(sx, sy, 1.2);
        gap.vel = 6;                            // 손이 벌어짐
        pickTarget(now);
    }

    /* ---------- 입력 ---------- */
    function onMove(e) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        if (!pointer.seen) {
            pointer.seen = true;
            hand.x = pointer.x;
            hand.y = pointer.y;
            cursorHands.classList.add('is-visible');
        }
    }
    function onDown(e) {
        if (e.target === skipBtn) return;
        if (e.button !== undefined && e.button !== 0) return;
        const touch = e.pointerType && e.pointerType !== 'mouse';
        onMove(e);
        if (touch) {
            // 터치: 손이 바로 그 자리로
            hand.x = pointer.x;
            hand.y = pointer.y;
        }
        tryCatch();
    }
    function listen() {
        window.addEventListener('pointermove', onMove, { passive: true });
        window.addEventListener('pointerdown', onDown);
    }

    skipBtn.addEventListener('click', skipIntro);
    replayBtn.addEventListener('click', replayIntro);
    document.addEventListener('keydown', function (e) {
        if (state === 'wander' && (e.key === 'Escape' || e.key === 'Enter')) skipIntro();
    });


    /* =========================================================
       시작
       ========================================================= */
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

    const startKey = routeKey();
    if (startKey || reduceMotion) {
        // 상세 주소로 바로 들어오거나, 움직임 줄이기 설정이면 인트로 생략
        finishIntro();
        if (startKey) showDetail(startKey);
    } else {
        startIntro();
    }
    updateNav();
})();
