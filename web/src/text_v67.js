/* ---------- v67 text: the Crawler, its loot ---------- */
Object.assign(TEXT.zh, {sub: 'LAST SHELL · v67',
  b_crawler: '爬行者', ep_crawler: '六个没逃掉的人', lore_crawler: '有六个人试过从那条走廊逃走。他们的手臂还在，话也还在——它会挑一句，学给你听。', ai_crawl: '没有枪，只会靠近',
  p_crawler: '它没有枪，从走廊爬过来咬你。只有你能开枪：打地面或打天花板。打中它 −HP 并退 1 步；对着它打空弹，它扑近 2 步；空弹打向没有它的一边最安全。爬到你面前就咬，之后被你踢开',
  mx_crawler: '走廊：没人对你开枪，它一步步爬过来', en_crawler: '暴走：蜕皮当替身，咬得更狠',
  cr_floor: '地面', cr_ceil: '天花板', cr_you: '你', cr_next: '它下一步：', cr_p_crawl: '爬行', cr_p_dash: '猛冲', cr_p_climb: '换面', cr_p_listen: '竖耳',
  cr_pd_crawl: '近 1 步', cr_pd_dash: '近 3 步，这回合打中就能拦住', cr_pd_dash0: '已经被你打断', cr_pd_climb: '爬到{to}，近 1 步', cr_pd_listen: '你每用 1 件道具多近 1 步（现在 {n} 步）',
  cr_shoot_floor: '打地面', cr_shoot_ceil: '打天花板', cr_sub_hit: '实弹 恶魔−{d} · 空弹它扑近', cr_sub_maybe: '是真的就−{d} · 也可能是皮', cr_sub_empty: '空弹再行动 · 实弹浪费',
  cr_ft: '空弹打没有它的一边，实弹打它', cr_ft_new: '只有你有枪。它在哪一面，就往哪一面打实弹；空弹打另一面最安全，还能继续行动。它到你面前就会咬', cr_ft2: '其中一只是空皮。皮不会动，真的那只每次都会动',
  log_cr_step: '🕷️ 它近了 {n} 步，还剩 {d} 步', log_cr_dash: '🕷️ 猛冲！近了 {n} 步，还剩 {d} 步', log_cr_climb: '🕷️ 它换了一面，还剩 {d} 步', log_cr_fall: '🕷️ 它从天花板上掉了下来', log_cr_stop: '🕷️ 打断了猛冲', log_cr_click: '🕷️ 它听见空响，扑近 2 步', log_cr_quiet: '🕷️ 空弹打在空处，它没发现，继续行动',
  log_cr_scare: '🕷️ 实弹打在空处，浪费了', log_cr_skin: '🕷️ 打碎了那层皮，剩下的就是真的', log_cr_jam: '📡 干扰起效：它在原地打转', log_cr_cold: '🕷️ 它动作慢了：少近 1 步', log_cr_bite: '🕷️ 它咬了上来：−{n} HP', log_cr_reload: '🕷️ 你换弹时它又近了 1 步', log_cr_molt: '🕷️ 它蜕了一层皮，哪只是真的？', log_cr_mirror: '🪞 它怕自己的脸：退 2 步', log_cr_hear: '🕷️ 它听见你在翻东西',
  d_cr_jammer: '它每次用招（猛冲、换面、竖耳）有 50% 失灵，停在原地；没失灵概率 +10%，直到生效', d_cr_mirror: '让它看见自己：退 2 步', d_cr_cuffs: '铐住它的手：下一回合不动（不能连续铐）',
  ach_47: '没碰到我', ad_47: '击败爬行者，一次都没被咬',
  qt_grab: '扑脸', qd_grab: '六只手抓向你的脸，在碰到虚线前打掉。虚影不用管，打它会卡一下。一只都没碰到：不掉血；1–2 只：−2 HP；3 只：−3 HP。', qr_grab_p: '你把它踢开了，没受伤', qr_grab_n: '被咬了：−{n} HP',
  mg_pry: '扑脸', qi_pry: '点伸过来的手，别点虚线的影子', qkb_pry: 'Q W E 上排，A S D 下排', mg_pry_in: '别让它碰到你',
  tg_dark: '摸黑过房间', tgd_dark: '从最下面一排走到最上面的门。格子上的数字是周围 8 格里藏了几只手，踩到就输。', tg_dark_door: '门（走到最上排）', tg_dark_go: '屋里藏着 {n} 只手，选一格走', tg_dark_tip: '一共 {n} 只手，你看出了一只（✕）', tg_dark_n: '周围有 {n} 只', tg_dark_yes: '你摸到了门', tg_dark_no: '有东西抓住了你的脚踝',
  tg_lp_lure: '它先爬近 2 步，并 −1 HP', tg_r_lure: '它近了 2 步', st_cr: '🕷️ 还剩 {d} 步',
  rl_sledge: '重锤撞针', rld_sledge: '加时后（第 3 次装填起），你的实弹 +1', rl_press: '加压枪管', rld_press: '加时后，你的实弹无视护甲', rl_ember: '锯齿余温', rld_ember: '用锯子把恶魔打到踉跄时，返还 1 把锯子', rl_barrage: '连锁弹幕', rld_barrage: '一回合用掉 2 件道具后，这回合下一发实弹 +2',
  fx_sledge: '重锤', fx_barrage: '弹幕'});
Object.assign(TEXT.en, {sub: 'LAST SHELL · v67',
  b_crawler: 'The Crawler', ep_crawler: 'Six Who Tried to Leave', lore_crawler: 'Six people tried to leave by that corridor. Their arms are still here. So are their words: it picks one and says it back to you.', ai_crawl: 'no gun, only closer',
  p_crawler: 'It has no gun; it crawls down the corridor to bite you. Only you shoot: along the floor or at the ceiling. Hit it and it loses HP and a step; a blank at it draws it 2 steps closer; blanks are safest where it isn\'t. It bites when it reaches you, then you kick it off',
  mx_crawler: 'The corridor: nobody shoots at you, it just comes closer', en_crawler: 'Enrage: sheds its skin as a decoy and bites harder',
  cr_floor: 'Floor', cr_ceil: 'Ceiling', cr_you: 'YOU', cr_next: 'Next:', cr_p_crawl: 'Crawl', cr_p_dash: 'Lunge', cr_p_climb: 'Switch', cr_p_listen: 'Listen',
  cr_pd_crawl: '1 step closer', cr_pd_dash: '3 steps closer; hit it this turn to stop it', cr_pd_dash0: 'stopped by your shot', cr_pd_climb: 'to the {to}, 1 step closer', cr_pd_listen: '1 more step per item you use (now {n})',
  cr_shoot_floor: 'Shoot the floor', cr_shoot_ceil: 'Shoot the ceiling', cr_sub_hit: 'Live −{d} · blank draws it in', cr_sub_maybe: '−{d} if real · may be the skin', cr_sub_empty: 'Blank: act again · live is wasted',
  cr_ft: 'Blanks where it isn\'t, live shells where it is', cr_ft_new: 'Only you have a gun. Fire live shells where it is and blanks on the other side (safe, and you act again). When it reaches you, it bites', cr_ft2: 'One of them is an empty skin. The skin stays put; the real one moves every time',
  log_cr_step: '🕷️ {n} step(s) closer, {d} left', log_cr_dash: '🕷️ It lunges {n} steps, {d} left', log_cr_climb: '🕷️ It changes sides, {d} left', log_cr_fall: '🕷️ It drops off the ceiling', log_cr_stop: '🕷️ Lunge stopped', log_cr_click: '🕷️ It hears the click: 2 steps closer', log_cr_quiet: '🕷️ The blank goes nowhere near it: act again',
  log_cr_scare: '🕷️ The live shell hits nothing: wasted', log_cr_skin: '🕷️ The empty skin bursts; the other one is real', log_cr_jam: '📡 Jammed: it circles on the spot', log_cr_cold: '🕷️ Slowed: 1 step less', log_cr_bite: '🕷️ It bites: −{n} HP', log_cr_reload: '🕷️ 1 step closer while you reload', log_cr_molt: '🕷️ It sheds its skin. Which one is real?', log_cr_mirror: '🪞 It fears its own face: 2 steps back', log_cr_hear: '🕷️ It hears you rummaging',
  d_cr_jammer: 'Each special move (lunge, switch, listen) has a 50% chance to fail and leave it in place; +10% after every miss until it works', d_cr_mirror: 'Show it its own face: 2 steps back', d_cr_cuffs: 'Cuff its hands: it stays put next turn (not twice in a row)',
  ach_47: 'Never Touched Me', ad_47: 'Beat the Crawler without being bitten once',
  qt_grab: 'Face Grab', qd_grab: 'Six hands reach for your face; knock each away before the dashed line. Ignore the hollow ones: hitting them costs a beat. None land: no damage; 1–2: −2 HP; 3: −3 HP.', qr_grab_p: 'You kicked it off unhurt', qr_grab_n: 'Bitten: −{n} HP',
  mg_pry: 'Face Grab', qi_pry: 'Tap the reaching hands, not the dashed shadows', qkb_pry: 'Q W E top row, A S D bottom row', mg_pry_in: 'Keep them off your face',
  tg_dark: 'Dark Room', tgd_dark: 'Walk from the bottom row to the door at the top. A number says how many hands hide in the 8 tiles around it. Step on one and you lose.', tg_dark_door: 'Door (reach the top row)', tg_dark_go: '{n} hands hide in here. Pick a tile', tg_dark_tip: '{n} hands in all; you spotted one (✕)', tg_dark_n: '{n} around you', tg_dark_yes: 'You found the door', tg_dark_no: 'Something has your ankle',
  tg_lp_lure: 'it starts 2 steps closer, and −1 HP', tg_r_lure: '2 steps closer', st_cr: '🕷️ {d} steps away',
  rl_sledge: 'Sledge Pin', rld_sledge: 'In overtime (from load 3) your live shells deal +1', rl_press: 'Pressurized Barrel', rld_press: 'In overtime your live shells ignore armor', rl_ember: 'Warm Teeth', rld_ember: 'When a sawn-off shot leaves a demon staggering, get the saw back', rl_barrage: 'Chain Barrage', rld_barrage: 'After using 2 items in a turn, your next live shell that turn deals +2',
  fx_sledge: 'sledge', fx_barrage: 'barrage'});
Object.assign(TEXT.ja, {sub: 'LAST SHELL · v67',
  b_crawler: '這い寄る者', ep_crawler: '逃げられなかった六人', lore_crawler: 'あの廊下から逃げようとした者が六人いた。腕はまだ残っている。言葉も残っている——ひとつ選んで、あなたに真似してみせる。', ai_crawl: '銃は持たず、近づくだけ',
  p_crawler: '銃は持たず、廊下を這ってきて噛みつく。撃てるのはあなただけ：床か天井を狙う。当てれば HP を削り1歩下げる。相手に空砲を撃つと2歩飛びかかる。空砲はいない側へ撃つのが安全。目の前に来ると噛みつき、その後蹴り離す',
  mx_crawler: '廊下：誰も撃ってこない。一歩ずつ近づいてくる', en_crawler: '暴走：抜け殻を囮にし、噛む力も増す',
  cr_floor: '床', cr_ceil: '天井', cr_you: '自分', cr_next: '次の動き：', cr_p_crawl: '這う', cr_p_dash: '突進', cr_p_climb: '移動', cr_p_listen: '聞き耳',
  cr_pd_crawl: '1歩近づく', cr_pd_dash: '3歩近づく。このターンに当てれば止まる', cr_pd_dash0: '射撃で止めた', cr_pd_climb: '{to}へ移り、1歩近づく', cr_pd_listen: 'アイテム1個ごとにもう1歩（今は{n}歩）',
  cr_shoot_floor: '床を撃つ', cr_shoot_ceil: '天井を撃つ', cr_sub_hit: '実弾 悪魔−{d} · 空砲で接近', cr_sub_maybe: '本物なら−{d} · 抜け殻かも', cr_sub_empty: '空砲なら続行 · 実弾は無駄',
  cr_ft: '空砲はいない側へ、実弾は本体へ', cr_ft_new: '銃を持つのはあなただけ。いる側へ実弾、いない側へ空砲（安全で、続けて行動できる）。目の前まで来ると噛みつく', cr_ft2: '片方は抜け殻。抜け殻は動かず、本物は毎回動く',
  log_cr_step: '🕷️ {n}歩接近、残り{d}歩', log_cr_dash: '🕷️ 突進！{n}歩接近、残り{d}歩', log_cr_climb: '🕷️ 反対の面へ移った、残り{d}歩', log_cr_fall: '🕷️ 天井から落ちた', log_cr_stop: '🕷️ 突進を止めた', log_cr_click: '🕷️ 空撃ちの音で2歩飛びかかった', log_cr_quiet: '🕷️ 空砲は外れた場所へ。続けて行動',
  log_cr_scare: '🕷️ 実弾は外れた：無駄になった', log_cr_skin: '🕷️ 抜け殻が砕けた。残りが本物だ', log_cr_jam: '📡 妨害成功：その場で回っている', log_cr_cold: '🕷️ 動きが鈍い：1歩少ない', log_cr_bite: '🕷️ 噛みつかれた：HP−{n}', log_cr_reload: '🕷️ 装填中に1歩近づいた', log_cr_molt: '🕷️ 皮を脱いだ。どちらが本物？', log_cr_mirror: '🪞 自分の顔を恐れて2歩下がった', log_cr_hear: '🕷️ 物音を聞かれた',
  d_cr_jammer: '技（突進・移動・聞き耳）のたびに50%で失敗してその場に止まる。外れるごとに+10%、効くまで続く', d_cr_mirror: '自分の顔を見せる：2歩下がる', d_cr_cuffs: '手を縛る：次のターン動かない（連続不可）',
  ach_47: '触れさせない', ad_47: '一度も噛まれずに這い寄る者を倒す',
  qt_grab: '顔つかみ', qd_grab: '六本の手が顔へ伸びてくる。点線に届く前に払え。影は無視（叩くと一瞬止まる）。無傷ならダメージなし、1〜2本で HP−2、3本で HP−3。', qr_grab_p: '無傷で蹴り飛ばした', qr_grab_n: '噛まれた：HP−{n}',
  mg_pry: '顔つかみ', qi_pry: '伸びてくる手をタップ。点線の影は叩かない', qkb_pry: 'Q W E 上段、A S D 下段', mg_pry_in: '触れさせるな',
  tg_dark: '暗闇の部屋', tgd_dark: '一番下の列から上の扉まで歩く。数字は周囲8マスに潜む手の数。踏んだら負け。', tg_dark_door: '扉（一番上の列へ）', tg_dark_go: '{n}本の手が潜んでいる。進むマスを選ぼう', tg_dark_tip: '全部で{n}本。1本は見抜いた（✕）', tg_dark_n: '周囲に{n}本', tg_dark_yes: '扉に手が届いた', tg_dark_no: '何かに足首をつかまれた',
  tg_lp_lure: '2歩近い位置から始まり、HP−1', tg_r_lure: '2歩近づいた', st_cr: '🕷️ 残り{d}歩',
  rl_sledge: '重撃ピン', rld_sledge: '延長（3回目の装填以降）で実弾+1', rl_press: '加圧バレル', rld_press: '延長中、実弾がアーマーを無視する', rl_ember: '刃の余熱', rld_ember: 'ノコギリの一撃で悪魔をよろめかせると、ノコギリが1本戻る', rl_barrage: '連鎖弾幕', rld_barrage: '1ターンに2個使うと、そのターンの次の実弾+2',
  fx_sledge: '重撃', fx_barrage: '弾幕'});
/* it repeats the last words of the six who tried; `near` = it is two steps away or less */
TAUNT.zh.crawler = {
  intro: ['有人吗……开开门……', '别怕，是我。 别怕，是我。', '出口在这边，跟我来。'], near: ['我看见你了。', '就差一点点了。', '手给我。'],
  hurt: ['别开枪！是我！', '好疼……好疼……', '你打错人了！'], hit: ['不疼的。', '安静，安静。', '很快就好。'],
  dodge: ['哈……哈哈……', '听见了吗？'], miss: ['在这儿呢。', '谢谢你告诉我你在哪。'], youBlank: ['……谁？', '那边有声音？'],
  item: ['你在翻什么？', '给我也看看。'], enrage: ['我在这儿。 我在这儿。', '你认得出哪个是我吗？'], lowYou: ['闭上眼睛就好了。', '我们有六个，你是第七个。'],
  overtime: ['天怎么还不亮……', '灯，别关灯……'], die: ['妈……我到家了……', '门……开了……'], win: ['有人吗……开开门……', '别怕，是我。'],
  bossItem: ['你在哪儿？', '出来呀。', '我听见你的呼吸了。'], deal: ['我签！我什么都签！', '让我出去就行。'], idle: ['……还在吗？', '别出声，它来了。'], bossLow: ['我不想待在这儿……', '帮帮我……'],
  qpre: ['抓住你了。', '别动——'], qwin: ['你的脸，真好看。', '分我一点。'], qlose: ['呀——！', '为什么踢我……'],
  tbl: ['灯坏了，你走前面。', '门就在那头，真的。'], tblwin: ['踩到我的手了。'], tbllose: ['等等我……等等我……'], tblno: ['没关系，我过去找你。']};
TAUNT.en.crawler = {
  intro: ['Hello? Is someone there? Open the door.', 'Don\'t be scared, it\'s me. Don\'t be scared, it\'s me.', 'The way out is over here. Follow me.'], near: ['I can see you.', 'Almost there.', 'Give me your hand.'],
  hurt: ['Don\'t shoot! It\'s me!', 'It hurts… it hurts…', 'You shot the wrong one!'], hit: ['It doesn\'t hurt.', 'Hush now.', 'Soon be over.'],
  dodge: ['Ha… haha…', 'Did you hear that?'], miss: ['Over here.', 'Thanks for telling me where you are.'], youBlank: ['…Who?', 'Was that over there?'],
  item: ['What are you looking for?', 'Let me see too.'], enrage: ['I\'m here. I\'m here.', 'Can you tell which one is me?'], lowYou: ['Just close your eyes.', 'There are six of us. You\'d be seven.'],
  overtime: ['Why isn\'t it morning yet…', 'The light, don\'t turn off the light…'], die: ['Mum… I\'m home…', 'The door… it\'s open…'], win: ['Hello? Is someone there?', 'Don\'t be scared, it\'s me.'],
  bossItem: ['Where are you?', 'Come out.', 'I can hear you breathing.'], deal: ['I\'ll sign! I\'ll sign anything!', 'Just let me out.'], idle: ['…Still there?', 'Quiet. It\'s coming.'], bossLow: ['I don\'t want to be here…', 'Help me…'],
  qpre: ['Got you.', 'Hold still—'], qwin: ['What a lovely face.', 'Share it with me.'], qlose: ['Aah—!', 'Why did you kick me…'],
  tbl: ['The light is broken. You go first.', 'The door is right there, honest.'], tblwin: ['You stepped on my hand.'], tbllose: ['Wait for me… wait for me…'], tblno: ['That\'s all right. I\'ll come to you.']};
TAUNT.ja.crawler = {
  intro: ['誰かいますか……開けて……', '怖がらないで、私だよ 怖がらないで、私だよ', '出口はこっち、ついてきて'], near: ['見つけた', 'あと少し', '手を貸して'],
  hurt: ['撃たないで！私だよ！', '痛い……痛い……', '人違いだ！'], hit: ['痛くないよ', 'しーっ、静かに', 'すぐ終わるから'],
  dodge: ['ハ……ハハ……', '聞こえた？'], miss: ['こっちだよ', '居場所を教えてくれてありがとう'], youBlank: ['……誰？', 'あっちで音がした？'],
  item: ['何を探してるの？', '私にも見せて'], enrage: ['ここだよ ここだよ', 'どっちが私か分かる？'], lowYou: ['目を閉じればいい', '私たちは六人。あなたが七人目'],
  overtime: ['どうして朝が来ないの……', '明かりを、消さないで……'], die: ['お母さん……ただいま……', '扉が……開いた……'], win: ['誰かいますか……', '怖がらないで、私だよ'],
  bossItem: ['どこにいるの？', '出ておいで', '息が聞こえるよ'], deal: ['サインする！何でもする！', '出してくれるなら'], idle: ['……まだいる？', '静かに。来るよ'], bossLow: ['ここにいたくない……', '助けて……'],
  qpre: ['捕まえた', '動かないで——'], qwin: ['きれいな顔だね', '少し分けて'], qlose: ['ぎゃっ——！', 'なんで蹴るの……'],
  tbl: ['明かりが壊れてる。先に行って', '扉はすぐそこ、本当だよ'], tblwin: ['私の手を踏んだね'], tbllose: ['待って……待って……'], tblno: ['いいよ、こっちから行くから']};
VOICE.crawler = {f: 190, ty: 'square', v: 0.14, jit: 0.5, pitch: 0.4, rate: 0.85};
(() => {
  const sw = (L, a, b) => { for (const k of Object.keys(TEXT[L])) { const v = TEXT[L][k]; if (Array.isArray(v)) TEXT[L][k] = v.map(x => typeof x === 'string' ? x.replace(a, b) : x); } };
  sw('zh', '收藏家、告解神父中随机抽', '收藏家、告解神父、爬行者中随机抽'); sw('en', 'Gravedigger, Collector and Confessor at random', 'Gravedigger, Collector, Confessor and Crawler at random'); sw('ja', '蒐集家、告解神父から', '蒐集家、告解神父、這い寄る者から');
  sw('zh', '神父告解（一真一假，指认真话）', '神父告解（一真一假，指认真话）、爬行者走廊（只有你有枪，别让它爬到面前）');
})();
