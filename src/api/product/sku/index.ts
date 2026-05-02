import request from "@/utils/request";
import type {  SkuInfoData, SkuResponseData } from "./type";
export const API = {
    SKU_URL: '/admin/product/list/',
    SALE_URL: '/admin/product/onSale/',
    //下架的接口
    CANCELSALE_URL: '/admin/product/cancelSale/',
    SKUINFO_URL : '/admin/product/getSkuInfo/',
    // 删除已有的商品
DELETE_SKU_URL : '/admin/product/deleteSku/'
} as const
export const reqSkuList = (page: number, limit: number) => request.get<any, SkuResponseData>(`${API.SKU_URL}${page}/${limit}`)
export const reqSaleSku = (skuId: number) => request.get<any, any>(API.SALE_URL + skuId)
//下架的请求
export const reqCancelSale = (skuId: number) => request.get<any, any>(API.CANCELSALE_URL + skuId)
export const reqSkuInfo = (skuId: number) => request.get<any, SkuInfoData>(API.SKUINFO_URL + skuId)
// 删除某一个已有的商品
export const reqRemoveSkuq = (skuId: number) => request.delete<any, any>(API.DELETE_SKU_URL + skuId)