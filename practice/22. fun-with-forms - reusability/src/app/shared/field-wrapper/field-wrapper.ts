import { Component, computed, contentChild, input } from '@angular/core';
import { FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-field-wrapper',
  imports: [],
  templateUrl: './field-wrapper.html',
  styleUrl: './field-wrapper.scss',
})
export class FieldWrapper {
  readonly label = input.required<string>();
  readonly fieldDirective = contentChild.required(FormField);
  readonly #fieldState = computed(() => this.fieldDirective().state());
  readonly fieldErrors = computed(() => this.#fieldState().errors());
  readonly fieldRequired = computed(() => this.#fieldState().required());
}
