# 🎉 Seasonal Decoration

[🏠 Overview](../../) → [🎨 Website](../) → Seasonal Decoration

[![Blog](https://img.shields.io/badge/Blog-pc--fee.com-FE5200?style=for-the-badge)](https://pc-fee.com/blog/) [![Guide](https://img.shields.io/badge/Guide-Saisonschmuck-FE5200?style=for-the-badge)](https://pc-fee.com/saisonschmuck/) [![GitHub](https://img.shields.io/badge/GitHub-scripts-181717?style=for-the-badge&logo=github)](https://github.com/nephilim75/scripts/tree/main/website/saison) [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](../../LICENSE)

**One JavaScript file** that decorates a website in **winter**, at **Easter** and on **Halloween**, and switches itself on and off by date every year. No dependencies, no cookies, no requests to other servers.

---

## Quick Install

```bash
curl -fsSLO https://raw.githubusercontent.com/nephilim75/scripts/main/website/saison/saison.js
```

Downloads `saison.js` into the current folder. Upload it to your web space and add one line before `</body>`:

```html
<script src="/saison.js" defer></script>
```

---

## What it does

| Season | Period | Decoration |
|--------|--------|------------|
| Winter | December 1 to January 6 | Falling snow, snowdrifts in the corners |
| Easter | 14 days before Easter Sunday to Easter Monday (date is calculated) | Coloured eggs in the grass |
| Halloween | October 24 to 31 | Bats and pumpkins |

- The date is checked in the visitor's browser, so page caches do not get in the way.
- The decoration never intercepts clicks and is hidden from screen readers.
- Moving decoration comes with a stop button (labels are in German).
- With "reduce motion" enabled in the operating system, everything stands still until the visitor starts it.

## Preview

Append `?saison=winter`, `?saison=ostern` or `?saison=halloween` to any address of your site. `?saison=aus` turns the decoration off for that page view.

## Settings

At the top of the file:

| Setting | Meaning | Default |
|---------|---------|---------|
| `saisons` | Seasons to use, remove what you do not want | all three |
| `flocken` | Number of snowflakes on a large screen | `70` |
| `knopf` | Show the stop button | `true` |
| `ebene` | `z-index` of the decoration | `900` |

## WordPress

Put the file into the `js` folder of your child theme and load it in its `functions.php` (WordPress 6.3 or newer):

```php
add_action( 'wp_enqueue_scripts', function () {
	wp_enqueue_script(
		'saison',
		get_stylesheet_directory_uri() . '/js/saison.js',
		array(),
		'1.0',
		array( 'strategy' => 'defer', 'in_footer' => true )
	);
} );
```

## Security

The script works with a strict Content Security Policy. `script-src 'self'` and `style-src 'self'` are sufficient, `'unsafe-inline'` is not needed.

---

## Disclaimer

This script is provided "as is", without warranty of any kind. Use it at your
own risk. The author assumes no liability for damages, data loss, or other
consequences resulting from its use. Test it in a non-production environment
first.

---

## License

This project is licensed under the MIT License — see the
[LICENSE](../../LICENSE) file in the repository root.

<sub>This script was researched, written and iteratively revised at pc-fee.com with the help of AI models, and reviewed by a human before publication. All technical statements were checked against the official project documentation and source code. Please verify for yourself before using it in production.</sub>

<sub>[← Back to the overview](../)</sub>
