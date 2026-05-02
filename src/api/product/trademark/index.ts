import request from "@/utils/request";
import type { TradeMarkResponseData,TradeMark } from "./type";
export const API = {
  TRADEMARK_URL: "/admin/product/baseTrademark/",
  // 新增已有品牌
  ADDTRADEMARK_URL: '/admin/product/baseTrademark/save',
  // 修改已有品牌
  UPDATETRADEMARK_URL: '/admin/product/baseTrademark/update',
  DELETE_URL:'/admin/product/baseTrademark/remove/'
} as const
export const reqHasTrademark = (page: number, limit: number) =>
  request.get<any, TradeMarkResponseData>(API.TRADEMARK_URL + `${page}/${limit}`)
export const reqAddOrUpdateTrademark=(data:TradeMark)=>{
  if(data.id){
    return request.put<any,any>(API.UPDATETRADEMARK_URL,data)
  }else{
    return request.post<any,any>(API.ADDTRADEMARK_URL,data)
  }
}
export const reqDeleteTrademark = (id:number)=>request.delete<any,any>(API.DELETE_URL+id)