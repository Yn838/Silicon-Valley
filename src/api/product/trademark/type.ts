// 通用响应数据类型
export interface ResponseData {
  code: number;
  message: string;
  ok: boolean;
}

// 已有的品牌的ts数据类型
export interface TradeMark {
  id: number;
  tmName: string;
  logoUrl: string;
}

// 包含全部品牌数据的ts类型（Records 是 TradeMark 数组）
export type Records = TradeMark[];

// 获取的已有全部品牌的数据ts类型
// 补充了分页必须的 total 字段，修正了 data 的结构
export interface TradeMarkResponseData extends ResponseData {
  data: {
    records: Records;
    total: number;
    size: number;
    current:number,
    searchCount: boolean;
    pages: number;
  };
}