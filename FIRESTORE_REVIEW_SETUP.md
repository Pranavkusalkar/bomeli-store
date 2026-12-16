# BOMELI customer review submissions

The Reviews page keeps its current featured-review carousel and adds a customer submission form below it. New submissions are stored in the Firestore `customerReviews` collection with `status: "pending"`. The public website cannot read, edit, delete, or publish submitted reviews.

## Vercel environment variables

These variables have now been added to the BOMELI Vercel project for Production, Preview and Development, using the existing Firebase project `bomeli-bc555`:

- `FIREBASE_PROJECT_ID`: the Firebase project ID.
- `FIREBASE_WEB_API_KEY`: the Firebase project's Web API key (Firebase Console → Project settings → General → Your apps).

The Web API key identifies the Firebase project; it is not an admin credential. Do not put a service-account private key or other admin credential in a `NEXT_PUBLIC_*` variable.

A fresh preview redeployment has been triggered after adding the variables.

## Deploy Firestore security rules

In Firebase Console → Firestore Database → Rules, publish the contents of the repository's `firestore.rules` file.

These rules allow unauthenticated review creation only when the submitted document has the expected fields, valid lengths and rating, and a `pending` status. Public reads and all public updates/deletes are denied. Do not replace these rules with open test-mode rules.

## Review moderation

In Firebase Console → Firestore Database → Data → `customerReviews`:

1. Inspect each new pending submission.
2. Reject spam, abusive content, personal information, or reviews that cannot be substantiated.
3. For a review you want to feature publicly, change its status to `approved`.
4. Only publish customer feedback with permission and a genuine customer experience. Do not treat the existing featured carousel as automatically verified by this form.

The current site does not yet dynamically load approved reviews or provide a moderation dashboard; moderation is performed in the Firebase Console. The form confirms receipt, not publication.

## Production checks before launch

- Confirm the Firebase project and Firestore database are the intended production project.
- Confirm the two Vercel environment variables are set for Production.
- Publish the Firestore rules above.
- Redeploy the Vercel application.
- Submit a test review and confirm it appears in Firestore with `status: pending`.
- Confirm the public form cannot read or alter Firestore documents.
