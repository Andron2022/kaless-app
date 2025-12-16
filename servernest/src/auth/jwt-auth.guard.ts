import {CanActivate, ExecutionContext, Injectable, UnauthorizedException} from "@nestjs/common";
import {Observable} from "rxjs";
import {JwtService} from "@nestjs/jwt";

@Injectable()
export class JwtAuthGuard implements CanActivate {
    constructor(private jwtService: JwtService) {
    }
    
    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
        // Получим объект реквеста из контекста
        const req = context.switchToHttp().getRequest();
        // теперь внутри этого объекта мы можем получить тело запроса, заголовки и тд
        try {
            const authHeader = req.headers.authorization;
            const bearer = authHeader.split(' ')[0];
            const token = authHeader.split(' ')[1];
            
            if (bearer !== 'Bearer' || !token) {
                 throw new UnauthorizedException({message: 'Пользователь не авторизован'});
            }
            
            // Функция раскодировки токена в объект
            const user = this.jwtService.verify(token);
            req.user = user;
            return true;
        } catch (e) {
            console.log(e);
            throw new UnauthorizedException({message: 'Пользователь не авторизован'});
        }
    }
    
}