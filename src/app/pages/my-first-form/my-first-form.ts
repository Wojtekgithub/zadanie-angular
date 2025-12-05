import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-my-first-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './my-first-form.html',
  styleUrl: './my-first-form.css',
})
export class MyFirstForm {

  form = new FormGroup({
    type: new FormControl('invoice'),
    tofrom: new FormControl(''),
    details: new FormControl(''),
    amount: new FormControl<number | null>(null),
  });


  dane = '...';

  pobierz() {
    const val = this.form.value;

    this.dane = `
    Typ: ${val.type}
    Kto: ${val.tofrom}
    Szczegóły: ${val.details}
    Kwota: ${val.amount}
    `;
  }


}