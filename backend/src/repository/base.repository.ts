import { CountOptions, CreateOptions, FindOptions, ModelStatic, UpdateOptions } from "sequelize";
import { Model } from "sequelize-typescript";

export class BaseRepository<T extends Model>{
 model: ModelStatic<T>;

  constructor(model: ModelStatic<T>) {
    this.model = model;
  }

   async create(data: Partial<T>, options?: CreateOptions){
        return this.model.create(data as any, options);
    }

    async findOne(options: FindOptions<T>){
        return this.model.findOne(options);
    }

    async findAll(options: FindOptions<T>){
        return this.model.findAll(options);
    }

    async update(data:Partial<T>, options: UpdateOptions<T>){
        return this.model.update(data, options);
    }

     async findByPk(id: number | string, options?: FindOptions<T>) {
    return this.model.findByPk(id, options);
  }

  async count(options?: CountOptions<T>) {
    return this.model.count(options);
  }

  async findAndCountAll(options: FindOptions<T>) {
  return this.model.findAndCountAll(options);
}

}