/* ---------- v68 text: the Twins, their loot ---------- */
Object.assign(TEXT.zh, {sub: 'LAST SHELL · v68',
  b_twins: '双子', ep_twins: '停不下来的双簧', lore_twins: '两个提线木偶，一个只会笑，一个只会哭。戏演了一百年，一个倒下，另一个就把她扶起来。线的另一头是谁，她们从来不敢抬头看。',
  p_twins: '两条命，轮流行动，你选打谁。笑：她打中你 +1 伤害。哭：轮到她时，给另一个回 1 HP。一个倒下，另一个会愣住 1 回合，之后再行动 2 次就把她扶起来（回一半 HP）。两个都倒下才算赢',
  mx_twins: '双簧：一个倒下，另一个会把她扶起来', en_twins: '暴走：交换面具，之后每次装填都换',
  tw_laugh: '笑', tw_weep: '哭', tw_r_laugh: '打中你 <b>+1</b> 伤害', tw_r_weep: '轮到她：给对方回 1 HP', tw_r_weep1: '剩她一个，不能回血', tw_cd: '倒下了，<b>{n}</b> 回合后被扶起', tw_cd1: '倒下了，<b>下回合</b>被扶起', tw_next: '下一个', tw_now: '行动中',
  tw_shoot: '打{who}', tw_sub: '实弹 −{d}', tw_sub_dn: '已倒下',
  tw_ft: '两个都要打倒。别让倒下的那个被扶起来', tw_ft_new: '两个都打倒才算赢。一个倒下，另一个先愣住 1 回合，再行动 2 次就把她扶起来。先打谁，自己掂量', tw_ft_down: '趁现在打倒剩下的那个。手铐能让扶人的倒数停一回合', tw_ft_swap: '每次装填她们会交换面具，血量不换',
  log_tw_fall: '🎭 「{a}」倒下了！「{b}」愣住 1 回合，之后再行动 {n} 次就把她扶起来', log_tw_up: '🎭 「{b}」把「{a}」扶了起来：{n} HP', log_tw_count: '🎭 离「{a}」被扶起还有 {n} 回合', log_tw_heal: '🎭 哭的眼泪：「笑」回 1 HP', log_tw_swap: '🎭 她们交换了面具', fx_twlaugh: '笑',
  ach_48: '同时谢幕', ad_48: '击败双子，倒下的那个一次都没被扶起来',
  qt_tangle: '缠线', qd_tangle: '剪断指定颜色的线，共 3 轮，后两轮只有上半截有颜色。全对且够快：+1 道具；错 3 根或超时：−1 HP，丢 1 件道具。', qr_tangle_p: '线全断了：+1 道具', qr_tangle_g: '你挣脱了', qr_tangle_f: '被缠住了：−1 HP，{it} 被拿走', qr_tangle_f0: '被缠住了：−1 HP',
  mg_snip: '剪线', qi_snip: '顺着颜色往下找，点虚线以下的那根线', qkb_snip: '按数字键剪对应编号的线', mg_cut_r: '剪红线', mg_cut_b: '剪蓝线',
  tg_candy: '两罐糖', tgd_candy: '轮流拿糖：从一罐里拿任意几颗，或从两罐各拿一样多。拿到最后一颗的赢。你先拿。', tg_candy_go: '点糖果选择要拿的', tg_candy_one: '从一罐拿 {n} 颗', tg_candy_both: '两罐各拿 {n} 颗', tg_candy_bad: '两罐都拿时，数量要一样', tg_candy_take: '拿走', tg_candy_hint: '看破一步', tg_candy_none: '这个局面没有必胜的拿法', tg_candy_them: '她们在商量……', tg_candy_took: '她们拿走 {a} + {b}', tg_candy_yes: '最后一颗是你的', tg_candy_no: '最后一颗被她们拿走了',
  tg_lp_twin: '被拿走 1 件道具，并 −1 HP',
  rl_twobarrel: '双管齐下', rld_twobarrel: '每次装填，你第一次用实弹打中恶魔时，再补 1 点伤害（打双子时补在另一个身上）', rl_snare: '连环套', rld_snare: '用魔镜偷来的道具当回合用掉，恶魔下回合不能用道具', rl_echocan: '回响罐头', rld_echocan: '每次装填，你第一次在同一回合用掉 2 件同种道具时，返还 1 件', rl_cat9: '九命猫', rld_cat9: '每场 1 次，对自己开出会打死你的实弹时，变成空弹',
  tx_two: '第二管补上 {n} 点', tx_snare: '偷来就用：恶魔下回合不能用道具', tx_snare2: '恶魔这回合不能用道具', tx_echocan: '返还 1 件 {it}', tx_cat9: '这一发本来会打死你，变成了空弹'});
Object.assign(TEXT.en, {sub: 'LAST SHELL · v68',
  b_twins: 'The Twins', ep_twins: 'The Act That Cannot Stop', lore_twins: 'Two puppets: one can only laugh, one can only weep. The show has run a hundred years, and whenever one falls the other picks her up. Neither has ever dared look up to see who holds the strings.',
  p_twins: 'Two lives, taking turns; you choose whom to shoot. Laugh: her hits on you deal +1. Weep: on her turn she heals the other 1. When one falls, the other freezes for a turn, then picks her up after 2 more (half HP). Drop both to win',
  mx_twins: 'Double act: when one falls, the other picks her up', en_twins: 'Enrage: they swap masks, and again every load',
  tw_laugh: 'Laugh', tw_weep: 'Weep', tw_r_laugh: 'Hits on you <b>+1</b>', tw_r_weep: 'Her turn: heals the other 1', tw_r_weep1: 'Alone: no healing', tw_cd: 'Down: back in <b>{n}</b> turns', tw_cd1: 'Down: back <b>next turn</b>', tw_next: 'next', tw_now: 'acting',
  tw_shoot: 'Shoot {who}', tw_sub: 'Live −{d}', tw_sub_dn: 'down',
  tw_ft: 'Drop both. Don\'t let the fallen one be picked up', tw_ft_new: 'You win when both are down. When one falls the other freezes for a turn, then picks her up after 2 more. Whom to drop first is up to you', tw_ft_down: 'Drop the other one now. Cuffs hold the count for a turn', tw_ft_swap: 'They swap masks every load; HP stays where it is',
  log_tw_fall: '🎭 "{a}" is down! "{b}" freezes for a turn, then picks her up after {n} more', log_tw_up: '🎭 "{b}" picks up "{a}": {n} HP', log_tw_count: '🎭 {n} turn(s) until "{a}" is back', log_tw_heal: '🎭 Weep\'s tears: "Laugh" heals 1', log_tw_swap: '🎭 They swap masks', fx_twlaugh: 'laugh',
  ach_48: 'Final Curtain', ad_48: 'Beat the Twins without the fallen one ever being picked up',
  qt_tangle: 'Tangle', qd_tangle: 'Cut the colour called, 3 rounds; later only the tops are coloured. Clean and quick: +1 item. 3 wrong or too slow: −1 HP, −1 item.', qr_tangle_p: 'Every string cut: +1 item', qr_tangle_g: 'You broke free', qr_tangle_f: 'Tangled: −1 HP, {it} taken', qr_tangle_f0: 'Tangled: −1 HP',
  mg_snip: 'Snip', qi_snip: 'Follow the colour down and tap that string below the dashed line', qkb_snip: 'Number keys cut the string with that number', mg_cut_r: 'Cut red', mg_cut_b: 'Cut blue',
  tg_candy: 'Two Jars', tgd_candy: 'Take turns: any number of sweets from one jar, or the same number from both. Whoever takes the last one wins. You go first.', tg_candy_go: 'Tap sweets to choose what to take', tg_candy_one: '{n} from one jar', tg_candy_both: '{n} from each jar', tg_candy_bad: 'From both jars it has to be the same number', tg_candy_take: 'Take', tg_candy_hint: 'See a move', tg_candy_none: 'No winning move from here', tg_candy_them: 'They whisper to each other…', tg_candy_took: 'They take {a} + {b}', tg_candy_yes: 'The last one is yours', tg_candy_no: 'They took the last one',
  tg_lp_twin: 'an item taken, and −1 HP',
  rl_twobarrel: 'Double Barrel', rld_twobarrel: 'Each load, your first live shot that hits a demon deals 1 more (against the Twins, to the other one)', rl_snare: 'Chain Snare', rld_snare: 'Use an item stolen with the Mirror the same turn and the demon can\'t use items next turn', rl_echocan: 'Echo Can', rld_echocan: 'Each load, the first time you use 2 of the same item in a turn, get one back', rl_cat9: 'Nine Lives', rld_cat9: 'Once per duel, a live shell that would kill you by your own hand turns blank',
  tx_two: 'second barrel: {n}', tx_snare: 'stolen and used: no demon items next turn', tx_snare2: 'the demon can\'t use items this turn', tx_echocan: '1 {it} comes back', tx_cat9: 'this shell would have killed you: it turns blank'});
Object.assign(TEXT.ja, {sub: 'LAST SHELL · v68',
  b_twins: '双子', ep_twins: '幕の下りない二人芝居', lore_twins: '操り人形が二体。片方は笑うことしか、片方は泣くことしかできない。芝居は百年続き、片方が倒れるともう片方が起こす。糸の先に誰がいるのか、二人とも見上げたことがない。',
  p_twins: '命は二つ、交互に行動し、どちらを撃つかは自分で選ぶ。笑：彼女の弾は+1ダメージ。泣：彼女の番に、もう片方が HP 1回復。片方が倒れると、もう片方は1ターン固まり、その後2回行動すると起こす（HP半分）。二人とも倒せば勝ち',
  mx_twins: '二人芝居：片方が倒れると、もう片方が起こす', en_twins: '暴走：仮面を交換し、以後は装填ごとに交換',
  tw_laugh: '笑', tw_weep: '泣', tw_r_laugh: '命中時 <b>+1</b> ダメージ', tw_r_weep: '彼女の番：相方が HP+1', tw_r_weep1: '一人では回復できない', tw_cd: '倒れた：あと<b>{n}</b>ターンで復帰', tw_cd1: '倒れた：<b>次のターン</b>復帰', tw_next: '次', tw_now: '行動中',
  tw_shoot: '{who}を撃つ', tw_sub: '実弾 −{d}', tw_sub_dn: '倒れている',
  tw_ft: '二人とも倒すこと。倒れた方を起こさせるな', tw_ft_new: '二人とも倒せば勝ち。片方が倒れると、もう片方は1ターン固まり、その後2回行動すると起こす。どちらを先に倒すかは君しだい', tw_ft_down: '今のうちに残りを倒せ。手錠で復帰の数えが1ターン止まる', tw_ft_swap: '装填ごとに仮面を交換する。HP は入れ替わらない',
  log_tw_fall: '🎭 「{a}」が倒れた！「{b}」は1ターン固まり、その後{n}回行動すると起こす', log_tw_up: '🎭 「{b}」が「{a}」を起こした：HP {n}', log_tw_count: '🎭 「{a}」の復帰まであと{n}ターン', log_tw_heal: '🎭 泣の涙：「笑」が HP 1回復', log_tw_swap: '🎭 仮面を交換した', fx_twlaugh: '笑',
  ach_48: '同時に幕', ad_48: '倒れた方を一度も起こされずに双子を倒す',
  qt_tangle: '絡み糸', qd_tangle: '指定色の糸を切る。全3回、後の2回は上だけ色つき。完璧で速ければアイテム+1。3本ミスか時間切れで HP−1、アイテム−1。', qr_tangle_p: '糸をすべて切った：アイテム+1', qr_tangle_g: '振りほどいた', qr_tangle_f: '絡まった：HP−1、{it}を奪われた', qr_tangle_f0: '絡まった：HP−1',
  mg_snip: '糸切り', qi_snip: '色を下へたどり、点線より下でその糸をタップ', qkb_snip: '数字キーでその番号の糸を切る', mg_cut_r: '赤を切れ', mg_cut_b: '青を切れ',
  tg_candy: '二つの飴びん', tgd_candy: '交互に飴を取る。片方のびんから好きな数、または両方から同じ数。最後の1個を取った方の勝ち。先手はあなた。', tg_candy_go: '飴をタップして取る分を選ぶ', tg_candy_one: '片方から{n}個', tg_candy_both: '両方から{n}個ずつ', tg_candy_bad: '両方から取るなら同じ数で', tg_candy_take: '取る', tg_candy_hint: '一手見抜く', tg_candy_none: 'この形に必勝手はない', tg_candy_them: '二人が相談している……', tg_candy_took: '二人は {a} + {b} 個取った', tg_candy_yes: '最後の1個はあなたのもの', tg_candy_no: '最後の1個を取られた',
  tg_lp_twin: 'アイテムを1個奪われ、HP−1',
  rl_twobarrel: '二連銃身', rld_twobarrel: '各装填で初めて実弾を悪魔に当てたとき、さらに1ダメージ（双子にはもう片方へ）', rl_snare: '連環の罠', rld_snare: '魔鏡で盗んだアイテムをそのターンに使うと、悪魔は次のターンアイテム不可', rl_echocan: 'こだま缶', rld_echocan: '各装填で初めて、1ターンに同じアイテムを2個使うと1個戻る', rl_cat9: '九つの命', rld_cat9: '1戦に1回、自分を撃って死ぬはずの実弾が空砲になる',
  tx_two: '二本目の銃身：{n}', tx_snare: '盗んですぐ使用：悪魔は次のターンアイテム不可', tx_snare2: 'このターン悪魔はアイテム不可', tx_echocan: '{it}が1個戻った', tx_cat9: '死ぬはずの弾が空砲になった'});
/* two voices in one line: 笑／哭 ; sib = one has just fallen, up = she has been picked up again */
TAUNT.zh.twins = {
  intro: ['笑：客人！终于来客人了！哭：……别走好吗。', '笑：猜猜谁先倒？哭：不管谁倒，都会起来的。', '哭：对不起。笑：她还没动手就先道歉！'], sib: ['活着的那个：起来，戏还没完。', '活着的那个：快起来，该你说词了。'], up: ['笑：看，她又站起来啦！哭：……好累。', '哭：我以为这次可以休息了。', '笑：掌声！'],
  hurt: ['笑：哈哈，打中啦！哭：好疼……', '哭：为什么是我……', '笑：再来，再来！'], hit: ['笑：正中！哭：……你流血了。', '哭：对不起，对不起。笑：不用道歉！'], dodge: ['笑：没响！哭：吓死我了。', '哭：我还以为要结束了。'],
  miss: ['笑：没打着！哭：……谢谢你。', '笑：你瞄的是她还是我？'], youBlank: ['笑：好胆量！', '哭：别对自己这样……'], item: ['笑：礼物？给我的？哭：不是给你的。', '哭：他又在翻东西了。'], enrage: ['笑：换我哭了！哭：换我笑了！', '哭：把你的脸给我。笑：给你！'],
  lowYou: ['哭：他快不行了。笑：那就快一点！', '笑：最后一幕啦！'], overtime: ['笑：加演！哭：又要加演……', '哭：灯都快灭了。'], die: ['笑：谢……幕。哭：终于可以……不演了。', '哭：线……断了。笑：真好。'], win: ['笑：鞠躬！哭：……下一位。', '哭：你也留下来，陪我们演吧。'],
  bossItem: ['笑：你递给我！哭：给。', '哭：我们只有一只手能拿……'], deal: ['笑：签签签！哭：别签……', '哭：我们当年也签过。'], idle: ['笑：他睡着了？哭：小声点。', '哭：可以就这样坐着，不打吗。'], bossLow: ['哭：我站不住了。笑：靠着我。', '笑：别哭，别哭。'],
  qpre: ['笑：抓住他的手！哭：……抓住了。', '哭：别动，会更疼。'], qwin: ['笑：缠好啦！哭：对不起……', '笑：你也是木偶啦！'], qlose: ['笑：我的线！哭：他剪断了……', '哭：……你好快。'],
  tbl: ['笑：吃糖！哭：最后一颗要留给我。', '哭：一人一罐，说好的。'], tblwin: ['笑：最后一颗！哭：……其实我不爱吃糖。'], tbllose: ['笑：他作弊！哭：他只是会算。'], tblno: ['哭：他不想跟我们玩。']};
TAUNT.en.twins = {
  intro: ['Laugh: A guest! At last, a guest! Weep: …Please don\'t go.', 'Laugh: Guess who falls first? Weep: Whoever it is, she gets up again.', 'Weep: I\'m sorry. Laugh: She\'s apologising already!'], sib: ['The one still standing: Get up. The show isn\'t over.', 'The one still standing: Quick, up. It is your line.'], up: ['Laugh: Look, she\'s up again! Weep: …So tired.', 'Weep: I thought I could rest this time.', 'Laugh: Applause!'],
  hurt: ['Laugh: Ha, a hit! Weep: It hurts…', 'Weep: Why me…', 'Laugh: Again, again!'], hit: ['Laugh: Bullseye! Weep: …You\'re bleeding.', 'Weep: Sorry, sorry. Laugh: Don\'t be!'], dodge: ['Laugh: Not a sound! Weep: That scared me.', 'Weep: I thought it was over.'],
  miss: ['Laugh: Missed! Weep: …Thank you.', 'Laugh: Was that for her or for me?'], youBlank: ['Laugh: What nerve!', 'Weep: Don\'t do that to yourself…'], item: ['Laugh: A present? For me? Weep: Not for you.', 'Weep: Rummaging again.'], enrage: ['Laugh: My turn to weep! Weep: My turn to laugh!', 'Weep: Give me your face. Laugh: Here!'],
  lowYou: ['Weep: He won\'t last. Laugh: Then hurry!', 'Laugh: Final scene!'], overtime: ['Laugh: Encore! Weep: Another encore…', 'Weep: The lights are going.'], die: ['Laugh: And… curtain. Weep: No more shows… at last.', 'Weep: The strings… Laugh: How nice.'], win: ['Laugh: Take a bow! Weep: …Next, please.', 'Weep: Stay and play with us.'],
  bossItem: ['Laugh: Hand it over! Weep: Here.', 'Weep: We only have the one hand for it…'], deal: ['Laugh: Sign, sign! Weep: Don\'t…', 'Weep: We signed once, too.'], idle: ['Laugh: Is he asleep? Weep: Hush.', 'Weep: Could we just sit here?'], bossLow: ['Weep: I can\'t stand. Laugh: Lean on me.', 'Laugh: Don\'t cry, don\'t cry.'],
  qpre: ['Laugh: Get his hands! Weep: …Got them.', 'Weep: Hold still, it hurts less.'], qwin: ['Laugh: All tied up! Weep: Sorry…', 'Laugh: Now you\'re a puppet too!'], qlose: ['Laugh: My strings! Weep: He cut them…', 'Weep: …You\'re quick.'],
  tbl: ['Laugh: Sweets! Weep: Save me the last one.', 'Weep: A jar each, you promised.'], tblwin: ['Laugh: The last one! Weep: …I don\'t even like sweets.'], tbllose: ['Laugh: Cheater! Weep: He can just count.'], tblno: ['Weep: He doesn\'t want to play with us.']};
TAUNT.ja.twins = {
  intro: ['笑：お客さん！やっと来た！泣：……帰らないで。', '笑：どっちが先に倒れるでしょう？泣：どっちでも、また起きるよ。', '泣：ごめんなさい。笑：もう謝ってる！'], sib: ['残った方：起きて。まだ幕は下りてない。', '残った方：早く起きて。次はあなたの台詞。'], up: ['笑：ほら、また立った！泣：……疲れた。', '泣：今度こそ休めると思ったのに。', '笑：拍手！'],
  hurt: ['笑：あはは、当たった！泣：痛い……', '泣：どうして私……', '笑：もう一回！'], hit: ['笑：命中！泣：……血が出てる。', '泣：ごめん、ごめん。笑：謝らなくていいの！'], dodge: ['笑：鳴らない！泣：怖かった。', '泣：終わるかと思った。'],
  miss: ['笑：はずれ！泣：……ありがとう。', '笑：今の、私？それとも彼女？'], youBlank: ['笑：いい度胸！', '泣：自分にそんなことしないで……'], item: ['笑：プレゼント？私に？泣：違うよ。', '泣：また何か探してる。'], enrage: ['笑：今度は私が泣く番！泣：私が笑う番！', '泣：あなたの顔をちょうだい。笑：どうぞ！'],
  lowYou: ['泣：もうもたない。笑：じゃあ急ごう！', '笑：最後の場面！'], overtime: ['笑：アンコール！泣：また……', '泣：明かりが消えそう。'], die: ['笑：これにて……幕。泣：やっと……終われる。', '泣：糸が……切れた。笑：よかったね。'], win: ['笑：お辞儀！泣：……次の方。', '泣：ここに残って、一緒に演じて。'],
  bossItem: ['笑：それ取って！泣：はい。', '泣：持てる手は一つだけ……'], deal: ['笑：サイン、サイン！泣：しないで……', '泣：私たちも昔した。'], idle: ['笑：寝ちゃった？泣：静かに。', '泣：このまま座ってるだけじゃだめ？'], bossLow: ['泣：立てない。笑：寄りかかって。', '笑：泣かないで。'],
  qpre: ['笑：手をつかまえて！泣：……つかまえた。', '泣：動くともっと痛いよ。'], qwin: ['笑：ぐるぐる巻き！泣：ごめん……', '笑：これであなたも人形！'], qlose: ['笑：私の糸が！泣：切られた……', '泣：……速いね。'],
  tbl: ['笑：飴だよ！泣：最後の一つは私にね。', '泣：一人一びん、約束だよ。'], tblwin: ['笑：最後の一つ！泣：……本当は飴、好きじゃない。'], tbllose: ['笑：ずるい！泣：計算しただけだよ。'], tblno: ['泣：遊んでくれないんだって。']};
VOICE.twins = {f: 240, ty: 'triangle', v: 0.16, jit: 0.4, pitch: 1.4, rate: 1.05};
(() => {
  const sw = (L, a, b) => { for (const k of Object.keys(TEXT[L])) { const v = TEXT[L][k]; if (Array.isArray(v)) TEXT[L][k] = v.map(x => typeof x === 'string' ? x.replace(a, b) : x); } };
  sw('zh', '告解神父、爬行者中随机抽', '告解神父、爬行者、双子中随机抽'); sw('en', 'Collector, Confessor and Crawler at random', 'Collector, Confessor, Crawler and Twins at random'); sw('ja', '告解神父、這い寄る者から', '告解神父、這い寄る者、双子から');
  sw('zh', '爬行者走廊（只有你有枪，别让它爬到面前）', '爬行者走廊（只有你有枪，别让它爬到面前）、双子双簧（一个倒下，另一个会扶她起来）');
})();
