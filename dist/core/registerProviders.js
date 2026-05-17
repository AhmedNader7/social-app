"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerProviders = void 0;
const container_1 = require("./container");
const tokens_1 = require("./tokens");
const NodemailerProvider_1 = require("../providers/implementations/NodemailerProvider");
const RedisProvider_1 = require("../providers/implementations/RedisProvider");
const S3Provider_1 = require("../providers/implementations/S3Provider");
let providersRegistered = false;
const registerProviders = () => {
    if (providersRegistered) {
        return;
    }
    providersRegistered = true;
    container_1.container.registerSingleton(tokens_1.TOKENS.mailProvider, () => new NodemailerProvider_1.NodemailerProvider());
    container_1.container.registerSingleton(tokens_1.TOKENS.storageProvider, () => new S3Provider_1.S3Provider());
    container_1.container.registerSingleton(tokens_1.TOKENS.cacheProvider, () => new RedisProvider_1.RedisProvider());
};
exports.registerProviders = registerProviders;
//# sourceMappingURL=registerProviders.js.map