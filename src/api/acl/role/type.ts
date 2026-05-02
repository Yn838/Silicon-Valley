export interface ResponseData {
    code: number,
    message: string,
    ok: boolean
}
//职位数据类型
export interface RoleData {
    "id"?: number,
    "createTime"?: string,
    "updateTime"?: string,
    "roleName": string,
    "remark"?: null
}

//全部职位的数组的ts类型
export type Records = RoleData[];
//全部职位数据的相应的ts类型
export interface RoleResponseData extends ResponseData {
    data: {
         records: Records;
        total: number;
        size: number;
        current: number;
        orders: [];
        optimizeCountSql: boolean;
        hitCount: boolean;
        countId: null;
        maxLimit: number;
        searchCount: boolean;
        pages: number;
    }
}
export interface MenuData {
  id: number;
  createTime: string;
  updateTime: string;
  pid: number;
  name: string;
  code: string;
  toCode: string;
  type: number;
  status: null | number;
  level: number;
  children?: MenuList; // 递归引用自身
  select: boolean;
}
export type MenuList=MenuData[]
export interface MenuResponseData extends ResponseData{
    data:MenuList
}