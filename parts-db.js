/* =========================================================================
   BUYBLADE - 拡張パーツデータベース (parts-db.js)
   ブレード: 300種 / ラチェット: 300種 / ビット: 300種 / ランチャー: 300種
   ========================================================================= */

(function () {
  const TYPES = ['attack', 'defense', 'stamina', 'balance'];
  const RARITIES = ['N', 'R', 'SR', 'SSR', 'UR'];
  const PALETTES = [
    { color: 0x0ea5e9, accent: 0x7dd3fc },
    { color: 0xea580c, accent: 0xfdba74 },
    { color: 0x2563eb, accent: 0x93c5fd },
    { color: 0x16a34a, accent: 0x86efac },
    { color: 0xdc2626, accent: 0xfbbf24 },
    { color: 0xca8a04, accent: 0xfef08a },
    { color: 0x0284c7, accent: 0xbae6fd },
    { color: 0xbe123c, accent: 0xfda4af },
    { color: 0x7c3aed, accent: 0xddd6fe },
    { color: 0x0d9488, accent: 0x99f6e4 },
    { color: 0x334155, accent: 0xcbd5e1 },
    { color: 0xd97706, accent: 0xfde68a }
  ];

  const BLADE_PREFIXES = [
    'ブレイブ', 'ファング', 'イージス', 'クロノス', 'ヴァルキリー', 'ヘルズ',
    'ドラグーン', 'タイタン', 'ゼファー', 'ヴォルト', 'クリムゾン', 'フォートレス',
    'アビス', 'ソラリス', 'ルミナス', 'ブリッツ', 'グラビティ', 'フェニックス',
    'サイクロン', 'ミラージュ', 'メテオ', 'カオス', 'レジェンド', 'エクリプス'
  ];
  const BLADE_SUFFIXES = [
    'エッジ', 'ウィング', 'シールド', 'スラッシュ', 'クラッシャー', 'コア',
    'リング', 'ホーン', 'クロウ', 'ブレイカー', 'スピア', 'ノヴァ',
    'テイル', 'ガード', 'ストライカー', 'ダイバー'
  ];
  const BLADE_STYLES = ['twin_slash', 'shield_wall', 'aero_ring', 'fang_4', 'brave_3', 'dragon_6', 'scythe_ring'];

  const RATCHET_LUGS = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12];
  const RATCHET_HEIGHTS = [18, 20, 24, 28, 30, 35, 40, 45, 50, 60, 70, 80];

  const BIT_CODES = ['F', 'R', 'LF', 'GF', 'A', 'N', 'HN', 'DB', 'B', 'O', 'GB', 'T', 'P', 'BF', 'BS', 'BO'];
  const BIT_NAMES = [
    'フラット', 'ラッシュ', 'ローフラット', 'ギヤフラット', 'アクセル', 'ニードル',
    'ハイニードル', 'ディスクボール', 'ボール', 'オーブ', 'ギヤボール', 'テーパー',
    'ポイント', 'バランスフラット', 'スパイク', 'オーブエッジ'
  ];
  const TIP_TYPES = ['flat', 'taper', 'needle', 'ball', 'rush', 'gear_flat'];

  const LAUNCHER_PREFIXES = [
    'ワインダー', 'シューター', 'ストリング', 'ギヤ', 'グリップ', 'クランク',
    'パルス', 'ターボ', 'マグナム', 'ゼロ', 'ハイパー', 'ソニック'
  ];
  const LAUNCHER_STYLES = ['winder', 'light', 'string', 'gear', 'grip', 'crank'];

  function pickRarity(index) {
    if (index < 60) return 'N';
    if (index < 135) return 'R';
    if (index < 205) return 'SR';
    if (index < 265) return 'SSR';
    return 'UR';
  }

  function rarityBonus(rarity) {
    switch (rarity) {
      case 'UR': return 14;
      case 'SSR': return 10;
      case 'SR': return 6;
      case 'R': return 3;
      default: return 0;
    }
  }

  function rarityPrice(rarity, index) {
    const base = { N: 150, R: 320, SR: 680, SSR: 1250, UR: 2200 }[rarity] || 150;
    return base + ((index * 17) % 240);
  }

  function makeBlades(count = 300) {
    const list = [
      {
        id: 'b_proto',
        name: 'プロトセイバー',
        type: 'balance',
        rarity: 'N',
        price: 0,
        atk: 12,
        def: 13,
        sta: 14,
        burstRes: 18,
        weight: 1.0,
        balance: 0.82,
        sharpness: 0.45,
        speed: 1.25,
        color: 0x0ea5e9,
        accent: 0x7dd3fc,
        bladeStyle: 'twin_slash'
      },
      {
        id: 'b_iron_edge',
        name: 'アイアンエッジ',
        type: 'attack',
        rarity: 'N',
        price: 180,
        atk: 15,
        def: 10,
        sta: 12,
        burstRes: 16,
        weight: 1.05,
        balance: 0.68,
        sharpness: 0.72,
        speed: 1.45,
        color: 0xea580c,
        accent: 0xfdba74,
        bladeStyle: 'twin_slash'
      },
      {
        id: 'b_guard_disc',
        name: 'ガードディスク',
        type: 'defense',
        rarity: 'N',
        price: 180,
        atk: 9,
        def: 17,
        sta: 13,
        burstRes: 20,
        weight: 1.25,
        balance: 0.88,
        sharpness: 0.30,
        speed: 1.05,
        color: 0x2563eb,
        accent: 0x93c5fd,
        bladeStyle: 'shield_wall'
      },
      {
        id: 'b_wind_ring',
        name: 'ウインドリング',
        type: 'stamina',
        rarity: 'N',
        price: 180,
        atk: 9,
        def: 12,
        sta: 18,
        burstRes: 18,
        weight: 0.92,
        balance: 0.90,
        sharpness: 0.35,
        speed: 1.30,
        color: 0x16a34a,
        accent: 0x86efac,
        bladeStyle: 'aero_ring'
      }
    ];

    for (let i = list.length; i < count; i++) {
      const type = TYPES[i % TYPES.length];
      const rarity = pickRarity(i);
      const bonus = rarityBonus(rarity);
      const pal = PALETTES[i % PALETTES.length];
      const pre = BLADE_PREFIXES[(i * 7) % BLADE_PREFIXES.length];
      const suf = BLADE_SUFFIXES[(i * 5) % BLADE_SUFFIXES.length];
      const mod = (i % 9) + 1;

      const atk = (type === 'attack' ? 15 : type === 'balance' ? 12 : 9) + bonus + (i % 5);
      const def = (type === 'defense' ? 16 : type === 'balance' ? 12 : 10) + bonus + ((i + 2) % 5);
      const sta = (type === 'stamina' ? 17 : type === 'balance' ? 13 : 11) + bonus + ((i + 4) % 5);
      const burstRes = 16 + Math.floor(bonus * 0.7) + (i % 6);

      list.push({
        id: `b_gen_${String(i + 1).padStart(3, '0')}`,
        name: `${pre}${suf} #${i + 1}`,
        type,
        rarity,
        price: rarityPrice(rarity, i),
        atk,
        def,
        sta,
        burstRes,
        weight: Number((0.88 + ((i * 13) % 75) * 0.01).toFixed(2)),
        balance: Number((0.64 + ((i * 11) % 32) * 0.01).toFixed(2)),
        sharpness: Number((0.20 + ((i * 19) % 78) * 0.01).toFixed(2)),
        speed: Number((0.95 + ((i * 7) % 95) * 0.01).toFixed(2)),
        color: pal.color,
        accent: pal.accent,
        bladeStyle: BLADE_STYLES[(i + mod) % BLADE_STYLES.length]
      });
    }

    return list.slice(0, count);
  }

  function makeRatchets(count = 300) {
    const list = [
      {
        id: 'r_360',
        name: '3-60 (3爪低重心)',
        type: 'balance',
        rarity: 'N',
        price: 0,
        atk: 11,
        def: 12,
        sta: 14,
        burstRes: 19,
        weight: 1.0,
        balance: 0.85,
        height: 0.20,
        radius: 0.56,
        lugs: 3,
        color: 0x64748b
      },
      {
        id: 'r_260',
        name: '2-60 (2爪アタック低)',
        type: 'attack',
        rarity: 'N',
        price: 160,
        atk: 14,
        def: 10,
        sta: 12,
        burstRes: 16,
        weight: 0.98,
        balance: 0.72,
        height: 0.19,
        radius: 0.55,
        lugs: 2,
        color: 0xef4444
      },
      {
        id: 'r_470',
        name: '4-70 (4爪ミドル)',
        type: 'balance',
        rarity: 'N',
        price: 170,
        atk: 11,
        def: 13,
        sta: 14,
        burstRes: 18,
        weight: 1.04,
        balance: 0.84,
        height: 0.24,
        radius: 0.56,
        lugs: 4,
        color: 0x0284c7
      },
      {
        id: 'r_560',
        name: '5-60 (5爪ヘビー低)',
        type: 'defense',
        rarity: 'N',
        price: 180,
        atk: 10,
        def: 16,
        sta: 13,
        burstRes: 20,
        weight: 1.15,
        balance: 0.88,
        height: 0.20,
        radius: 0.59,
        lugs: 5,
        color: 0x2563eb
      }
    ];

    for (let i = list.length; i < count; i++) {
      const lugs = RATCHET_LUGS[i % RATCHET_LUGS.length];
      const hCode = RATCHET_HEIGHTS[(i * 3) % RATCHET_HEIGHTS.length];
      const type = TYPES[i % TYPES.length];
      const rarity = pickRarity(i);
      const bonus = rarityBonus(rarity);
      const pal = PALETTES[i % PALETTES.length];

      const atk = (type === 'attack' ? 14 : type === 'balance' ? 11 : 9) + bonus + (i % 5);
      const def = (type === 'defense' ? 15 : type === 'balance' ? 12 : 10) + bonus + ((i + 1) % 5);
      const sta = (type === 'stamina' ? 16 : type === 'balance' ? 13 : 11) + bonus + ((i + 3) % 5);
      const burstRes = 16 + Math.floor(bonus * 0.7) + (i % 6);

      list.push({
        id: `r_gen_${String(i + 1).padStart(3, '0')}`,
        name: `${lugs}-${hCode} (${lugs}爪#${i + 1})`,
        type,
        rarity,
        price: rarityPrice(rarity, i),
        atk,
        def,
        sta,
        burstRes,
        weight: Number((0.92 + ((i * 9) % 52) * 0.01).toFixed(2)),
        balance: Number((0.65 + ((i * 7) % 31) * 0.01).toFixed(2)),
        height: Number((0.18 + (hCode / 80) * 0.16).toFixed(2)),
        radius: Number((0.50 + ((i * 5) % 14) * 0.01).toFixed(2)),
        lugs,
        color: pal.color
      });
    }

    return list.slice(0, count);
  }

  function makeBits(count = 300) {
    const list = [
      {
        id: 't_flat',
        name: 'F (太フラット軸)',
        type: 'attack',
        rarity: 'N',
        price: 0,
        atk: 14,
        def: 10,
        sta: 12,
        burstRes: 18,
        weight: 1.0,
        balance: 0.78,
        sharpness: 0.40,
        speed: 1.55,
        gearBoost: 1.80,
        friction: 0.014,
        color: 0x0284c7,
        tipType: 'flat'
      },
      {
        id: 't_normal_bal',
        name: 'BF (バランスフラット軸)',
        type: 'balance',
        rarity: 'N',
        price: 160,
        atk: 12,
        def: 12,
        sta: 14,
        burstRes: 18,
        weight: 1.02,
        balance: 0.86,
        sharpness: 0.45,
        speed: 1.38,
        gearBoost: 1.65,
        friction: 0.011,
        color: 0x7c3aed,
        tipType: 'taper'
      },
      {
        id: 't_basic_def',
        name: 'BS (ベーシックスパイク)',
        type: 'defense',
        rarity: 'N',
        price: 160,
        atk: 9,
        def: 16,
        sta: 14,
        burstRes: 19,
        weight: 1.12,
        balance: 0.88,
        sharpness: 0.70,
        speed: 1.10,
        gearBoost: 1.40,
        friction: 0.009,
        color: 0x4f46e5,
        tipType: 'needle'
      },
      {
        id: 't_basic_sta',
        name: 'BO (ベーシックオーブ)',
        type: 'stamina',
        rarity: 'N',
        price: 160,
        atk: 9,
        def: 12,
        sta: 18,
        burstRes: 18,
        weight: 0.95,
        balance: 0.90,
        sharpness: 0.20,
        speed: 1.15,
        gearBoost: 1.45,
        friction: 0.006,
        color: 0x16a34a,
        tipType: 'ball'
      }
    ];

    for (let i = list.length; i < count; i++) {
      const code = BIT_CODES[i % BIT_CODES.length];
      const bName = BIT_NAMES[i % BIT_NAMES.length];
      const type = TYPES[i % TYPES.length];
      const rarity = pickRarity(i);
      const bonus = rarityBonus(rarity);
      const pal = PALETTES[i % PALETTES.length];

      const atk = (type === 'attack' ? 15 : type === 'balance' ? 12 : 9) + bonus + (i % 5);
      const def = (type === 'defense' ? 16 : type === 'balance' ? 12 : 10) + bonus + ((i + 2) % 5);
      const sta = (type === 'stamina' ? 17 : type === 'balance' ? 13 : 11) + bonus + ((i + 1) % 5);
      const burstRes = 17 + Math.floor(bonus * 0.65) + (i % 5);

      list.push({
        id: `t_gen_${String(i + 1).padStart(3, '0')}`,
        name: `${code}-${i + 1} (${bName}軸)`,
        type,
        rarity,
        price: rarityPrice(rarity, i),
        atk,
        def,
        sta,
        burstRes,
        weight: Number((0.90 + ((i * 6) % 42) * 0.01).toFixed(2)),
        balance: Number((0.72 + ((i * 5) % 24) * 0.01).toFixed(2)),
        sharpness: Number((0.15 + ((i * 11) % 75) * 0.01).toFixed(2)),
        speed: Number((1.00 + ((i * 8) % 95) * 0.01).toFixed(2)),
        gearBoost: Number((1.25 + ((i * 9) % 110) * 0.01).toFixed(2)),
        friction: Number((0.005 + ((i * 3) % 12) * 0.001).toFixed(3)),
        color: pal.color,
        tipType: TIP_TYPES[i % TIP_TYPES.length]
      });
    }

    return list.slice(0, count);
  }

  function makeLaunchers(count = 300) {
    const list = [
      {
        id: 'l_std_winder',
        name: 'スタンダードワインダー',
        type: 'balance',
        rarity: 'N',
        price: 0,
        desc: '基本のワインダーランチャー。初速と回転のバランスが良い。',
        launchSpeedMult: 1.0,
        spinPowerMult: 1.0,
        stabilityBonus: 0.0,
        critBonus: 0.0,
        color: 0x0284c7,
        style: 'winder',
        unlocked: true
      },
      {
        id: 'l_light_shooter',
        name: 'ライトシューター',
        type: 'stamina',
        rarity: 'N',
        price: 200,
        desc: '軽い引きでも初速が出やすい軽量ランチャー。素早い先制攻撃向き。',
        launchSpeedMult: 1.18,
        spinPowerMult: 0.95,
        stabilityBonus: 0.05,
        critBonus: 0.02,
        color: 0x16a34a,
        style: 'light',
        unlocked: false
      },
      {
        id: 'l_string_pro',
        name: 'ストリングランチャー',
        type: 'balance',
        rarity: 'R',
        price: 420,
        desc: '糸巻き式でブレを抑え、安定した高回転シュートを撃ち出せる。',
        launchSpeedMult: 1.08,
        spinPowerMult: 1.12,
        stabilityBonus: 0.14,
        critBonus: 0.04,
        color: 0x4f46e5,
        style: 'string',
        unlocked: false
      },
      {
        id: 'l_heavy_gear',
        name: 'ヘビーギヤランチャー',
        type: 'attack',
        rarity: 'SR',
        price: 780,
        desc: '強烈な回転力を叩き込む攻撃特化機。クリティカル率もアップ。',
        launchSpeedMult: 1.15,
        spinPowerMult: 1.25,
        stabilityBonus: -0.04,
        critBonus: 0.12,
        color: 0xdc2626,
        style: 'gear',
        unlocked: false
      },
      {
        id: 'l_guard_grip',
        name: 'ガードグリップランチャー',
        type: 'defense',
        rarity: 'R',
        price: 400,
        desc: '姿勢安定とジャイロ耐性を高める防御寄りランチャー。',
        launchSpeedMult: 0.96,
        spinPowerMult: 1.08,
        stabilityBonus: 0.20,
        critBonus: 0.02,
        color: 0x1d4ed8,
        style: 'grip',
        unlocked: false
      },
      {
        id: 'l_dragon_crank',
        name: 'ドラゴンクランク (SSR)',
        type: 'balance',
        rarity: 'SSR',
        price: 1450,
        desc: '初速・回転力・クリティカルを高い次元で両立した上位ランチャー。',
        launchSpeedMult: 1.22,
        spinPowerMult: 1.24,
        stabilityBonus: 0.15,
        critBonus: 0.14,
        color: 0xd97706,
        style: 'crank',
        unlocked: false
      }
    ];

    for (let i = list.length; i < count; i++) {
      const pre = LAUNCHER_PREFIXES[i % LAUNCHER_PREFIXES.length];
      const type = TYPES[i % TYPES.length];
      const rarity = pickRarity(i);
      const pal = PALETTES[i % PALETTES.length];
      const lv = Math.floor(i / LAUNCHER_PREFIXES.length) + 1;

      list.push({
        id: `l_gen_${String(i + 1).padStart(3, '0')}`,
        name: `${pre}Mk-${lv} (#${i + 1})`,
        type,
        rarity,
        price: rarityPrice(rarity, i),
        desc: `${rarity}ランクの${pre}モデル（#${i + 1}）。`,
        launchSpeedMult: Number((0.94 + ((i * 7) % 36) * 0.01).toFixed(2)),
        spinPowerMult: Number((0.92 + ((i * 11) % 40) * 0.01).toFixed(2)),
        stabilityBonus: Number((-0.05 + ((i * 5) % 30) * 0.01).toFixed(2)),
        critBonus: Number((0.01 + ((i * 3) % 18) * 0.01).toFixed(2)),
        color: pal.color,
        style: LAUNCHER_STYLES[i % LAUNCHER_STYLES.length],
        unlocked: false
      });
    }

    return list.slice(0, count);
  }

  window.PARTS_DB = {
    blade: makeBlades(300),
    ratchet: makeRatchets(300),
    bit: makeBits(300),
    launcher: makeLaunchers(300)
  };
})();
