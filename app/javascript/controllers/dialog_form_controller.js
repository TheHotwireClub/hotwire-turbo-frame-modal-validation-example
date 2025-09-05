import { Controller } from "@hotwired/stimulus";

// Connects to data-controller="dialog-form"
export default class extends Controller {
  async handleSuccess(e) {
    const { ok, url } = e.detail.fetchResponse.response;

    if (ok) {
      Turbo.visit(url, { action: "replace" });
    }
  }
}
