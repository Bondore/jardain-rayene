import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { JardinService } from '../../../services/jardin.service';

@Component({
  selector: 'app-jardin-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './jardin-add.component.html',
  styleUrls: ['./jardin-add.component.css']
})
export class JardinAddComponent implements OnInit {

  jardinForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private jardinService: JardinService
  ) {}

  ngOnInit(): void {
    this.jardinForm = this.fb.group({
      id: ['', Validators.required],
      adresse: ['', [
        Validators.required,
        Validators.minLength(5)
      ]],
      surface: ['', [
        Validators.required,
        Validators.min(50)
      ]],
      dateEntretien: ['', Validators.required],
      statut: [false]
    });
  }

  onSubmit() {
    if (this.jardinForm.valid) {
      this.jardinService.add(this.jardinForm.value);
      console.log("Jardin ajouté :", this.jardinForm.value);
      this.jardinForm.reset();
    }
  }
}