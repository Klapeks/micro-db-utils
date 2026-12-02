"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.flattenForUpdate = exports._flattenForUpdate = void 0;
function _flattenForUpdate(objectDTO, prefix, oldObject) {
    var result = {};
    for (var _i = 0, _a = Object.keys(objectDTO); _i < _a.length; _i++) {
        var key = _a[_i];
        if (typeof key != 'string' && typeof key != 'number')
            continue;
        if (objectDTO[key] === undefined)
            continue;
        if (objectDTO[key] === null
            || Array.isArray(objectDTO[key])
            || (objectDTO[key] instanceof Date)) {
            result[prefix + key] = objectDTO[key];
            continue;
        }
        if (typeof objectDTO[key] == 'object') {
            // if has object value -> flat,  if no -> raw copy
            if (oldObject === null || oldObject === void 0 ? void 0 : oldObject[key]) {
                var nested = _flattenForUpdate(objectDTO[key], prefix + key + '.', oldObject[key]);
                Object.assign(result, nested);
                continue;
            }
        }
        result[prefix + key] = objectDTO[key];
    }
    return result;
}
exports._flattenForUpdate = _flattenForUpdate;
/**
 * @param object – объект, который превращается в плоские ключи
 * @param options.prefix – префикс, что добавляется перед всеми новыми ключами
 * @param options.oldObject – старый объект, по которому смотрится нужно ли
 *      по определенному ключу делать просто перенос данных, или развертывать в flatten
 * @returns
 */
function flattenForUpdate(object, options) {
    return _flattenForUpdate(object, (options === null || options === void 0 ? void 0 : options.prefix) || '', options === null || options === void 0 ? void 0 : options.oldObject);
}
exports.flattenForUpdate = flattenForUpdate;
