"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostRepository = void 0;
const BaseRepository_1 = require("./BaseRepository");
const Post_1 = require("../models/Post");
class PostRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super(Post_1.PostModel);
    }
    async findByIdWithAuthor(id) {
        return this.model.findById(id).populate("author", "username roles").exec();
    }
}
exports.PostRepository = PostRepository;
//# sourceMappingURL=PostRepository.js.map