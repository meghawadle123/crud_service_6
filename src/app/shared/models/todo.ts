export interface Itodo{
    todoId: string;
    todoItem: string;
    isActive: boolean;
}

export interface IresTodo{
    msg:string;
    data:Itodo;
}