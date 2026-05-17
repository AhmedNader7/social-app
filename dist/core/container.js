"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.container = void 0;
const AppError_1 = require("../utils/AppError");
class Container {
    factories = new Map();
    singletons = new Map();
    registerSingleton(token, factory) {
        this.factories.set(token, factory);
    }
    resolve(token) {
        if (this.singletons.has(token)) {
            return this.singletons.get(token);
        }
        const factory = this.factories.get(token);
        if (!factory) {
            throw new AppError_1.AppError("Dependency is not registered", 500, "DI_NOT_REGISTERED");
        }
        const instance = factory(this);
        this.singletons.set(token, instance);
        return instance;
    }
}
exports.container = new Container();
//# sourceMappingURL=container.js.map