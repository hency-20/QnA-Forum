import { CreateOptions, ModelStatic } from "sequelize";
import { Model } from "sequelize-typescript";

export class BaseRepository<T extends Model>{
 model: ModelStatic<T>;

  constructor(model: ModelStatic<T>) {
    this.model = model;
  }

   async create(data: Partial<T>, options?: CreateOptions){
        return this.model.create(data as any, options);
    }

    async findOne(query: any){
        return this.model.findOne(query);
    }

    async findAll(query: any){
        return this.model.findAll(query);
    }

    async update(data:Partial<T>, query: any ){
        return this.model.update(data, query);
    }

     async findByPk(id: number | string) {
    return this.model.findByPk(id);
  }
}