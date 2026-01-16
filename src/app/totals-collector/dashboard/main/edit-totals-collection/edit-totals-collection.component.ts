// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-edit-totals-collection',
//   templateUrl: './edit-totals-collection.component.html',
//   styleUrls: ['./edit-totals-collection.component.scss']
// })
// export class EditTotalsCollectionComponent implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }

// }

import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { TotalsCollectionService } from 'src/app/totals-collector/services/totals-collection.service';




@Component({
  selector: 'app-edit-totals-collection',
  templateUrl: './edit-totals-collection.component.html',
  styleUrls: ['./edit-totals-collection.component.sass'] // adjust if using .scss, .sass
})
export class EditTotalsCollectionComponent implements OnInit {

  editAccumulationForm: FormGroup;
  loading = false;

  // Optional fields flags (used in HTML *ngIf)
  showAccumulatorField = true;
  showRouteField = true;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<EditTotalsCollectionComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any, // data passed from parent component
    private totalsCollectionService: TotalsCollectionService
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.patchFormData();
  }

  // Initialize the form
  private initForm(): void {
    this.editAccumulationForm = this.fb.group({
      collectorId: [{ value: '', disabled: true }, Validators.required],
      milkQuantity: ['', Validators.required],
      session: ['', Validators.required],
      collectionDate: ['', Validators.required],
      accumulatorId: [''],
      routeFk: [''],
      ph: [''],
      density: [''],
      temperature: [''],
      resazurin: [''],
      smell: [''],
      sight: ['']
    });
  }

  // If editing, populate form with data
  private patchFormData(): void {
    if (this.data && this.data.entity) {
      this.editAccumulationForm.patchValue({
        collectorId: this.data.entity.collectorId,
        milkQuantity: this.data.entity.milkQuantity,
        session: this.data.entity.session,
        collectionDate: this.data.entity.collectionDate,
        accumulatorId: this.data.entity.accumulatorId,
        routeFk: this.data.entity.routeFk,
        ph: this.data.entity.ph,
        density: this.data.entity.density,
        temperature: this.data.entity.temperature,
        resazurin: this.data.entity.resazurin,
        smell: this.data.entity.smell,
        sight: this.data.entity.sight
      });
    }
  }

  // Close dialog without saving
  onClick(): void {
    this.dialogRef.close();
  }

  // Submit updated form
  onSubmit() {
    if (this.editAccumulationForm.valid) {
      this.loading = true;
  
      // Prepare data for backend
      const formValues = this.editAccumulationForm.getRawValue();
      const updateData = {
        ...formValues,
        id: this.data.entity.id,          
        quantity: Number(formValues.milkQuantity),
        session: formValues.session,
        smell: formValues.smell,
        density: formValues.density,
        ph: formValues.milkPH
        
      };
  
      this.totalsCollectionService.updateTotalsCollection(updateData).subscribe({
        next: (res) => {
          this.loading = false;
          this.dialogRef.close(true); // refresh table in parent
        },
        error: (err) => {
          this.loading = false;
          console.error('Error updating record', err);
        }
      });
    }
  }
  
  
}



