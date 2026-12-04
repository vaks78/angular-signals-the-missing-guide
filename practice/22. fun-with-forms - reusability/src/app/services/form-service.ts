import { Injectable } from "@angular/core";
import { ChildFieldContext, PathKind, SchemaPathTree } from "@angular/forms/signals";
import { ReviewItem } from "../models/dinner-review.model";

@Injectable({providedIn: 'root'})
export class FormService {

    validateTree(path: SchemaPathTree<ReviewItem, PathKind.Child>,
        ctx: ChildFieldContext<ReviewItem>) {
        const rating = ctx.valueOf(path.rating);
        const recommendation = ctx.valueOf(path.recommendation);
        if (rating >= 4 && recommendation === 'not-recommend'){
            return[
            {
                kind: 'rating-conflict',
                message: 'Rating Conflict',
                fieldTree: ctx.fieldTree.rating,
            },
            {
                kind: 'rating-conflict',
                message: 'Rating Conflict',
                fieldTree: ctx.fieldTree.recommendation,
            },
            ];
        }

        return undefined;
    }
}