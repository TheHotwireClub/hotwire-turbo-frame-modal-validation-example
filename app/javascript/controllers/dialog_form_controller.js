import { Controller } from "@hotwired/stimulus";

// Connects to data-controller="dialog-form"
export default class extends Controller {
  prepareSubmission(e) {
    const { headers } = e.detail.formSubmission.fetchRequest;
    headers["X-Dialog-Form"] = true;
  }

  async handleSuccess(e) {
    const { location, succeeded } = e.detail.fetchResponse;

    if (succeeded) {
      Turbo.visit(location, { action: "replace" });
    }
  }
}
