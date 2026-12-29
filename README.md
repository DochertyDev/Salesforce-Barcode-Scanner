<a href="https://dochertydev.github.io/Salesforce-Barcode-Scanner/"><img src="images/apple-touch-icon.png" width="76" height="76" alt="Open the Salesforce Barcode Scanner guide"></a>

# Salesforce Barcode Scanner

Build a phone-friendly Screen Flow that reads an asset label, checks the match and shows the result. Start read-only in a sandbox. Record updates and batch scanning are optional.

**[Open the setup guide](https://dochertydev.github.io/Salesforce-Barcode-Scanner/)**

[![Desktop preview of the setup guide with step navigation and prerequisites](images/guide-desktop.png)](https://dochertydev.github.io/Salesforce-Barcode-Scanner/)

## Run the guide locally

Choose **Code → Download ZIP** on GitHub or use your local checkout. Extract it and open [docs/index.html](docs/index.html) in a browser. GitHub’s file viewer displays HTML source. There is no build step. If local HTML is blocked, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs` from the project root and open `http://127.0.0.1:8000/`.

1. Prepare a fictional Asset and a private test label.
2. Choose manual input or an approved scanner, then build and check the lookup.
3. Test on a phone before considering writes or multiple labels.

You’ll need a Salesforce test org, a Flow builder and a restricted test user. Camera testing also needs a compatible phone and a reviewed scanner component. The tutorial explains the [UnofficialSF package](https://unofficialsf.com/from-josh-dayment-barcode-scanning-component-for-flow/) and its limitations.

This is an independent tutorial. It contains no deployable Flow, package or LWC source. The original org is unavailable. The revised procedure has not been run in an org. The [original guide](https://github.com/DochertyDev/Salesforce-Barcode-Scanner/blob/9e4624db70c165b8053357c94b260ce7f8b95740/README.md) and its screenshot document the earlier approach.

The static site is self-contained under `docs/` for GitHub Pages. [MIT license](LICENSE).
