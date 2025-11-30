import { IsUUID } from 'class-validator';

export class ID {
  @IsUUID(4)
  id: string;
  constructor(id: string) {
    this.id = id;
  }
}
export type ValidationDtoClass<T> = new (...args: any[]) => T;
