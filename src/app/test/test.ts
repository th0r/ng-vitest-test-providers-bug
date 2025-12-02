import {
  Component,
  inject
} from '@angular/core';

import {TestService} from './test.service';

@Component({
  selector: 'app-test',
  template: '<p>test works!</p>'
})
export class Test {
  service = inject(TestService);
}
