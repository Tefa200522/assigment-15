"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DBRepo = void 0;
class DBRepo {
    model;
    constructor(model) {
        this.model = model;
    }
    find = async ({ filter = {}, projection = {}, options = {} }) => {
        const docs = await this.model.find(filter, projection, options);
        return docs;
    };
    findOne = async ({ filter = {}, projection = {}, options = {} }) => {
        const doc = await this.model.findOne(filter, projection, options);
        return doc;
    };
    findById = async ({ id, projection = {}, options = {} }) => {
        const doc = await this.model.findById(id, projection, options);
        return doc;
    };
    create = async ({ doc }) => {
        const createDoc = await this.model.create(doc);
        return createDoc;
    };
    findOneAndDelete = async ({ filter, options = {} }) => {
        const doc = await this.model.findOneAndDelete(filter, options);
        return doc;
    };
    findOneAndUpdate = async ({ filter, update, options = {} }) => {
        const doc = await this.model.findOneAndUpdate(filter, update, options);
        return doc;
    };
    findByIdAndDelete = async ({ id, options = {} }) => {
        const doc = await this.model.findByIdAndDelete(id, options);
        return doc;
    };
    findByIdAndUpdate = async ({ id, update, options = {} }) => {
        const doc = await this.model.findByIdAndUpdate(id, update, options);
        return doc;
    };
}
exports.DBRepo = DBRepo;
