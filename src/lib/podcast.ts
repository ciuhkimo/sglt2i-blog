// Nephro Decisions podcast：節目與單集資料（單一來源）。
// 所有連結已於 2026-11-28 對官方來源核對：
// - Firstory 單集 ID 取自官方 RSS（feed.firstory.me/rss/user/cmda93lh201rl01vcdaha5otp）
// - YouTube 影片 ID 取自頻道公開 feed（只列公開影片）
// - Apple 單集 ID 取自 itunes.apple.com/lookup?id=6840243327&entity=podcastEpisode（2026-11-29 核對）
// 新增單集時：從 RSS / YouTube 後台複製，不要猜 URL。Spotify 待確認、SoundOn 暫緩、YouTube Music 待收錄驗證。

export const PODCAST_SHOW = {
	name: 'Nephro Decisions｜腎臟科臨床決策',
	links: [
		{ label: 'Firstory', href: 'https://open.firstory.fm/user/nephrodecisions' },
		{ label: 'Apple Podcasts', href: 'https://podcasts.apple.com/tw/podcast/id6840243327' },
		// YouTube Podcast 節目頁（2026-12-11 建置，前台已人工驗證；收錄 EP01–EP22；SP01 已於 2026-12-13 上架）。
		// 不經 Firstory RSS 匯入。YouTube Music 尚未搜尋到，驗證前不要加 Music 連結。
		{ label: 'YouTube Podcast', href: 'https://www.youtube.com/@NephroDecisionsTW/podcasts' },
		{ label: 'YouTube', href: 'https://www.youtube.com/channel/UCiD-Rnav41gVk3T0SzFt5bA' },
		// Firstory FLink 統一入口（2026-12-12 核對：Firstory、Spotify、Apple、KKBOX、Pocket Casts、YouTube、官網）。platform 供 GA4 使用。
		{ label: '更多平台（Spotify、KKBOX 等）', href: 'https://open.firstory.fm/user/nephrodecisions/platforms', platform: 'firstory_flink' },
		{ label: 'RSS', href: 'https://feed.firstory.me/rss/user/cmda93lh201rl01vcdaha5otp' },
	] as { label: string; href: string; platform?: string }[],
};

// YouTube 頻道（2026-12-05 核對：@NephroDecisionsTW 與上方頻道 ID UCiD-Rnav41gVk3T0SzFt5bA 為同一頻道）。
// 公開播放清單目前只有一個（全部集數）；沒有公開的「臨床／腎友」分系列清單，
// 所以系列入口導向 /listen/ 的分組，不要自行猜播放清單網址。
export const YOUTUBE_CHANNEL = {
	handle: '@NephroDecisionsTW',
	url: 'https://www.youtube.com/@NephroDecisionsTW',
	subscribeUrl: 'https://www.youtube.com/@NephroDecisionsTW?sub_confirmation=1',
	playlistUrl: 'https://www.youtube.com/playlist?list=PLJ12H9l3fERI',
};

export type EpisodeSeries = 'clinical' | 'patient' | 'other';

// 依標題前綴分系列：【臨床】＝臨床決策系列、【腎友】＝腎友衛教系列。
export function episodeSeries(title: string): EpisodeSeries {
	if (title.startsWith('【臨床】')) return 'clinical';
	if (title.startsWith('【腎友】')) return 'patient';
	return 'other';
}

export type PodcastEpisode = {
	episode: string;
	title: string;
	firstoryStoryId: string;
	youtubeId: string;
	appleEpisodeId?: string; // Apple Podcasts 單集 ID（?i=…），取自 iTunes lookup API
	alsoOn?: string[]; // 同一集也顯示在這些文章（文章頁會出現單集區塊；/listen/ 只列一次，連到主文章）
};

// key = 文章路徑（含結尾斜線）
export const PODCAST_EPISODES: Record<string, PodcastEpisode> = {
	'/sglt2i/q01-ckd-start-timing/': {
		episode: 'EP01',
		title: '【臨床】CKD 何時開始 SGLT2 inhibitor？',
		firstoryStoryId: 'cmwzv5c4m00um01wz4xu20m6m',
		youtubeId: 'IbCHQszs2Yo',
		appleEpisodeId: '1000804490354',
	},
	'/blog/hd-hidden-phosphorus-additives/': {
		episode: 'EP02',
		title: '【腎友】洗腎血磷高，肉和蛋還能吃嗎？',
		firstoryStoryId: 'cmx016v6i057i01utdme97vxp',
		youtubeId: 'XD2ViNCAntY',
		appleEpisodeId: '1000804503872',
	},
	'/blog/rural-ckd5-vascular-access-timing/': {
		episode: 'EP03',
		title: '【腎友】做瘻管，就要開始洗腎了嗎？',
		firstoryStoryId: 'cmx0d8xuq06ao01vgba130pjv',
		youtubeId: 'FtkvY3rKsNI',
		appleEpisodeId: '1000804549462',
	},
	'/blog/kdigo-2026-anemia-taiwan/': {
		episode: 'EP04',
		title: '【臨床】血液透析病人 ferritin 600，還要補鐵嗎？',
		firstoryStoryId: 'cmx0lj1rb06ll01vgert9fllg',
		youtubeId: 'NTDfowvcUNA',
		appleEpisodeId: '1000804568150',
	},
	'/blog/influenza-vaccination-advanced-ckd/': {
		episode: 'EP05',
		title: '【腎友】腎功能不好，打流感疫苗會傷腎嗎？',
		firstoryStoryId: 'cmx1692i5076q01yzfcvoafjm',
		youtubeId: 'cQ948WzQO34',
		appleEpisodeId: '1000804617849',
	},
	'/blog/hd-post-hd-abdominal-pain-nomi/': {
		episode: 'EP06',
		title: '【臨床】透析後腹痛冒冷汗，別漏掉腸缺血',
		firstoryStoryId: 'cmx1lk74f07v201yzbhaheg9t',
		youtubeId: 'NAP2gcviVJ4',
		appleEpisodeId: '1000804650199',
	},
	'/patient/medication-otc-supplement-safety/': {
		episode: 'EP07',
		title: '【腎友】腎功能不好，還能吃止痛藥嗎？',
		firstoryStoryId: 'cmx2o7caz08xo01x36pwnf1so',
		youtubeId: 'VJ04tic7cdk',
		appleEpisodeId: '1000804765775', // 2026-11-30 取自 Apple Podcasts 節目頁（lookup API 尚未同步）
	},
	'/blog/kdigo-2025-igan-igav-taiwan/': {
		episode: 'EP08',
		title: '【臨床】IgA 腎病變：蛋白尿未達標，下一步怎麼治？',
		firstoryStoryId: 'cmx2x8mpt01w301z92ji0ccf0',
		youtubeId: 'SyLujKf9M38',
		appleEpisodeId: '1000804812538', // 2026-11-30 取自 Apple Podcasts 節目頁
	},
	'/patient/skin-itch-hair-loss/': {
		episode: 'EP09',
		title: '【腎友】洗腎後皮膚一直癢，怎麼辦？',
		firstoryStoryId: 'cmx3731190box01yzc3fs4b4b',
		youtubeId: '_i2inwWaS2w',
		appleEpisodeId: '1000804849706', // 2026-11-30 取自 iTunes lookup API
	},
	'/blog/icraki-ihd-vs-crrt-critically-ill-aki/': {
		episode: 'EP10',
		title: '【臨床】重症 AKI：先用 IHD 還是 CRRT？',
		firstoryStoryId: 'cmx4oc4tt00uv01x760wc9htb',
		youtubeId: '7jRP-KD1XEc',
		appleEpisodeId: '1000805050709', // 2026-12-01 取自 iTunes lookup API
	},
	'/sexual-health/t03-sexual-activity-safety/': {
		episode: 'EP11',
		title: '【腎友】洗腎後，還可以有性生活嗎？',
		firstoryStoryId: 'cmx5btkyd01e701x7fnsb21h2',
		youtubeId: 'OkVndg3AxoY',
		appleEpisodeId: '1000805150802', // 2026-12-02 取自 iTunes lookup API
	},
	'/blog/dkd-four-pillars-2026/': {
		episode: 'EP12',
		title: '【臨床】糖尿病腎臟病四柱療法，如何排序？',
		firstoryStoryId: 'cmx5sefn202hj01xj12zl41fb',
		youtubeId: 'X277NweUjlg',
		appleEpisodeId: '1000805207969', // 2026-12-02 取自 iTunes lookup API
	},
	'/patient/exercise-ckd-dialysis/': {
		episode: 'EP13',
		title: '【腎友】腎臟不好，還可以運動嗎？',
		firstoryStoryId: 'cmx6r9nyg041601ve8dev8xki',
		youtubeId: '7exbw_qESzw',
		appleEpisodeId: '1000805356632', // 2026-12-03 取自 iTunes lookup API
	},
	'/pa/q01-screening-indication/': {
		episode: 'EP14',
		title: '【臨床】血壓降不下來，要懷疑原發性醛固酮症嗎？',
		firstoryStoryId: 'cmx7kfcip00lg01xf8r5238tb',
		youtubeId: 'RQmjuaV-OB8',
		appleEpisodeId: '1000805473437', // 2026-12-03 取自 iTunes lookup API
	},
	'/patient/travel-dialysis-transplant/': {
		episode: 'EP15',
		title: '【腎友】洗腎後還可以出國旅行嗎？',
		firstoryStoryId: 'cmx8eq7si01ub01xf2jlbdqj2',
		youtubeId: 'ovE10tr8b6s',
		appleEpisodeId: '1000805598280', // 2026-12-04 取自 iTunes lookup API
	},
	'/finerenone/q06-landmark-trial-evidence/': {
		episode: 'EP16',
		title: '【臨床】非糖尿病 CKD，該加 finerenone 嗎？',
		firstoryStoryId: 'cmx8n38rd09gv01xm9tcbdir4',
		youtubeId: '_3OMyyDhs8w', // 2026-12-04 EP16 v0.5 換版（舊 k7DVohJZHcU）
		appleEpisodeId: '1000805639428', // 2026-12-04 取自 Apple Podcasts 節目頁（lookup API 尚未同步）
	},
	'/patient/diet-ckd-basics/': {
		episode: 'EP17',
		title: '【腎友】腎臟不好，水果真的不能吃嗎？',
		firstoryStoryId: 'cmx8uyf3z00i901025q8r0hl6',
		youtubeId: 'HD29wfrGfk8',
		appleEpisodeId: '1000805681570', // 2026-12-04 取自 Apple Podcasts 節目頁（lookup API 尚未同步）
	},
	'/ckm/q12-low-egfr-ckm-strategy/': {
		episode: 'EP18',
		title: '【臨床】eGFR 低於 30，要停 ACEi／ARB 嗎？',
		firstoryStoryId: 'cmx9pregm00vl01ue5g24anya',
		youtubeId: 'macIsKdXOPQ',
		appleEpisodeId: '1000805798399',
	},
	'/patient/brain-sleep-quality-of-life/': {
		episode: 'EP19',
		title: '【腎友】洗腎後總是睡不好，怎麼辦？',
		firstoryStoryId: 'cmx9tw3e4001a01xagv4v4mmg',
		youtubeId: '-sSa_gC4oJw',
		appleEpisodeId: '1000805810617',
	},
	'/ckm/q07-acute-cardiorenal-role/': {
		episode: 'EP20',
		title: '【臨床】心衰竭利尿後，肌酸酐上升要停藥嗎？',
		firstoryStoryId: 'cmxa1wdmi0d8901xj42ko04u1',
		youtubeId: '7kMduMNkYUU',
		appleEpisodeId: '1000805830954',
	},
	'/dialysis/edu-05-hd-complications/': {
		episode: 'EP21',
		title: '【腎友】洗腎時一直抽筋，是水脫太多嗎？',
		firstoryStoryId: 'cmxb6p2jh04yd01xq0updfdmh',
		youtubeId: '8LWrjmg2mAE',
		appleEpisodeId: '1000805941821', // 2026-12-06 取自 Apple Podcasts 節目頁（lookup API 尚未同步）
		alsoOn: ['/dialysis/edu-07-fluid-weight/'],
	},
	'/glp1ra/q02-nondm-ckd/': {
		episode: 'EP22',
		title: '【臨床】沒有糖尿病的 CKD，該用 GLP-1 RA 嗎？',
		firstoryStoryId: 'cmxbnctfe05dn0102c0zf8yyv',
		youtubeId: 's6XTljCvkm8',
		appleEpisodeId: '1000805981122',
	},
	'/blog/creatinine-rise-medication-decisions/': {
		episode: 'SP01',
		title: '【臨床】肌酸酐上升，究竟該不該停藥？',
		firstoryStoryId: 'cmxfzpl7w05wc01yaghw3f6z4',
		youtubeId: 'zZ5iabJA4H0',
		appleEpisodeId: '1000807191969', // 2026-12-13 取自 iTunes lookup API
	},
	'/blog/ada-2027-ckd-highlights/': {
		episode: 'SP02',
		title: '【臨床】還沒有 CKD，誰可以先考慮 SGLT2i？',
		firstoryStoryId: 'cmxu7xtlz07f801tc5lg46oef',
		youtubeId: 'Ua5OlKwXbog',
		appleEpisodeId: '1000808373613', // 2026-12-19 取自 iTunes lookup API；Firstory RSS、YouTube 頻道 feed 同日核對
	},
};

export function episodeForPath(pathname: string): PodcastEpisode | undefined {
	const p = pathname.endsWith('/') ? pathname : `${pathname}/`;
	return PODCAST_EPISODES[p] ?? Object.values(PODCAST_EPISODES).find((ep) => ep.alsoOn?.includes(p));
}
