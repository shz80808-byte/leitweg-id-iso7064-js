# leitweg-id-iso7064-js

Zero-dependency JavaScript (ESM) validator and ISO 7064 Mod 97-10 check-digit calculator for **German Leitweg-IDs** (`BT-10 BuyerReference` in XRechnung 3.0 / EN 16931), paired with a structured **JSON & CSV prefix table** covering Bund (`991`–`993`) and all 16 federal states (`01`–`16`).

> Reference data follows the public German **KoSIT** specification structure (`xrechnung.bund.de`). This repository is not affiliated with KoSIT or any government agency.

## Online Browser Tools (100% Local / Zero Upload)

Use these checks interactively in your browser on [ERechnungTools](https://erechnungtools.com/):
- [Leitweg-ID Prüfer (ISO 7064)](https://erechnungtools.com/leitweg-id)
- [Leitweg-ID finden (Bund & Länder)](https://erechnungtools.com/leitweg-id-finden)
- [XRechnung 3.0 XML Generator](https://erechnungtools.com/xrechnung-erstellen)
- [XRechnung Fehlercode-Finder (BR-DE)](https://erechnungtools.com/xrechnung-fehler)

## Usage (Node.js >= 18)

```js
import { validateLeitwegId, calculateCheckDigits } from './src/index.mjs';

console.log(validateLeitwegId('991-1234512345-98'));
// { valid: true, coarse: '991', fine: '1234512345', checkDigits: '98', ... }

console.log(calculateCheckDigits('05515-0'));
// '33'
```

## Run Tests

```bash
npm test
```

## License

MIT
