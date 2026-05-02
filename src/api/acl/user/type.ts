//账号信息的ts类型
export interface ResponseData {
    code: number,
    message: string,
    ok: boolean
}

//代表一个账号信息的ts类型
export interface User {
    id?: number,
    "createTime"?: string,
    "updateTime"?: string,
    "username"?: string,
    "password"?: string,
    "name"?: string,
    "phone"?: null,
    "roleName"?: string
}

//数组包含全部的用户信息
export type Records = User[];
// 获取全部用户信息接口返回的数据ts类型
export interface UserResponseData extends ResponseData {
    data: {
        records: Records,
        "total": number,
        "size": number,
        "current": number,
        "pages": number
    }
}
// 代表一个职位/角色的ts类型
export interface RoleData {
  id?: number;
  createTime?: string;
  updateTime?: string;
  roleName?: string;
  remark?: null | string; // 优化：让它支持 null 或字符串，避免后续赋值报错
}
// 全部职位的列表类型，是 RoleData 数组
export type AllRole = RoleData[];

// 获取全部职位的接口返回数据的 TS 类型
export interface AllRoleResponseData extends ResponseData {
  data: {
    // 当前用户已分配的角色列表
    assignRoles: AllRole;
    // 系统中所有可用的角色列表
    allRolesList: AllRole;
  };
}
// 给用户分配职位接口携带参数的ts类型
export interface SetRoleData {
  roleIdList: number[],
  userId: number
}