# donation.kbnupes.com

Corporate sponsorship page for Krimson Cheer and the Kappa Beta Scholarship Endowment Fund.

The page uses the same maroon, cream, and gold visual system as [sponsor.kbnupes.com](https://sponsor.kbnupes.com/) and the same Wix Headless checkout flow. Only the four corporate tiers from $500 to $5,000 are offered.

## Local preview

```bash
python3 -m http.server 8080
```

Then open `http://127.0.0.1:8080/`.

## Adding a sponsor logo

1. Place a cream (`#FBF6EC`) monochrome PNG on a transparent background in `assets/logos/`.
2. Add an entry to `sponsors.json`.
3. The Sponsors section renders every listed logo, centered, and stays ready for additional corporate marks.
