import request from "@/utils/request";
import type { AllTrademark, HasSaleAttrResponseData, HasSpuResponseData, SaleAttrResponseData, SkuData, SpuData, SpuHasImg } from "./type";
import type { SkuInfoData } from "../sku/type";
export const API = {
    HASSPU_URL: '/admin/product/',
    ALLTRADEMARK_URL: '/admin/product/baseTrademark/getTrademarkList',
    IMAGE_URL: '/admin/product/spuImageList/',
    SPUHASSALEATTR_URL: "/admin/product/spuSaleAttrList/",
    ALLSALEATTR_URL: '/admin/product/baseSaleAttrList',
    //添加一个新的SPU
    ADDSPU_URL: '/admin/product/saveSpuInfo',
    //更新已有的SPU
    UPDATESPU_URL: '/admin/product/updateSpuInfo',
    ADDSKU_URL: '/admin/product/saveSkuInfo',
    SKUINFO_URL: '/admin/product/findBySpuId/',
    // 删除已有的SPU
    REMOVESPU_URL: '/admin/product/deleteSpu/'
} as const
export const reqHasSpu = (
    page: number,
    limit: number,
    category3Id: string | number
) => request.get<any, HasSpuResponseData>(API.HASSPU_URL + `${page}/${limit}?category3Id=${category3Id}`)
export const reqAllTradeMark = () => request.get<any, AllTrademark>(API.ALLTRADEMARK_URL);
export const reqSpuImagelist = (spuId: number) => request.get<any, SpuHasImg>(API.IMAGE_URL + spuId)
export const reqSpuHasSaleAttr = (spuId: number) => request.get<any, SaleAttrResponseData>(API.SPUHASSALEATTR_URL + spuId)
// 获取全部的销售属性
export const reqAllSaleAttr = () => request.get<any, HasSaleAttrResponseData>(API.ALLSALEATTR_URL)
export const reqAddOrUpdateSpu = (data: SpuData) => {
    //如果SPU对象拥有ID,更新已有的SPU
    if (data.id) {
        return request.post<any, any>(API.UPDATESPU_URL, data)
    } else {
        return request.post<any, any>(API.ADDSPU_URL, data)
    }
}
export const reqAddSku = (data: SkuData) => request.post<any, any>(API.ADDSKU_URL, data);
export const reqSkuList = (spuId: number | string) => request.get<any, SkuInfoData>(API.SKUINFO_URL + spuId)
export const reqRemoveSpu = (spuId: number | string) => request.delete<any, any>(API.REMOVESPU_URL+spuId)
