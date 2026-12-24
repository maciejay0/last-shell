/* ---------- v79 text: any demon on any stage ---------- */
Object.assign(TEXT.zh, {sub: 'LAST SHELL · v79', lb_stage14: '第 1–5 关随机', tr_lead: '单独打这一只。不影响存档、战绩、成就和图鉴。', run_clear_d: '第五只恶魔也倒下了。门开了。', pale_lose_d: '你打败了五只恶魔，却没能走出最后一道门。战役仍记为通关。', route_final: '最后一只：{b}',
  setup_camp_d: '5 关连战，每一关的恶魔都随机抽，不重复。选好难度和要开的系统后挑天赋。',
  rb_final: '第 1–5 关的恶魔全部随机，同一局不重复；路线页会提前显示第 5 关是谁。',
  diffd_normal: '推荐：你 10 HP，恶魔 4→12 HP；关间回复 4，恶魔从第 2 关开始算牌', diffd_hard: '你 8 HP，恶魔 4→12 HP；恶魔从第 1 关就算牌，后两关拿的道具更多'});
Object.assign(TEXT.en, {sub: 'LAST SHELL · v79', lb_stage14: 'Stages 1–5 random', tr_lead: 'Fight just this one. Your save, record, achievements and codex stay as they are.', run_clear_d: 'The fifth demon is down. The door opens.', pale_lose_d: 'You beat five demons but never made it through the last door. The campaign still counts as cleared.', route_final: 'The last one: {b}',
  setup_camp_d: 'Five duels in a row, every demon drawn at random, none twice. Pick a difficulty and the systems you want, then a talent.',
  rb_final: 'The demons of all five stages are random, none twice in a run; the route screen shows who waits at stage 5.',
  diffd_normal: 'Recommended: you 10 HP, demons 4→12 HP; +4 HP between stages, demons count shells from stage 2', diffd_hard: 'You 8 HP, demons 4→12 HP; demons count shells from stage 1 and draw more items in the last two stages'});
Object.assign(TEXT.ja, {sub: 'LAST SHELL · v79', lb_stage14: 'ステージ1〜5でランダム', tr_lead: 'この悪魔とだけ戦う。セーブ、戦績、実績、図鑑には影響しない。', run_clear_d: '五体目の悪魔も倒れた。扉が開く。', pale_lose_d: '五体の悪魔を倒したが、最後の扉は抜けられなかった。キャンペーンはクリア扱い。', route_final: '最後の相手：{b}',
  setup_camp_d: '5連戦。どのステージの悪魔もランダムで、同じ悪魔は出ない。難易度と使うシステムを選んだら才能を選ぶ。',
  rb_final: 'ステージ1〜5の悪魔はすべてランダム（1ランで重複なし）。ステージ5の相手はルート画面で分かる。',
  diffd_normal: 'おすすめ：あなた 10 HP、悪魔 4→12 HP。ステージ間で HP+4、悪魔はステージ2から弾を数える', diffd_hard: 'あなた 8 HP、悪魔 4→12 HP。悪魔はステージ1から弾を数え、最後の2ステージではアイテムが増える'});
(() => {
  const BOSS_IDS_V79 = ['butcher', 'gambler', 'doctor', 'tactician', 'digger', 'collector', 'priest', 'crawler', 'twins', 'glutton', 'weigher', 'writer', 'dealer', 'mimic'];
  const all = L => BOSS_IDS_V79.map(b => TEXT[L]['b_' + b].replace(/^The /, '')).join(L === 'en' ? ', ' : '、');
  const R = {zh: () => [/第 1–4 关从[^；]*；第 5 关是.*?显示）。/, `第 1–5 关的恶魔都从${all('zh')}里随机抽，同一局不重复；第 5 关是谁，路线页会提前显示。`],
    en: () => [/stages 1–4 draw 4 of .*? at random; stage 5 is .*?which\)\./, `each one draws its demon at random from ${all('en')}, none twice in a run; the route screen shows who waits at stage 5.`],
    ja: () => [/ステージ1〜4は.*?ランダムに4体。ステージ5は.*?分かる）。/, `ステージ1〜5の悪魔は${all('ja')}からランダムに抽選され、1ランで重複しない。ステージ5の相手はルート画面で分かる。`]};
  for (const L in R) { const a = TEXT[L].rb_basic, [x, y] = R[L](); if (Array.isArray(a)) { if (!x.test(a[0])) console.warn('v79 text', L); a[0] = a[0].replace(x, y); } }
})();
