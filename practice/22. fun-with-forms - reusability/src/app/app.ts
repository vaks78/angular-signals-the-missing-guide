import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DinnerReview } from './models/dinner-review.model';
import {
  disabled,
  email,
  FormField,
  form,
  max,
  min,
  required,
  submit,
  validate,
  validateTree,

} from '@angular/forms/signals';
import { ReviewsService } from './services/reviews-service';
import { FieldWrapper } from './shared/field-wrapper/field-wrapper';
import { FormService } from './services/form-service';
import { ReviewItemForm } from './shared/review-item-form/review-item-form';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormField, FieldWrapper, ReviewItemForm],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  readonly #reviewsService = inject(ReviewsService);
  readonly #formService = inject(FormService);
  readonly submittedSuccessfully = signal(false);
  readonly #ratingCategories = signal(['food', 'service'] as const).asReadonly();


  readonly model = signal<DinnerReview>({
    username: 'Kobi Hari',
    role: 'user',
    email: 'kobi2294@yahoo.com',
    description: 'The dinner was very nice, we enjoyed it so much',
    food: 
      {
        // aspect: 'Food',
        rating: 4,
        recommendation: 'recommend',
      },
    service:
      {
        // aspect: 'Service',
        rating: 5,
        recommendation: 'recommend',
      },
  });

  readonly reviewForm = form(this.model, (path) => {
    required(path.username, {
      message: 'Username is required',
    });
    required(path.email, {
      message: 'Email is required',
      when: (ctx) => ctx.valueOf(path.role) !== 'author',
    });
    email(path.email, {
      message: 'Email is not in the correct format',
    });
    disabled(path, ctx => ctx.state.submitting());
    validate(path.description, (ctx) => {
      const value = ctx.value();
      const threshold = ctx.valueOf(path.role) === 'author' ? 10 : 5;

      // check that there are at least 10 words
      const wordCount = value.trim().split(/\s+/).length;
      if (wordCount < threshold) {
        return {
          kind: 'min-words',
          message: `Description needs to be at least ${threshold} words long (currently there are ${wordCount} words)`,
        };
      }

      return undefined;
    });

    this.#ratingCategories().forEach((category) => {
      min(path[category].rating, 1, {
        message: 'Min 1',
      });
      max(path[category].rating, 5, {
        message: 'Max 5',
      });
    });

    validateTree(path.food, (ctx) => {
      return this.#formService.validateTree(path.food, ctx);
    });

    validateTree(path.service, (ctx) => {
      return this.#formService.validateTree(path.service, ctx);
    });
  });

  onSubmit() {
    submit(this.reviewForm, async frm => {
      console.log('starting to submit the form');
      const res = await this.#reviewsService.submitReview(frm);
      if (!res) {
        this.submittedSuccessfully.set(true);
      }
      return res;
    })
  }



}
