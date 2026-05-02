//服务器全部接口返回的数据类型
export interface ResponseData {
    code: number,
    message: string,
    ok: boolean
}

//SPU数据的ts类型:需要修改
export interface SpuData {
    id?: number,
    spuName: string,
    description: string,
    category3Id: string | number,
    tmId: number,
    spuSaleAttrList: null|SaleAttr[],
    spuImageList: null|SpuImg[]
}

//数组:元素都是已有SPU数据类型
export type Records = SpuData[];

//定义获取已有的SPU接口返回的数据ts类型
export interface HasSpuResponseData extends ResponseData {
    data: {
        records: Records,
        total: number,
        size: number,
        current: number,
        searchCount: boolean,
        pages: number
    }
}
export interface Trademark {
    id: number,
    tmName: string,
    logoUrl: string
}

// 品牌接口返回的数据ts类型
export interface AllTrademark extends ResponseData {
    data: Trademark[]
}
export interface SpuImg {
    id?: number,
    createTime?: string,
    updateTime?: string,
    spuId?: number,
    imgName?: string,
    imgUrl?: string,
    name?:string,
    url?:string
}

// 已有的SPU的照片墙数据的类型
export interface SpuHasImg extends ResponseData {
    data: SpuImg[]
}
// 已有的销售属性值对象ts类型
export interface SaleAttrValue {
    id?: number;
    createTime?: null;
    updateTime?: null;
    spuId?: number;
    baseSaleAttrId: number|string;
    saleAttrValueName: string;
    saleAttrName?: string;
    isChecked?: null;
}

// 存储已有的销售属性值数组类型
export type SpuSaleAttrValueList = SaleAttrValue[];
export interface SaleAttr {
    id?: number;
    createTime?: null;
    updateTime?: null;
    spuId?: number;
    baseSaleAttrId: number|string;
    saleAttrValueName?: string;
    saleAttrName: string;
    spuSaleAttrValueList:SpuSaleAttrValueList
    flag?:boolean
    saleAttrValue?:string
}
export interface SaleAttrResponseData extends ResponseData{
    data:SaleAttr[]
}
// 已有的全部SPU的返回数据ts类型
export interface HasSaleAttr {
  id: number;
  name: string;
}

export interface HasSaleAttrResponseData extends ResponseData {
  data: HasSaleAttr[];
}
export interface Attr{
    "attrId":number|string
    "valueId":number|string
}
export interface saleAttr{
    "saleAttrId":number|string
    "saleAttrValueId":number|string
}
export interface SkuData {
  // 基础信息
  category3Id: string | number; // 三级分类的ID
  spuId: string | number;       // 已有的SPU的ID
  tmId: string | number;        // SPU品牌的ID
  skuName: string;              // sku名字
  price: string | number;       // sku价格
  weight: string | number;      // sku重量
  skuDesc: string;              // sku的描述       // sku默认图片地址
  // 平台属性集合
  skuAttrValueList?: saleAttr[];

  // 销售属性集合
  skuSaleAttrValueList?: saleAttr[]

  // 可选：完整图片列表（如果接口需要）
  skuDefaultImg:''
}
