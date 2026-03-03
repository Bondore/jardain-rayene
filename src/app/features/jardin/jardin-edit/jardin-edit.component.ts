import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { JardinService } from '../../../services/jardin.service';
import { Jardin } from '../../../models/jardin';

@Component({
  selector: 'app-jardin-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './jardin-edit.component.html',
  styleUrls: ['./jardin-edit.component.css']
})
export class JardinEditComponent implements OnInit {
  jardinForm!: FormGroup;
  jardinId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private jardinService: JardinService
  ) {}

  ngOnInit(): void {
    this.jardinForm = this.fb.group({
      id: ['', Validators.required],
      adresse: ['', [Validators.required, Validators.minLength(5)]],
      surface: ['', [Validators.required, Validators.min(50)]],
      dateEntretien: ['', Validators.required],
      statut: [false]
    });

    this.jardinId = this.route.snapshot.paramMap.get('id');
    if (this.jardinId) {
      const j: Jardin | undefined = this.jardinService.getById(this.jardinId);
      if (j) {
        this.jardinForm.patchValue(j);
      }
    }
  }

  onSubmit() {
    if (this.jardinForm.valid) {
      this.jardinService.update(this.jardinForm.value);
      console.log('Jardin mis à jour :', this.jardinForm.value);
    }
  }

}
