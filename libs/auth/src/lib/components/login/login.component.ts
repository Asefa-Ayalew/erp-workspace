import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { AuthFacade } from '../../store';
import { toSignal } from '@angular/core/rxjs-interop';


@Component({
  selector: 'erp-login',
  templateUrl: './login.component.html',
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
})
export class LoginComponent {
  private readonly facade = inject(AuthFacade);
  loading = toSignal(this.facade.loading$);
  user = toSignal(this.facade.user$);
  isAuthenticated = toSignal(this.facade.isAuthenticated$);
  
  login(email: string, password: string) {
    this.facade.login(email, password);
  }
}
