/**
 * Options for configuring the Mailgun email adapter.
 *
 * @interface AdapterOptions
 * @property {string} apiKey - The API key of Mailgun.
 * @property {string} domain - The domain which is set up in Mailgun.
 * @property {string} [baseUrl] - The API address of your region, api.eu.mailgun.net for the EU. The default is api.mailgun.net.
 */
export interface AdapterOptions {
  apiKey: string;
  domain: string;
  baseUrl?: string;
}
