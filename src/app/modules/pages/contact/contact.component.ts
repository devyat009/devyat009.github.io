import { Component, ChangeDetectionStrategy } from "@angular/core";

import { FormsModule, NgForm } from "@angular/forms";
import { TranslateModule } from "@ngx-translate/core";
import { FooterComponent } from "src/app/shared/components/footer/footer.component";
import { CopyEmailBtnComponent } from "src/app/shared/components/copy-email-btn/copy-email-btn.component";

@Component({
  selector: 'contact-page',
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    FormsModule,
    TranslateModule,
    FooterComponent,
    CopyEmailBtnComponent
  ]
})
export class ContactComponent {
  formData = {
    name: '',
    email: '',
    service: '',
    message: ''
  };

  isSubmitting = false;
  submitted = false;
  validationError = false;

  private getServiceLabel(serviceKey: string): string {
    const labels: Record<string, string> = {
      frontend: 'Desenvolvimento Front-End',
      backend: 'Desenvolvimento Back-End',
      fullstack: 'Desenvolvimento Full Stack',
      mobile: 'Aplicativo Mobile',
      other: 'Outro / Consultoria'
    };
    return labels[serviceKey] || serviceKey || 'Contato Geral';
  }

  onSubmit(form: NgForm) {
    this.submitted = false;
    if (form.invalid) {
      form.control.markAllAsTouched();
      this.validationError = true;
      return;
    }

    this.validationError = false;
    this.isSubmitting = true;
    setTimeout(() => {
      this.isSubmitting = false;
      this.submitted = true;
      const serviceName = this.getServiceLabel(this.formData.service);
      const subject = encodeURIComponent(`Contato Portfolio: ${this.formData.name} - ${serviceName}`);
      const body = encodeURIComponent(`Nome: ${this.formData.name}\nE-mail: ${this.formData.email}\nServiço: ${serviceName}\n\nMensagem:\n${this.formData.message}`);

      window.location.href = `mailto:stanleyhigor1@gmail.com?subject=${subject}&body=${body}`;
    }, 350);
  }

  resetForm(form: NgForm) {
    form.resetForm({ name: '', email: '', service: '', message: '' });
    this.submitted = false;
    this.validationError = false;
  }
}
