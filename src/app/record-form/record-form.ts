import { Component, ElementRef, viewChild, afterNextRender, computed, effect, inject, input } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { RecordService } from '../services/record';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';

function noWhitespaceValidator(control: AbstractControl) {
  if (control.value !== '' && control.value.trim() === '') {
    return { whitespace: true };
  }

  return null;
}

function artistTitleValidator(group: AbstractControl)  {
  const artist = group.get('artistName')?.value;
  const title = group.get('collectionName')?.value;

  if (artist && title && artist.trim().toLowerCase() === title.trim().toLowerCase()) {
    return { artistTitleMatch: true };
  }

  return null;
}

@Component({
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule, ],
  selector: 'app-record-form',
  styleUrl: './record-form.css',
  templateUrl: './record-form.html',
})
export class RecordForm {
  private fb = inject(FormBuilder);
  private recordService = inject(RecordService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  id = input<string>();

  protected isEditMode = computed(() => this.id() !== undefined);

  firstField = viewChild<ElementRef<HTMLInputElement>>('firstField');

  protected recordForm = this.fb.nonNullable.group({
    artistName: ['', Validators.required],
    collectionName: ['', [
      Validators.required,
      Validators.minLength(2),
      noWhitespaceValidator
    ]],
    primaryGenreName: ['Rock', Validators.required],
    releaseDate: [''],
    artworkUrl100: [''],
  }, { validators: artistTitleValidator });

  constructor() {
    //afterNextRender is used instead of ngOnInit because the input needs to be rendered before it can receive focus.
    afterNextRender(() => {
      this.firstField()?.nativeElement.focus();
    });

    effect(() => {
      const id = this.id();

      if (id === undefined) {
        return;
      }

      const record = this.recordService.getRecord(Number(id));

      if (record) {
        this.recordForm.patchValue(record);
      }
    });
  }

  protected onSubmit(): void {
    if (this.recordForm.invalid) {
      return;
    }

    const formValue = this.recordForm.getRawValue();
    const collectionId = this.isEditMode() ? Number(this.id()) : this.recordService.nextId();

    if (this.isEditMode()) {
      this.recordService.updateRecord({ collectionId, ...formValue });
      this.snackBar.open('Record updated', 'OK', { duration: 2000 });
    } else {
      this.recordService.addRecord({ collectionId, ...formValue });
      this.snackBar.open('Record added', 'OK', { duration: 2000 });
    }

    this.recordForm.reset();
    this.router.navigate(['/records', collectionId]);
  }
}
