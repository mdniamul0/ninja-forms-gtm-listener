# Ninja Forms GTM Event Listener

**Free Google Tag Manager listener for Ninja Forms tracking. It fires `ninja_form_submit` only when Ninja Forms accepts a real entry, so you can track form leads in GA4, Google Ads and Meta.**

![Ninja Forms GTM Event Listener](docs/banner.png)

Full guide, install video and copy button: https://mdniamul.com/gtm-event-listeners/ninja-forms-gtm-listener/

## What it does

Ninja Forms 3+ sends entries with AJAX, so there is no page reload and no thank-you page to track. When the server answers, Ninja Forms fires the jQuery event `nfFormSubmitResponse`. This listener binds to it and pushes:

```js
{
  event: 'ninja_form_submit',
  form_id: '2',
  form_name: 'Free Audit Request',
  page_path: '/contact/'
}
```

Built-in safety:

- No push when the server returns errors (empty required field, spam check, failed validation)
- Counts each entry once, even if the response comes twice
- One copy only when the tag fires twice
- Works when GTM loads before jQuery (waits up to 10 seconds)
- No crash on forms without the Store Submission action
- Never sends email, name, phone or message text

## Install in 6 steps

1. Keep Ninja Forms 3 or newer on your WordPress site, with the form on the page.
2. GTM → Tags → New → Custom HTML. Paste `ninja-forms-gtm-listener.html`, trigger All Pages.
3. Triggers → New → Custom Event, event name `ninja_form_submit`.
4. Variables → New → Data Layer Variable: `form_id`, `form_name`.
5. Fire your GA4 event, Google Ads conversion or Meta Pixel Lead on that trigger.
6. Preview, send a test entry, check `ninja_form_submit` fires once, then Publish.

## Files

| File | What it is |
|---|---|
| `ninja-forms-gtm-listener.html` | Ready to paste into a GTM Custom HTML tag |
| `ninja-forms-gtm-listener.js` | Same code without the `<script>` tags |
| `examples/sample-datalayer-output.json` | What the push looks like |

## Videos

- Install the free code: https://mdniamul.com/gtm-event-listeners/ninja-forms-gtm-listener/#install-video
- What the advanced version collects: https://mdniamul.com/gtm-event-listeners/ninja-forms-gtm-listener/#advanced

## Need more data? Advanced version

The advanced version adds the submission ID, success message and redirect info, hashed email, phone and name from the form (SHA-256), hidden field values, UTM values, every ad click ID, first-party cookies, IP location and a unique event_id, ready for Google Ads Enhanced Conversions, Meta CAPI, TikTok Events API and server-side GTM.

It comes with a setup video, a PDF guide and a GTM import file in your client portal. Price on request:

- WhatsApp: https://api.whatsapp.com/send?phone=8801776485758
- Book a call: https://calendly.com/mdniamul
- All listeners: https://mdniamul.com/gtm-event-listeners/

Want another form tracked? Try the free form tracking listener generator: https://mdniamul.com/free-form-tracking-listener-generator/

## Troubleshooting

- **No event:** the form is not Ninja Forms 3+, or jQuery is missing on the page.
- **Event on every click:** you still have an old click or form-submit trigger. Remove it.
- **See what Ninja Forms sends:** `jQuery(document).on('nfFormSubmitResponse', function (e, r) { console.log(r); });`

## About

Built by MD Niamul, Conversion Tracking and Server-Side Tracking Specialist. Founder of Digital Soldier Agency and official Stape partner.

[Website](https://mdniamul.com/) · [Free GTM listeners](https://mdniamul.com/gtm-event-listeners/) · [Book a call](https://calendly.com/mdniamul) · [LinkedIn](https://www.linkedin.com/in/mdniamul/)

## License

MIT. Free to use on your own and your clients' sites. See LICENSE. Ninja Forms is a trademark of its owner. This project is not made by Ninja Forms.
