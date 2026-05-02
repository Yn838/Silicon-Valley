export interface Attr{
    id?:number
    valueName?:string
    "attrId":number|string
    "valueId":number|string
}
export interface saleAttr{
  id?:number
    "saleAttrId":number|string
    "saleAttrValueId":number|string
}
export interface SkuData {
  // 基础信息
  category3Id?: string | number; // 三级分类的ID
  spuId?: string | number;       // 已有的SPU的ID
  tmId?: string | number;        // SPU品牌的ID
  skuName?: string;              // sku名字
  price?: string | number;       // sku价格
  weight?: string | number;      // sku重量
  skuDesc?: string;              // sku的描述       // sku默认图片地址
  // 平台属性集合
  skuAttrValueList?: Attr[];
  // 销售属性集合
  skuSaleAttrValueList?: saleAttr[]
  // 可选：完整图片列表（如果接口需要）
  skuDefaultImg?:string
  isSale?:number
  id?:number
}
export interface ResponseData {
  code: number;
  message: string;
  ok: boolean;
}
// 获取SKU接口返回的数据ts类型
export interface SkuResponseData extends ResponseData {
  data: {
    records: SkuData[];
    total: number;
    size: number;
    current: number;
    orders: [];
    optimizeCountSql: boolean;
    hitCount: boolean;
    countId: null;
    maxLimit: null;
    searchCount: boolean;
    pages: number;
  };
}
// 获取SKU商品详情接口的ts类型
export interface SkuInfoData extends ResponseData {
    data: SkuData
}