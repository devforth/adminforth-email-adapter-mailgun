import type { EmailAdapter } from "adminforth";
import type { AdapterOptions } from "./types.js";
import formData from "form-data";
import Mailgun from "mailgun.js";

const URL_SCHEME_RE = /^https?:\/\//;

export default class EmailAdapterMailgun implements EmailAdapter {
  options: AdapterOptions;

  constructor(options: AdapterOptions) {
    this.options = options;
  }

  async validate() {
    if (!this.options.apiKey) {
      throw new Error("Mailgun apiKey is required");
    }
    if (!this.options.domain) {
      throw new Error("Mailgun domain is required");
    }
  }

  async sendEmail(
    from: string,
    to: string,
    text: string,
    html: string | undefined,
    subject: string
  ): Promise<{ error?: string; ok?: boolean }> {
    const mailgun = new Mailgun(formData);
    const client = mailgun.client({
      username: "api",
      key: this.options.apiKey,
      timeout: 30_000,
      // baseUrl is accepted both as a host and as a full URL
      url: this.options.baseUrl
        ? `https://${this.options.baseUrl.replace(URL_SCHEME_RE, "")}`
        : "https://api.mailgun.net",
    });

    try {
      await client.messages.create(this.options.domain, {
        from,
        to,
        subject,
        text,
        ...(html ? { html } : {}),
      });
      return { ok: true };
    } catch (error: any) {
      console.error("Mailgun send error:", error);
      return {
        error: "Failed to send email",
        ok: false,
      };
    }
  }
}
