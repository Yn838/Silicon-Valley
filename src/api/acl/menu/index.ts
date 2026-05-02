import request from "@/utils/request";
import type { MenuParams, PermisstionResponseData } from "./type";
export const API = {
    ALLPERMISSTION_URL: '/admin/acl/permission',
    ADDMENU_URL: '/admin/acl/permission/save',
    // 更新某一个已有的菜单
    UPDATE_URL: '/admin/acl/permission/update',
    DELETEMENU_URL:'/admin/acl/permission/remove/'
} as const
export const reqAllPermisstion = () => request.get<any, PermisstionResponseData>(API.ALLPERMISSTION_URL);
export const reqAddOrUpdateMenu = (data: MenuParams) => {
    if (data.id) {
        // 有 id，说明是更新操作，使用 PUT 请求
        return request.put<any, any>(API.UPDATE_URL, data);
    } else {
        // 没有 id，说明是新增操作，使用 POST 请求
        return request.post<any, any>(API.ADDMENU_URL, data);
    }
}
export const reqRemoveMenu = (id: number) => request.delete<any,any>(API.DELETEMENU_URL + id);