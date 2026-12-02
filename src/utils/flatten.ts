import type { Flatten } from "@klapeks/utils";



export function _flattenForUpdate(
    objectDTO: any,
    prefix: string,
    oldObject: any | undefined | null
): any {
    let result: any = {};

    for (let key of Object.keys(objectDTO) as any[]) {
        if (typeof key != 'string' && typeof key != 'number') continue;
        if (objectDTO[key] === undefined) continue;
        if (objectDTO[key] === null 
            || Array.isArray(objectDTO[key]) 
            || (objectDTO[key] instanceof Date)
        ) {
            result[prefix + key] = objectDTO[key];
            continue;
        }
        if (typeof objectDTO[key] == 'object') {
            // if has object value -> flat,  if no -> raw copy
            if (oldObject?.[key]) {
                const nested = _flattenForUpdate(
                    objectDTO[key], 
                    prefix + key + '.', 
                    oldObject[key]
                );
                Object.assign(result, nested);
                continue;
            }
        }
        result[prefix + key] = objectDTO[key];
    }
    return result;
}

/**
 * @param object – объект, который превращается в плоские ключи
 * @param options.prefix – префикс, что добавляется перед всеми новыми ключами
 * @param options.oldObject – старый объект, по которому смотрится нужно ли  
 *      по определенному ключу делать просто перенос данных, или развертывать в flatten
 * @returns 
 */
export function flattenForUpdate<T extends object>(
    object: T, 
    options?: {
        prefix?: string, 
        oldObject?: T | null | undefined
    }
): Partial<Flatten<T>> {
    return _flattenForUpdate(object, options?.prefix || '', options?.oldObject);
}