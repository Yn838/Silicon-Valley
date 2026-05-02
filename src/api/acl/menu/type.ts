// 数据类型定义
export interface ResponseData {
    code: number,
    message: string,
    ok: boolean
}

// 菜单数据与按钮数据的ts类型
export interface Permisstion {
    id?: number,
    createTime: string,
    updateTime: string,
    pid: number,
    name: string,
    code: string | null,
    toCode: string | null,
    type: number,
    status: number | null,
    level: number,
    // 修正点：children 是 Permission 类型的数组，不是固定长度为3的数组
    children?: PermisstionList,
    select: boolean
}
export type PermisstionList =Permisstion[]
export interface PermisstionResponseData extends ResponseData {
    data: PermisstionList
}
// 添加与修改菜单携带的参数的ts类型
export interface MenuParams {
    id?: number, // ID（新增时可选，编辑时必填）
    code: string, // 权限数值
    level: number, // 几级菜单（0/1/2...）
    name: string, // 菜单的名字
    pid: number // 父级菜单的ID
}