import { Component, input } from '@angular/core';
import { ReviewItem } from '../../models/dinner-review.model';
import { FieldWrapper } from '../field-wrapper/field-wrapper';
import { FieldTree, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-review-item-form',
  imports: [FieldWrapper, FormField],
  templateUrl: './review-item-form.html',
  styleUrl: './review-item-form.scss',
})
export class ReviewItemForm {
  readonly header = input.required<string>();
  readonly fieldTree = input.required<FieldTree<ReviewItem>>();

}
