// Shared chrome translations (nav, collection bar, state tags, footer headers, MT notice).
// English is the source of truth (lives in the markup); these are the zh overrides.
// Primary scholarly data carries NO data-i18n and is never listed here.

export type Dict = Record<string, string>;
export interface I18nDict {
  'zh-Hans': Dict;
  'zh-Hant': Dict;
}

const chromeHans: Dict = {
  'brand.sub': '律藏文本档案库<br>暂定名',
  'cb.label': '专题',
  'cb.fem': '女性僧伽 <span class="cb-acro">CAFMTA</span>',
  'cb.prat': '波罗提木叉 <span class="cb-future">未来批次</span>',
  'cb.karma': '羯磨 <span class="cb-future">未来批次</span>',
  'cb.more': '＋更多律藏专题',
  'nav.home': '首页', 'nav.search': '检索', 'nav.nuns': '比丘尼', 'nav.witness': '写本',
  'nav.parallel': '对照', 'nav.roadmap': '路线图', 'nav.about': '关于', 'nav.future': '未来批次',
  'mtnotice': '<b>⚙ 机器翻译说明：</b>本站的界面与编辑性文字由大型语言模型翻译，尚待学者校订。原始文献、转写、校勘与引证一律保留原文，不经机器翻译。',
  'mtbadge': '机器翻译 · 待校订',
  'ps.live': '已上线', 'ps.preview': '预览', 'ps.planned': '规划中', 'ps.future': '未来批次',
  'footer.h.explore': '探索', 'footer.h.data': '数据',
  'footer.desc': '中亚律藏文本档案库（CAVTA，暂定名）——犍陀罗与中亚律藏写本的平台。首个专题：女性僧伽（CAFMTA），「大乘僧团中的<em class="sa">比丘尼</em>」研究项目的配套平台。',
  'footer.link.tei': 'TEI / EpiDoc 文件', 'footer.link.deposit': '存储（Zenodo, DOI）', 'footer.link.license': '权利与鸣谢',
};

const chromeHant: Dict = {
  'brand.sub': '律藏文本檔案庫<br>暫定名',
  'cb.label': '專題',
  'cb.fem': '女性僧伽 <span class="cb-acro">CAFMTA</span>',
  'cb.prat': '波羅提木叉 <span class="cb-future">未來批次</span>',
  'cb.karma': '羯磨 <span class="cb-future">未來批次</span>',
  'cb.more': '＋更多律藏專題',
  'nav.home': '首頁', 'nav.search': '檢索', 'nav.nuns': '比丘尼', 'nav.witness': '寫本',
  'nav.parallel': '對照', 'nav.roadmap': '路線圖', 'nav.about': '關於', 'nav.future': '未來批次',
  'mtnotice': '<b>⚙ 機器翻譯說明：</b>本站的介面與編輯性文字由大型語言模型翻譯，尚待學者校訂。原始文獻、轉寫、校勘與引證一律保留原文，不經機器翻譯。',
  'mtbadge': '機器翻譯 · 待校訂',
  'ps.live': '已上線', 'ps.preview': '預覽', 'ps.planned': '規劃中', 'ps.future': '未來批次',
  'footer.h.explore': '探索', 'footer.h.data': '數據',
  'footer.desc': '中亞律藏文本檔案庫（CAVTA，暫定名）——犍陀羅與中亞律藏寫本的平台。首個專題：女性僧伽（CAFMTA），「大乘僧團中的<em class="sa">比丘尼</em>」研究項目的配套平台。',
  'footer.link.tei': 'TEI / EpiDoc 檔案', 'footer.link.deposit': '存儲（Zenodo, DOI）', 'footer.link.license': '權利與鳴謝',
};

/** Merge shared chrome with a page's own zh dictionaries. */
export function buildDict(pageHans: Dict = {}, pageHant: Dict = {}): I18nDict {
  return {
    'zh-Hans': { ...chromeHans, ...pageHans },
    'zh-Hant': { ...chromeHant, ...pageHant },
  };
}
