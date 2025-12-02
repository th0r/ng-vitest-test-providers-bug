import {Injectable, inject} from '@angular/core';
import {Router} from '@angular/router';

@Injectable()
export class TestService {
  router = inject(Router);
}
