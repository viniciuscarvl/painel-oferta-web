import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmLabelImports } from '@spartan-ng/helm/label';
import { AutenticarUsuarioUseCase } from '../../../application/use-cases';

@Component({
  selector: 'app-login-page',
  imports: [
    ReactiveFormsModule,
    HlmButtonImports,
    HlmCardImports,
    HlmInputImports,
    HlmLabelImports,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="bg-muted/40 flex min-h-dvh items-center justify-center p-4">
      <section hlmCard class="w-full max-w-sm">
        <div hlmCardHeader>
          <p class="text-muted-foreground text-xs font-medium tracking-wide uppercase">
            Secretaria de Saúde
          </p>
          <h1 hlmCardTitle class="text-xl">Gestão de Oferta Ambulatorial</h1>
          <p hlmCardDescription>Entre com seu e-mail institucional.</p>
        </div>
        <form hlmCardContent class="space-y-4" [formGroup]="form" (ngSubmit)="entrar()">
          <div class="space-y-1.5">
            <label hlmLabel for="email">E-mail</label>
            <input
              hlmInput
              id="email"
              type="email"
              autocomplete="username"
              formControlName="email"
              class="w-full"
            />
          </div>
          <div class="space-y-1.5">
            <label hlmLabel for="senha">Senha</label>
            <input
              hlmInput
              id="senha"
              type="password"
              autocomplete="current-password"
              formControlName="senha"
              class="w-full"
            />
          </div>
          <button hlmBtn type="submit" class="w-full" [disabled]="form.invalid || enviando()">
            {{ enviando() ? 'Entrando…' : 'Entrar' }}
          </button>
        </form>
      </section>
    </div>
  `,
})
export class LoginPage {
  private readonly autenticar = inject(AutenticarUsuarioUseCase);
  private readonly router = inject(Router);

  protected readonly enviando = signal(false);
  protected readonly form = inject(NonNullableFormBuilder).group({
    email: ['', [Validators.required, Validators.email]],
    senha: ['', Validators.required],
  });

  protected entrar(): void {
    if (this.form.invalid) {
      return;
    }
    this.enviando.set(true);
    this.autenticar.entrar(this.form.getRawValue()).subscribe({
      next: () => void this.router.navigate(['/painel']),
      error: () => this.enviando.set(false),
    });
  }
}
