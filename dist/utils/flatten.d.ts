import type { Flatten } from "@klapeks/utils";
export declare function _flattenForUpdate(objectDTO: any, prefix: string, oldObject: any | undefined | null): any;
/**
 * @param object – объект, который превращается в плоские ключи
 * @param options.prefix – префикс, что добавляется перед всеми новыми ключами
 * @param options.oldObject – старый объект, по которому смотрится нужно ли
 *      по определенному ключу делать просто перенос данных, или развертывать в flatten
 * @returns
 */
export declare function flattenForUpdate<T extends object>(object: T, options?: {
    prefix?: string;
    oldObject?: T | null | undefined;
}): Partial<Flatten<T>>;
