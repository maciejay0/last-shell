/* ---------- v70 text: smaller Confessor panel, whom to shoot, the torch, the shell game ---------- */
Object.assign(TEXT.zh, {sub: 'LAST SHELL · v70',
  pz_at1: '{a} 是实弹', pz_at0: '{a} 是空弹', pz_eq: '{a} 和 {b} 一样', pz_ne: '{a} 和 {b} 不同', pz_first: '前 {a} 发 {n} 实', pz_last: '后 {a} 发 {n} 实', pz_first0: '前 {a} 发全空', pz_firstA: '前 {a} 发全实', pz_last0: '后 {a} 发全空', pz_lastA: '后 {a} 发全实', pz_adj1: '有实弹相邻', pz_adj0: '实弹不相邻', pz_fl: '首发实弹在 {a}',
  ps_ask: '哪句是真的？', ps_left: '还能等 {n} 发', ps_left1: '最后 1 发的机会', ps_help: '规则', ps_go2: '就指认这句', ps_ft_new: '只有一句是真的。点一下选中，再点一下指认：对，他 −1 HP，下回合不能用道具；错，你 −1 HP 并交出回合。弹舱打掉一半多还没指认，他会回血。数字是装填时的第几发。', en_priest: '暴走：改口，之后每次说三句',
  tx_tw_fall: '「{a}」倒下了', en_twins: '暴走：之后每次装填互换面具', tw_shoot_any: '对双子开枪', tw_sub_any: '点了再选打谁', tw_q: '这次打谁？', tw_q_no: '先不打', tw_q_down: '实弹能打倒她',
  p_twins: '两条命，轮流行动，开枪时问你打谁。笑：打中你 +1 伤害。哭：每次行动给另一个回 1 HP。一个倒下，另一个愣 1 回合，再行动 2 次就把她扶起（半血）。都倒下才赢',
  qt_grab: '灯灭了', qd_grab: '灯灭了，你只有手电。被照到的会往后缩，没照到的一直爬过来。一次都没被抓到：不掉血；1–2 次：−2 HP；3 次：−3 HP。', mg_torch: '手电', qi_torch: '拖动转手电，看眼睛的反光找它们。不动的那双是空皮', qkb_torch: '← → 或 A D 转动', mg_torch_in: '别让它们爬过虚线',
  tgd_cups: '记住药瓶在哪个杯子下。瘟医越换越快，有时三个一起转，还会做假动作。'});
Object.assign(TEXT.en, {sub: 'LAST SHELL · v70',
  pz_at1: '{a} is live', pz_at0: '{a} is blank', pz_eq: '{a} = {b}', pz_ne: '{a} ≠ {b}', pz_first: 'First {a}: {n} live', pz_last: 'Last {a}: {n} live', pz_first0: 'First {a} blank', pz_firstA: 'First {a} live', pz_last0: 'Last {a} blank', pz_lastA: 'Last {a} live', pz_adj1: 'Lives touch', pz_adj0: 'No lives touch', pz_fl: 'First live: {a}',
  ps_ask: 'Which one is true?', ps_left: '{n} shots left', ps_left1: 'last chance', ps_help: 'Rules', ps_go2: 'Name it', ps_ft_new: 'Only one is true. Tap to pick, tap again to name it: right, he loses 1 HP and can\'t use items next turn; wrong, you lose 1 HP and the turn. Not named by the time over half the load is gone, he heals. Numbers are the order as loaded.', en_priest: 'Enrage: recants, then three claims every load',
  tx_tw_fall: '"{a}" is down', en_twins: 'Enrage: they swap masks every load', tw_shoot_any: 'Shoot the Twins', tw_sub_any: 'then pick which one', tw_q: 'Which one this time?', tw_q_no: 'Not yet', tw_q_down: 'A live shell drops her',
  p_twins: 'Two lives, taking turns; you are asked whom to shoot. Laugh: hits you for +1. Weep: heals the other 1 on her turn. One falls: the other freezes a turn, then after 2 more picks her up (half HP). Drop both to win',
  qt_grab: 'Lights Out', qd_grab: 'What your torch lights shrinks back; the rest crawls on. Never caught: no damage; 1–2 times: −2 HP; 3: −3 HP.', mg_torch: 'Torch', qi_torch: 'Drag to turn the torch; find them by the glint of their eyes. The pair that never moves is an empty skin', qkb_torch: '← → or A D to turn', mg_torch_in: 'Keep them off the dashed line',
  tgd_cups: 'Remember which cup hides the vial. The Doctor gets faster and faster, sometimes moves all three at once, and feints.'});
Object.assign(TEXT.ja, {sub: 'LAST SHELL · v70',
  pz_at1: '{a}は実弾', pz_at0: '{a}は空砲', pz_eq: '{a}と{b}は同じ', pz_ne: '{a}と{b}は違う', pz_first: '前{a}発に実{n}', pz_last: '後{a}発に実{n}', pz_first0: '前{a}発は全部空', pz_firstA: '前{a}発は全部実', pz_last0: '後{a}発は全部空', pz_lastA: '後{a}発は全部実', pz_adj1: '実弾が隣り合う', pz_adj0: '実弾は離れてる', pz_fl: '最初の実弾は{a}',
  ps_ask: '本当はどっち？', ps_left: 'あと{n}発', ps_left1: '最後の1発', ps_help: 'ルール', ps_go2: 'これを指名', ps_ft_new: '本当は一つだけ。タップで選び、もう一度で指名。正解：神父 HP−1、次のターンはアイテム不可。不正解：自分 HP−1でターンを渡す。半分を超えて撃つまでに指名しないと神父が回復する。数字は装填時の順番。', en_priest: '暴走：言い直し、以後は毎回三言',
  tx_tw_fall: '「{a}」が倒れた', en_twins: '暴走：装填ごとに仮面を交換', tw_shoot_any: '双子を撃つ', tw_sub_any: '押してから相手を選ぶ', tw_q: '今回はどっちを撃つ？', tw_q_no: 'やめておく', tw_q_down: '実弾で倒せる',
  p_twins: '命は二つ、交互に行動。撃つ相手はそのつど選ぶ。笑：命中時+1ダメージ。泣：自分の番に相方を HP 1回復。片方が倒れると、もう片方は1ターン固まり、あと2回行動すると起こす（HP半分）。両方倒せば勝ち',
  qt_grab: '消灯', qd_grab: '頼りは懐中電灯だけ。照らされた奴は縮み、照らさない奴は這ってくる。無傷ならダメージなし、1〜2回で HP−2、3回で HP−3。', mg_torch: '懐中電灯', qi_torch: 'ドラッグで向きを変え、目の光を頼りに探す。動かない目は抜け殻', qkb_torch: '← → か A D で回す', mg_torch_in: '点線を越えさせるな',
  tgd_cups: '薬瓶のカップを覚えよう。ペスト医師はどんどん速くなり、三つ同時に回したり、フェイントもかける。'});
