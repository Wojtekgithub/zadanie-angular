import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-register',
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
})
export class RegisterComponent implements OnInit {
  registerForm!: FormGroup;
  provinces: string[] = ['Mazowieckie', 'Śląskie', 'Małopolskie', 'Wielkopolskie'];

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      age: [18, [Validators.min(18), Validators.max(101)]],
      street: ['', Validators.required],
      zip: ['', [Validators.required, Validators.pattern('[0-9]{2}-[0-9]{3}')]],
      city: ['', Validators.required],
      province: ['', Validators.required],
    });
  }

  onSubmit() {
    if (this.registerForm.valid) {
      console.log(this.registerForm.value);
      this.router.navigate(['/select-product']);
    }
  }
}
