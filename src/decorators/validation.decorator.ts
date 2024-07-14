// import 'reflect-metadata';

// export function Use(middleware: any): MethodDecorator {
//     return (target: Object, propertyKey: string | symbol, descriptor: TypedPropertyDescriptor<any>) => {
//         const existingMiddlewares = Reflect.getMetadata('middlewares', target, propertyKey) || [];
//         existingMiddlewares.push(middleware);
//         Reflect.defineMetadata('middlewares', existingMiddlewares, target, propertyKey);
//     };
// }
