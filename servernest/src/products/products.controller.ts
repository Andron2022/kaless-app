import {Controller, Get} from '@nestjs/common';

@Controller('products')
export class ProductsController {
    
    create() {
    
    }
    
    @Get()
    getAll() {
        return 'Hello';
    
    }
    
    getOne(id: number) {
    
    }
    
    delete(id: number) {
    
    }
}
