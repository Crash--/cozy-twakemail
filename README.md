# cozy-twakemail

## What is it

cozy-twakemail is the Twake Mail app of the Twake Workplace. Twake Mail runs at its own URL, the `mail.embedded-app-url` flag. This app opens it in its place, never in a frame, a link to `#/bridge/<path>` opening that page; the flagship app opens it in its in-app browser. With standalone apps (`apps.enable-standalone-apps`), the home and the bar open the flag URL directly (`standalone` manifest). Only http(s) URLs are opened.

## Install

You can then clone the app repository and install dependencies:

```sh
$ git clone https://github.com/cozy/cozy-twakemail.git
$ cd cozy-twakemail
$ yarn install
```
