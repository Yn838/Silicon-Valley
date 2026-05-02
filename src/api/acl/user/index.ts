import request from "@/utils/request";
import type { AllRoleResponseData, SetRoleData, User, UserResponseData } from "./type";
export const API = {
    ALLUSER_URL: '/admin/acl/user/',
    // 添加用户的接口地址
    ADDUSER_URL: "/admin/acl/user/save",
    // 更新已有的用户账号
    UPDATEUSER_URL: "/admin/acl/user/update",
    ALLROLEURL: '/admin/acl/user/toAssign/',
    SETROLE_URL: '/admin/acl/user/doAssignRole',
    // 删除某一个账号
    DELETEUSER_URL: '/admin/acl/user/remove/',
    // 批量删除的接口
    DELETEALLUSER_URL: '/admin/acl/user/batchRemove'
} as const
export const reqUserInfo = (page: number, limit: number, username: string) =>
  request.get<any, UserResponseData>(`${API.ALLUSER_URL}${page}/${limit}`, {
    params: { username }
  })
// 添加用户与更新已有用户的接口
export const reqAddOrUpdateUser = (data: User) => {
    // 携带参数有ID则更新
    if (data.id) {
        return request.put<any, any>(API.UPDATEUSER_URL, data);
    } else {
        return request.post<any, any>(API.ADDUSER_URL, data);
    }
}
// 获取全部职位以及包含当前用户的已有的职位
export const reqAllRole = (userId: number) => request.get<any, AllRoleResponseData>(API.ALLROLEURL + userId)
export const reqSetUserRole = (data: SetRoleData) => request.post<any, any>(API.SETROLE_URL, data)
// 1. 删除单个用户
export const removeUser = (userId: number) =>
    request.delete<any, any>(API.DELETEUSER_URL + userId)

// 2. 批量删除用户
export const batchDeleteUser = (idList: number[]) =>
    request.delete(API.DELETEALLUSER_URL, { data: idList })