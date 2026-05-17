import { container } from "./container";
import { TOKENS } from "./tokens";
import { NodemailerProvider } from "../providers/implementations/NodemailerProvider";
import { RedisProvider } from "../providers/implementations/RedisProvider";
import { S3Provider } from "../providers/implementations/S3Provider";

let providersRegistered = false;

export const registerProviders = (): void => {
  if (providersRegistered) {
    return;
  }

  providersRegistered = true;

  container.registerSingleton(
    TOKENS.mailProvider,
    () => new NodemailerProvider(),
  );
  container.registerSingleton(TOKENS.storageProvider, () => new S3Provider());
  container.registerSingleton(TOKENS.cacheProvider, () => new RedisProvider());
};
