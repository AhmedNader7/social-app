import type { Token } from "./container";
import type { ICacheProvider } from "../providers/interfaces/ICacheProvider";
import type { IMailProvider } from "../providers/interfaces/IMailProvider";
import type { IStorageProvider } from "../providers/interfaces/IStorageProvider";

export const TOKENS = {
  mailProvider: Symbol("mailProvider") as Token<IMailProvider>,
  storageProvider: Symbol("storageProvider") as Token<IStorageProvider>,
  cacheProvider: Symbol("cacheProvider") as Token<ICacheProvider>,
};
