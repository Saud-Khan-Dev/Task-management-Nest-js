import { UseInterceptors } from '@nestjs/common';
import { TransformInterceptor } from 'src/interceptors/serialize-res.interceptor';

interface ClassConstructor<T> {
  new (...args: T[]): T;
}

export function Serialize<T>(dto: ClassConstructor<T>) {
  return UseInterceptors(new TransformInterceptor(dto));
}
