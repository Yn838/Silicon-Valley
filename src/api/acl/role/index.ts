import request from "@/utils/request";
import type { MenuResponseData, RoleData, RoleResponseData } from "./type";
export const API = {
    ALLROLE_URL: '/admin/acl/role',
    UPDATEROLE_URL: '/admin/acl/role/update',
    // 补充新增接口（你代码里用到了）
    ADDROLE_URL: '/admin/acl/role/save',
    ALLPERMISSION:"/admin/acl/permission/toAssign/",
    SETPERMISSION_URL:'/admin/acl/permission/doAssign',
  REMOVE_ROLE_URL:'/admin/acl/role/remove/'
} as const
export const reqAllRoleList = (page: number, limit: number, roleName: string) => request.get<any, RoleResponseData>(`${API.ALLROLE_URL}/${page}/${limit}`, {
    params: { roleName }
})
export const reqAddOrUpdateRole = (data: RoleData)=> {
  // 如果有 id 则为更新，否则为新增
  if (data.id) {
    return request.put<any,any>(API.UPDATEROLE_URL, data);
  } else {
    return request.post<any,any>(API.ADDROLE_URL, data);
  }
};
// 获取全部菜单与按钮权限数据
export const reqAllMenuList = (roleId:number)=>request.get<any,MenuResponseData>(API.ALLPERMISSION+roleId)
// 分配权限接口
export const reqSetPermission = (roleId: number, permissionIdList: number[]) => {
  return request.post<any,any>(API.SETPERMISSION_URL, null, {
    params: {
      roleId: roleId,
      permissionId: permissionIdList
    },
    // 强制让 axios 把数组解析成多个 permissionId=xxx 的形式
    paramsSerializer: (params) => {
      const parts: string[] = [];
      Object.keys(params).forEach((key) => {
        const value = params[key];
        if (Array.isArray(value)) {
          value.forEach((val) => {
            parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(val)}`);
          });
        } else {
          parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(value)}`);
        }
      });
      return parts.join('&');
    }
  });
};
export const reqRemoveRole = (roleId: number) => request.delete<any,any>(API.REMOVE_ROLE_URL + roleId)