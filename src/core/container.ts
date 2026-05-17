import { AppError } from "../utils/AppError";

export type Token<T> = symbol & { __type?: T };

type Factory<T> = (container: Container) => T;

class Container {
  private readonly factories = new Map<symbol, Factory<unknown>>();
  private readonly singletons = new Map<symbol, unknown>();

  registerSingleton<T>(token: Token<T>, factory: Factory<T>): void {
    this.factories.set(token, factory as Factory<unknown>);
  }

  resolve<T>(token: Token<T>): T {
    if (this.singletons.has(token)) {
      return this.singletons.get(token) as T;
    }

    const factory = this.factories.get(token);
    if (!factory) {
      throw new AppError(
        "Dependency is not registered",
        500,
        "DI_NOT_REGISTERED",
      );
    }

    const instance = factory(this);
    this.singletons.set(token, instance);
    return instance as T;
  }
}

export const container = new Container();
