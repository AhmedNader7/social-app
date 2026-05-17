import "express";

declare global {
  namespace Express {
    interface User {
      id: string;
      username: string;
      roles: string[];
    }

    interface Request {
      user?: User;
      file?: Express.Multer.File;
    }
  }
}

export {};
