export type Text = { zh: string; en: string };

export type Media = {
  label: Text;
  url: string;
  credit: Text;
  kind: 'source' | 'photo' | 'audio' | 'score' | 'video';
  local?: boolean;
};

export type Stop = {
  id: string;
  year: number;
  date: Text;
  place: Text;
  title: Text;
  story: Text;
  figure: Text;
  instrument: Text;
  location: [number, number];
  dialogue: { question: Text; answer: Text }[];
  media: Media[];
  motif: number[];
  voice: 'pluck' | 'flute' | 'keys' | 'brass';
  portrait?: string;
  cross?: { to: string; story: Text };
};

const t = (zh: string, en: string): Text => ({ zh, en });
const media = (kind: Media['kind'], url: string, label: Text, credit: Text, local = false): Media =>
  ({ kind, url, label, credit, local });
const scene = (speaker: Text, question: Text, answer: Text) => ({
  question: t(`【情境演绎 · ${speaker.zh}】${question.zh}`, `[Dramatized · ${speaker.en}] ${question.en}`),
  answer,
});

const tangImage = 'music-atlas/tang-lute-musician.jpg';
const bachImage = 'music-atlas/bach-haussmann-1748.png';
const tigerAudio = 'music-atlas/tiger-rag-1918-excerpt.mp3';

// MIDI motifs are original game cues, not transcriptions of the linked material.
export const routes: { id: string; title: Text; subtitle: Text; color: string; stops: Stop[] }[] = [
  {
    id: 'pipa-silk-roads',
    title: t('琵琶沿路而来', 'The Pipa on the Silk Roads'),
    subtitle: t('从长安的拨弦声，到奈良的五弦琵琶、敦煌的手写谱。', 'From plucked strings in Chang’an to a five-string lute in Nara and a handwritten score in Dunhuang.'),
    color: '#e5a552',
    stops: [
      {
        id: 'changan-pipa',
        year: 645,
        date: t('7世纪40年代 · 唐贞观后期', '640s · late Zhenguan era'),
        place: t('长安', 'Chang’an'),
        title: t('异乡来的弦，本地生出的曲', 'Traveling Strings, New Tunes'),
        story: t('想象拨子扫过丝弦的清脆一响。曲项琵琶的祖型来自西亚和中亚，沿商路东传，至迟在北魏已见于中国。到了唐代，这件外来的乐器有了新的曲目与弹法。《唐会要》记载，宫廷琵琶手裴神符创作了《火凤》等曲，唐太宗很喜欢。', 'Imagine the sharp attack of a pick against silk strings. The bent-neck pipa’s West and Central Asian ancestors traveled east along trade routes, and the instrument was present in China by the Northern Wei. In the Tang, players developed new repertoire and techniques. The Tang Huiyao records that court musician Pei Shenfu composed pieces including “Fire Phoenix,” a favorite of Emperor Taizong.'),
        figure: t('裴神符', 'Pei Shenfu'),
        instrument: t('曲项琵琶', 'Bent-neck pipa'),
        location: [108.94, 34.26],
        dialogue: [scene(t('裴神符', 'Pei Shenfu'), t('乐器是远方来的，曲子也是吗？', 'Did the tunes travel with the instrument?'), t('有曲子随乐器而来，也有曲子是在这里新作的。拨子碰到丝弦的那一下，可以是旧曲的开头，也可以是新曲的第一声。', 'Some tunes came with it; others were written here. That first strike against the silk can open an old tune or start one nobody has heard before.'))],
        media: [
          media('photo', tangImage, t('唐代持琵琶女俑（非人物肖像）', 'Tang lute-player figurine (not a portrait)'), t('大都会艺术博物馆，藏品 23.180.4；7世纪晚期，开放获取（CC0）。', 'The Metropolitan Museum of Art, 23.180.4; late 7th century, Open Access (CC0).'), true),
          media('source', 'https://www.metmuseum.org/art/collection/search/44801', t('馆藏档案：持琵琶女俑', 'Object record: Female musician with lute'), t('大都会艺术博物馆', 'The Metropolitan Museum of Art')),
          media('source', 'https://www.metmuseum.org/essays/the-pipa', t('琵琶的传播与弹奏技法', 'The pipa’s journey and playing techniques'), t('大都会艺术博物馆', 'The Metropolitan Museum of Art')),
          media('source', 'https://zh.wikisource.org/wiki/唐會要/卷033', t('《唐会要》卷三十三', 'Tang Huiyao, volume 33'), t('王溥辑；维基文库转录，古籍正文属公有领域。', 'Compiled by Wang Pu; Wikisource transcription of a public-domain historical text.')),
        ],
        motif: [57, 60, 62, 64, 67, 64, 62, 57],
        voice: 'pluck',
        cross: {
          to: 'nara-biwa',
          story: t('琵琶类乐器继续向东传播。到奈良看看五弦琵琶留下的实物线索；这不是在追踪裴神符用过的那一件。', 'Pipa-family lutes traveled farther east. Look for physical evidence in Nara’s five-string biwa; this is not the trail of Pei’s own instrument.'),
        },
      },
      {
        id: 'nara-biwa',
        year: 756,
        date: t('756年 · 天平胜宝八年', '756 · Tenpyō-shōhō 8'),
        place: t('奈良', 'Nara'),
        title: t('东大寺的五弦琵琶', 'Five Strings at Tōdai-ji'),
        story: t('圣武天皇去世后，光明皇太后将他的遗物献给东大寺。正仓院保存的螺钿紫檀五弦琵琶与这批珍藏有关，一般认为是唐代传入的。先数五根弦，再看琴面上的螺钿：乐器留下了工艺和交流的痕迹，却没有留下当年演出的声音。', 'After Emperor Shōmu’s death, Empress Dowager Kōmyō dedicated his belongings to Tōdai-ji. The Shōsōin’s five-string biwa, decorated with mother-of-pearl inlay, is associated with that collection and is thought to have been imported from Tang China. Count the strings, then look at the inlay. The instrument preserves evidence of craft and exchange, not the sound of a particular performance.'),
        figure: t('光明皇太后 · 献纳者', 'Empress Dowager Kōmyō · donor'),
        instrument: t('螺钿紫檀五弦琵琶', 'Five-string biwa with mother-of-pearl inlay'),
        location: [135.8403, 34.689],
        dialogue: [scene(t('库房保管人', 'Repository keeper'), t('从这把琴能听出当年的曲子吗？', 'Can this lute tell us what they played?'), t('弦数、琴身和拨片留下的线索，都可以仔细看。至于曲子，还得去别处找乐谱。', 'We can examine the number of strings, the body and the clues left by the pick. For the tunes, we’ll have to look elsewhere for notation.'))],
        media: [
          media('photo', 'https://shosoin.kunaicho.go.jp/en-US/treasures/?id=0000010076&index=4', t('正仓院藏五弦琵琶', 'The Shōsōin five-string biwa'), t('日本宫内厅正仓院；馆藏图仅链接，未确认可转载。', 'Imperial Household Agency, Shōsōin; linked collection images, redistribution not verified.')),
          media('source', 'https://www.kunaicho.go.jp/en/learn/institution/shisetsu/kyoto/shosoin01.html', t('756年献纳与正仓院', 'The dedication of 756 and the Shōsōin'), t('日本宫内厅', 'Imperial Household Agency')),
          media('source', 'https://www.suntory.com/sma/exhibition/2022_1/display.html', t('展览解读：五弦琵琶及其复原', 'Exhibition notes: the five-string biwa and its reproduction'), t('三得利美术馆；馆藏及复原图仅链接。', 'Suntory Museum of Art; collection and reproduction images linked only.')),
        ],
        motif: [55, 60, 62, 67, 69, 67, 62, 60],
        voice: 'pluck',
      },
      {
        id: 'dunhuang-notation',
        year: 933,
        date: t('10世纪 · 卷背题记为933年', '10th century · reverse dated 933'),
        place: t('敦煌 · 莫高窟', 'Dunhuang · Mogao Caves'),
        title: t('写在纸上的拨弦声', 'Plucked Strings on Paper'),
        story: t('从奈良折返到丝路上的敦煌，线索从乐器变成了纸。藏经洞写本 Pelliot chinois 3808 一面抄有乐谱，另一面有933年的题记；这个年份不是谱中每支曲子的创作年份。研究者曾用日本保存的琵琶谱比对这些符号，但对节奏和演奏细节仍有不同解读。', 'Back west in Silk Road Dunhuang, the clue is paper rather than wood. A manuscript from the Library Cave, Pelliot chinois 3808, carries musical notation on one side and a text dated 933 on the other; that is not a composition date for the tunes. Scholars have compared the signs with biwa notation preserved in Japan, but readings of rhythm and performance detail still differ.'),
        figure: t('无名抄谱人 · 身份未详', 'Anonymous scribe · identity unknown'),
        instrument: t('琵琶 · 写本记谱', 'Pipa · manuscript notation'),
        location: [94.81, 40.04],
        dialogue: [scene(t('无名抄谱人', 'Anonymous scribe'), t('我能照着这些字弹吗？', 'Can I play straight from these marks?'), t('先找重复的符号和曲名。纸上有线索，却听不见当时的人怎样打拍子。你现在听到的游戏提示音，也不是这份谱的复原。', 'Start with repeated signs and tune names. The page offers clues, but you cannot hear how people kept time. The game cue you hear here is not a reconstruction of the score.'))],
        media: [
          media('score', 'https://gallica.bnf.fr/ark:/12148/btv1b8303290v.image', t('敦煌乐谱原件扫描 · Pelliot chinois 3808', 'Digitized Dunhuang score · Pelliot chinois 3808'), t('法国国家图书馆 Gallica；古写本，数字影像仅链接，转载请查馆方条款。', 'Bibliothèque nationale de France, Gallica; historical manuscript, scan linked only. Consult the library’s reuse terms.')),
          media('source', 'https://idp.bl.uk/collection/A078A18DFB85A04488DF0D01C73B7CC1/', t('写本档案与曲名', 'Manuscript record and tune titles'), t('国际敦煌项目', 'International Dunhuang Programme')),
          media('source', 'https://brill.com/display/book/9789004517073/BP000018.xml', t('《敦煌琵琶谱论集》序言', 'Introduction to Collected Essays on Dunhuang Pipa Scores'), t('Brill 出版；研究文本仅链接。', 'Published by Brill; scholarly text linked only.')),
        ],
        motif: [62, 65, 67, 65, 62, 60, 57, 62],
        voice: 'pluck',
      },
    ],
  },
  {
    id: 'concerto-in-print',
    title: t('一本谱，两种键盘', 'One Print, Two Kinds of Keys'),
    subtitle: t('从阿姆斯特丹的印刷谱到魏玛的管风琴，再到莱比锡的四架羽管键琴。', 'From an Amsterdam print to a Weimar organ and four Leipzig harpsichords.'),
    color: '#a892e6',
    stops: [
      {
        id: 'amsterdam-vivaldi',
        year: 1711,
        date: t('1711年 · 首版', '1711 · first edition'),
        place: t('阿姆斯特丹', 'Amsterdam'),
        title: t('威尼斯的协奏曲，从这里印出去', 'A Venetian Concerto Goes to Press'),
        story: t('1711年，出版商艾蒂安·罗歇在阿姆斯特丹刊行了维瓦尔第的《和谐的灵感》作品3。十二首协奏曲里，第8首让两把独奏小提琴与乐队对答，第10首则用了四把。出版不等于作曲家亲自来到这里；把威尼斯音乐带到新听众面前的，是可以携带、传阅和演奏的分谱。', 'In 1711, Amsterdam publisher Estienne Roger issued Vivaldi’s L’estro armonico, Op. 3. In the eighth of twelve concertos, two solo violins answer the ensemble; the tenth gives the solo parts to four. Publication does not put the composer in Amsterdam. It was the printed parts, easy to carry, share and play, that brought this Venetian music to new ears.'),
        figure: t('安东尼奥·维瓦尔第 · 艾蒂安·罗歇', 'Antonio Vivaldi · Estienne Roger'),
        instrument: t('独奏小提琴、弦乐与通奏低音', 'Solo violins, strings and basso continuo'),
        location: [4.895, 52.37],
        dialogue: [scene(t('出版商罗歇', 'Roger, the publisher'), t('一本印出来的谱，能走多远？', 'How far can a printed set of parts travel?'), t('只要有人带上一套分谱，另一个城市的乐手就能奏起来。至于他们会不会把小提琴换成别的乐器，我可说不准。', 'If someone takes a set of parts along, players in another city can get the music going. Whether they keep the violins is up to them.'))],
        media: [media('score', 'https://imslp.org/wiki/L%27estro_armonico,_Op.3_(Vivaldi,_Antonio)', t('《和谐的灵感》历史分谱：第8首、第10首', 'L’estro armonico: historical parts for Nos. 8 and 10'), t('IMSLP 馆藏页；历史版属公有领域，现代版请查看各自标注。', 'IMSLP collection page; historical edition is public domain. Check the individual notices for modern editions.'))],
        motif: [69, 72, 76, 72, 69, 76, 77, 76],
        voice: 'pluck',
        cross: {
          to: 'leipzig-four-harpsichords',
          story: t('跟着同一套曲集里的第10首跳到莱比锡：巴赫保留四个独奏声部，却把四把小提琴换成了四架羽管键琴。', 'Follow No. 10 from the same print to Leipzig: Bach kept the four solo roles but gave them to four harpsichords instead of four violins.'),
        },
      },
      {
        id: 'weimar-organ',
        year: 1713,
        date: t('约1713年', 'Around 1713'),
        place: t('魏玛', 'Weimar'),
        title: t('两把小提琴，装进一架管风琴', 'Two Violins Inside One Organ'),
        story: t('巴赫在魏玛担任宫廷管风琴师时，把维瓦尔第《和谐的灵感》第8首改编为独奏管风琴曲 BWV 593。听听独奏段与合奏段如何交替：原来由不同乐手承担的对比，现在可以用同一架管风琴的不同键盘和音色来表现。', 'While serving as court organist in Weimar, Bach turned Vivaldi’s Op. 3 No. 8 into the solo organ concerto BWV 593. Listen for the alternation between solo and ensemble. Instead of changing players, a single organist can switch keyboards and tone colors to bring out the contrast.'),
        figure: t('约翰·塞巴斯蒂安·巴赫', 'Johann Sebastian Bach'),
        instrument: t('管风琴', 'Pipe organ'),
        location: [11.329, 50.98],
        dialogue: [scene(t('巴赫', 'Bach'), t('一个人怎么弹出整支乐队？', 'How can one person play the whole ensemble?'), t('你听，独奏段像一个人开口，合奏段像众人回应。换到另一层键盘，你就能让两段听起来像从不同地方传来。', 'Listen: a solo passage feels like one person speaking, and the ensemble feels like everyone answering. On another keyboard you can make the reply seem to come from somewhere else.'))],
        media: [media('video', 'https://www.bachvereniging.nl/en/bwv/bwv-593', t('管风琴实演：BWV 593', 'Organ performance: BWV 593'), t('荷兰巴赫协会《巴赫全集》；赖策·斯米茨演奏，现代演出录像仅链接。', 'Netherlands Bach Society, All of Bach; performed by Reitze Smits. Modern performance video linked only.'))],
        motif: [57, 64, 69, 72, 69, 65, 64, 57],
        voice: 'keys',
      },
      {
        id: 'leipzig-four-harpsichords',
        year: 1730,
        date: t('约1730—1735年', 'Around 1730 to 1735'),
        place: t('莱比锡', 'Leipzig'),
        title: t('四架琴对话，一架琴也能开场', 'Four Harpsichords, Then Just One'),
        story: t('约1730年，巴赫把维瓦尔第作品3第10首从B小调移到A小调，把四个独奏声部交给四架羽管键琴，保留弦乐伴奏，成为 BWV 1065。到1735年，他又出版了独立创作的《意大利协奏曲》BWV 971：这次只用一架双层键盘的羽管键琴，就能奏出独奏与合奏对答的效果。', 'Around 1730, Bach moved Vivaldi’s Op. 3 No. 10 from B minor to A minor, gave the four solo parts to harpsichords and kept the string accompaniment, creating BWV 1065. In 1735 he published a composition of his own, the Italian Concerto, BWV 971. This time, a single two-manual harpsichord creates the effect of soloist and ensemble answering one another.'),
        figure: t('约翰·塞巴斯蒂安·巴赫', 'Johann Sebastian Bach'),
        instrument: t('四架羽管键琴与弦乐', 'Four harpsichords and strings'),
        location: [12.375, 51.34],
        portrait: bachImage,
        dialogue: [scene(t('巴赫', 'Bach'), t('四架琴会不会挤成一团？', 'Won’t four harpsichords get in one another’s way?'), t('别光听谁最响，听谁先发问、谁接过那一小句。有时一句话会在你来我往中越变越长。', 'Listen for who starts and who picks up the little phrase, not simply who plays loudest. Sometimes an idea grows each time it passes to the next player.'))],
        media: [
          media('video', 'https://www.bachvereniging.nl/en/bwv/bwv-1065', t('四架羽管键琴实演：BWV 1065', 'Four-harpsichord performance: BWV 1065'), t('荷兰巴赫协会《巴赫全集》；2016年录制，现代演出录像仅链接。', 'Netherlands Bach Society, All of Bach; recorded in 2016. Modern performance video linked only.')),
          media('video', 'https://www.bachvereniging.nl/en/bwv/bwv-971', t('独奏对照：《意大利协奏曲》BWV 971', 'Compare the solo original: Italian Concerto, BWV 971'), t('荷兰巴赫协会《巴赫全集》；克里斯蒂娜·朔恩斯海姆演奏，现代演出录像仅链接。', 'Netherlands Bach Society, All of Bach; Christine Schornsheim, harpsichord. Modern performance video linked only.')),
          media('photo', bachImage, t('巴赫肖像（1748年，晚于本站）', 'Portrait of Bach (1748, later than this stop)'), t('埃利亚斯·戈特洛布·豪斯曼绘；维基共享资源，公有领域。', 'Painted by Elias Gottlob Haussmann; Wikimedia Commons, public domain.'), true),
          media('source', 'https://commons.wikimedia.org/wiki/File:Johann_Sebastian_Bach.png', t('肖像来源与权利说明', 'Portrait provenance and rights'), t('维基共享资源', 'Wikimedia Commons')),
        ],
        motif: [69, 72, 76, 72, 67, 71, 74, 71, 69],
        voice: 'keys',
        cross: {
          to: 'paris-play-bach',
          story: t('带着《意大利协奏曲》换乘到巴黎。雅克·卢西耶1959年组建的爵士三重奏，后来在1965年的现场录音里用钢琴、低音提琴和鼓演绎了这首曲子。改编的是 BWV 971，不是四架羽管键琴的 BWV 1065。', 'Take the Italian Concerto to Paris. The jazz trio Jacques Loussier founded in 1959 played it with piano, bass and drums on a live album recorded in 1965. They arranged BWV 971, not the four-harpsichord concerto BWV 1065.'),
        },
      },
    ],
  },
  {
    id: 'atlantic-jazz',
    title: t('爵士驶向大西洋', 'Jazz Across the Atlantic'),
    subtitle: t('从新奥尔良的舞场，到纽约的唱片，再到巴黎的军乐与巴赫爵士。', 'From New Orleans dance halls and New York records to a military band and a Bach jazz trio in Paris.'),
    color: '#55c9ba',
    stops: [
      {
        id: 'new-orleans-bolden',
        year: 1900,
        date: t('约1900年', 'Around 1900'),
        place: t('新奥尔良', 'New Orleans'),
        title: t('先让舞池动起来', 'Get the Dance Floor Moving'),
        story: t('在世纪之交的新奥尔良，非裔美国音乐家把布鲁斯的表现力、拉格泰姆的切分节奏和铜管乐队的编制带进舞场。短号手查尔斯·“巴迪”·博尔登是这段早期历史的代表人物，不是独自发明爵士乐的人。他没有已知存世录音；本站的短号提示音不是他的演奏。', 'Around the turn of the century in New Orleans, African American musicians brought blues expression, ragtime syncopation and brass-band instruments onto the dance floor. Cornetist Charles “Buddy” Bolden was a key early figure, not the sole inventor of jazz. No recording of him is known to survive; this stop’s brass cue is not his playing.'),
        figure: t('查尔斯·“巴迪”·博尔登', 'Charles “Buddy” Bolden'),
        instrument: t('短号', 'Cornet'),
        location: [-90.0715, 29.951],
        dialogue: [scene(t('博尔登', 'Bolden'), t('在舞场里，该先听什么？', 'What should I listen for on the dance floor?'), t('先找脚下的拍子，再听短号在哪儿多顶了一下。你把这两样都听见了，身体自然会跟着动。', 'Find the beat under your feet, then hear where the cornet gives it a nudge. Once you can hear both, your body knows what to do.'))],
        media: [
          media('source', 'https://www.nps.gov/jazz/learn/historyculture/bolden.htm', t('博尔登与早期舞场', 'Bolden and the early dance scene'), t('美国国家公园管理局 · 新奥尔良爵士乐国家历史公园', 'U.S. National Park Service · New Orleans Jazz National Historical Park')),
          media('source', 'https://www.nps.gov/jazz/learn/historyculture/jazz_history.htm/index.htm', t('新奥尔良爵士史：1895—1927', 'A New Orleans jazz history: 1895–1927'), t('美国国家公园管理局', 'U.S. National Park Service')),
          media('photo', 'https://64parishes.org/entry/buddy-bolden', t('博尔登乐队历史照片与档案背景', 'Historical Bolden band photograph and context'), t('《64 Parishes》；照片仅链接。', '64 Parishes; photograph linked only.')),
        ],
        motif: [58, 62, 65, 67, 65, 63, 60, 58],
        voice: 'brass',
        cross: {
          to: 'new-york-tiger-rag',
          story: t('跟着新奥尔良乐手北上，听纽约唱片如何把当地的合奏声带给远方听众。博尔登本人没有参与这张唱片。', 'Follow New Orleans musicians north and hear how a New York record carried a local ensemble sound to distant listeners. Bolden himself did not play on that record.'),
        },
      },
      {
        id: 'new-york-tiger-rag',
        year: 1918,
        date: t('1918年3月25日', '25 March 1918'),
        place: t('纽约', 'New York'),
        title: t('一张唱片上的《虎之拉格》', '“Tiger Rag” on Record'),
        story: t('出身新奥尔良的原版迪克西兰爵士乐队在纽约为胜利唱片录下这一版《虎之拉格》。听短号、单簧管和长号的声部如何交错。早期唱片扩大了爵士的听众，但最早被唱片业记下的乐队，不等于最早创造这种音乐的人。这组白人乐手的录音也不能代表新奥尔良的全部传统。', 'The New Orleans–formed Original Dixieland Jazz Band recorded this take of “Tiger Rag” for Victor in New York. Listen for the cornet, clarinet and trombone weaving around one another. Early records widened the audience for jazz, but who got recorded first is not the same as who created the music. This white band’s record captures only part of the New Orleans tradition.'),
        figure: t('尼克·拉罗卡 · 原版迪克西兰爵士乐队', 'Nick LaRocca · Original Dixieland Jazz Band'),
        instrument: t('短号、单簧管、长号、钢琴与鼓组', 'Cornet, clarinet, trombone, piano and drums'),
        location: [-73.9857, 40.7484],
        dialogue: [scene(t('录音室乐手', 'Studio musician'), t('唱片里谁在领奏？', 'Who leads on the record?'), t('先顺着短号的旋律听一遍，再听单簧管从哪里绕过去、长号又在哪里插上一句。每听一遍，你都能换一条线来追。', 'Follow the cornet melody once, then listen for where the clarinet curls around it and the trombone cuts in. You can trace a different line on each play.'))],
        media: [
          media('audio', tigerAudio, t('历史原录音：《虎之拉格》开头约30秒', 'Historical recording: “Tiger Rag,” opening 30 seconds'), t('原版迪克西兰爵士乐队，Victor 18472，第3次录音；美国国会图书馆 National Jukebox / Citizen DJ；美国公有领域。', 'Original Dixieland Jazz Band, Victor 18472, take 3; Library of Congress National Jukebox / Citizen DJ; U.S. public domain.'), true),
          media('source', 'https://www.loc.gov/item/jukebox-28588/', t('录音档案与演奏名单', 'Recording record and personnel'), t('美国国会图书馆 · National Jukebox', 'Library of Congress · National Jukebox')),
          media('source', 'https://citizen-dj.labs.loc.gov/loc-jukebox-jazz/use/', t('录音片段出处与公有领域声明', 'Excerpt source and public-domain statement'), t('美国国会图书馆 · Citizen DJ', 'Library of Congress · Citizen DJ')),
        ],
        motif: [60, 64, 67, 69, 67, 66, 65, 63, 60],
        voice: 'brass',
      },
      {
        id: 'paris-hellfighters',
        year: 1918,
        date: t('1918年8月', 'August 1918'),
        place: t('巴黎 · 香榭丽舍剧院', 'Paris · Théâtre des Champs-Élysées'),
        title: t('渡过大西洋的现场乐声', 'A Live Sound Crosses the Atlantic'),
        story: t('同年8月，詹姆斯·里斯·尤罗普指挥第369步兵团军乐队在巴黎演出。这支由非裔美国和波多黎各乐手组成的队伍，把切分节奏带进军乐队的合奏，也让巴黎听众在现场听到早期爵士的声响。他们不是录制《虎之拉格》的那支乐队；现场巡演与唱片，是音乐远行的两条不同路径。', 'That August, James Reese Europe conducted the 369th Infantry Regiment Band in Paris. Its African American and Puerto Rican musicians brought syncopated playing to a military-band ensemble and gave Paris audiences a live encounter with early jazz. They were not the group that recorded “Tiger Rag”: touring and records were two different ways the music traveled.'),
        figure: t('詹姆斯·里斯·尤罗普 · 诺布尔·西斯尔', 'James Reese Europe · Noble Sissle'),
        instrument: t('军乐队的铜管、木管与打击乐', 'Military-band brass, woodwinds and percussion'),
        location: [2.3025, 48.8659],
        dialogue: [scene(t('尤罗普', 'Europe'), t('军乐队也能让人想跳舞吗？', 'Can a military band make people want to dance?'), t('试着用脚踏住均匀的拍子，再听乐句的重音落在哪儿。整齐的步点还在，旋律却可以在上面跳跃。', 'Tap a steady beat, then listen to where the phrase puts its accents. The marching pulse stays put, but the melody can dance over it.'))],
        media: [
          media('source', 'https://blogs.loc.gov/loc/2018/01/world-war-i-american-jazz-delights-the-world/', t('1918年巴黎演出的档案解读', 'Archival account of the 1918 Paris performances'), t('美国国会图书馆 · Timeless', 'Library of Congress · Timeless')),
          media('source', 'https://www.loc.gov/exhibitions/world-war-i-american-experiences/about-this-exhibition/world-overturned/returning-home/james-reese-europe-and-jazz/', t('展览：尤罗普与爵士', 'Exhibition: James Reese Europe and Jazz'), t('美国国会图书馆', 'Library of Congress')),
          media('photo', 'https://www.loc.gov/pictures/item/2016651602/', t('巴黎医院庭院中的乐队（非剧院现场）', 'Band in a Paris hospital courtyard (not the theatre concert)'), t('美国国会图书馆；馆方标注无已知发表限制，本目录仅链接。', 'Library of Congress; no known restrictions on publication per the catalog. Linked only here.')),
        ],
        motif: [55, 58, 60, 62, 65, 62, 60, 58, 55],
        voice: 'brass',
        cross: {
          to: 'paris-play-bach',
          story: t('留在巴黎，把时间拨到1959年。此时登场的是把巴赫改编成爵士的钢琴三重奏，并非1918年军乐队的延续。', 'Stay in Paris but jump to 1959. A piano trio is now turning Bach into jazz; it is not a continuation of the 1918 regimental band.'),
        },
      },
      {
        id: 'paris-play-bach',
        year: 1959,
        date: t('1959年 · 三重奏成立', '1959 · trio formed'),
        place: t('巴黎', 'Paris'),
        title: t('巴赫入了爵士三重奏', 'Bach Joins a Jazz Trio'),
        story: t('1959年，钢琴家雅克·卢西耶与低音提琴手皮埃尔·米舍洛、鼓手克里斯蒂安·加罗斯组成 Play Bach 三重奏。首批录音里就有巴赫的C大调前奏曲 BWV 846：先听熟悉的分解和弦，再留意低音与鼓怎么改变重心。到了1965年，三重奏在巴黎的现场录音里又演绎了巴赫的《意大利协奏曲》BWV 971。', 'In 1959, pianist Jacques Loussier formed the Play Bach Trio with bassist Pierre Michelot and drummer Christian Garros. Their first recordings included Bach’s C-major Prelude, BWV 846. Start with the familiar broken chords, then notice how bass and drums shift the accents. On a 1965 live recording in Paris, the trio also performed Bach’s Italian Concerto, BWV 971.'),
        figure: t('雅克·卢西耶 · Play Bach 三重奏', 'Jacques Loussier · Play Bach Trio'),
        instrument: t('钢琴、低音提琴与鼓组', 'Piano, double bass and drums'),
        location: [2.3488, 48.8534],
        dialogue: [scene(t('卢西耶', 'Loussier'), t('一首巴赫曲，哪里给爵士留了空间？', 'Where does a Bach piece leave room for jazz?'), t('先把巴赫的和声听清楚。等低音和鼓进来，同一个和弦就有了新的重心；那时你再听，钢琴也会用另一种方式接话。', 'First hear Bach’s harmony clearly. When bass and drums enter, the same chord lands differently. Then listen again: the piano answers in a different way, too.'))],
        media: [
          media('video', 'https://www.youtube.com/watch?v=vR9HpdafhKI', t('官方音轨：C大调前奏曲 BWV 846', 'Official audio track: C-major Prelude, BWV 846'), t('迪卡法国 / 环球音乐集团官方发布，℗ 1959；仅链接，不转载。', 'Official release from Decca Records France / Universal Music Group, ℗ 1959; link only.')),
          media('source', 'https://concord.com/concord-albums/the-best-of-play-bach/', t('卢西耶回忆1959年在巴黎录音的缘起', 'Loussier recalls the project’s 1959 start in Paris'), t('Concord / Telarc 官方唱片说明；仅链接。', 'Official Concord / Telarc liner notes; link only.')),
          media('source', 'https://www.radiofrance.fr/francemusique/hommage-a-jacques-loussier-2932974', t('法国音乐电台：卢西耶与三重奏', 'France Musique: Loussier and the trio'), t('法国广播电台 · France Musique；仅链接。', 'Radio France · France Musique; link only.')),
          media('source', 'https://catalogue.bnf.fr/ark:/12148/cb38075326n', t('1965年巴黎现场唱片：含《意大利协奏曲》', '1965 Paris live album: includes the Italian Concerto'), t('法国国家图书馆唱片目录；仅链接，未转载录音。', 'Bibliothèque nationale de France catalog; link only, no recording copied.')),
        ],
        motif: [60, 64, 67, 71, 74, 72, 67, 64, 60],
        voice: 'keys',
        cross: {
          to: 'leipzig-four-harpsichords',
          story: t('循着法国国家图书馆所列的1965年现场曲目，回到莱比锡对听 BWV 971：先听独奏羽管键琴怎样模仿独奏与合奏，再想想爵士三重奏把这些对答交给了谁。', 'Follow the 1965 track listing back to Leipzig and compare BWV 971 in its original form. Hear how one harpsichord suggests a soloist and ensemble, then consider who takes each role in the jazz trio.'),
        },
      },
    ],
  },
];

export const stops = routes.flatMap(route => route.stops);
