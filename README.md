<a href="https://dochertydev.github.io/Salesforce-Barcode-Scanner/"><img src="images/apple-touch-icon.png" width="76" height="76" alt="Open the Salesforce Barcode Scanner guide"></a>

# Salesforce Barcode Scanner

Scan. Track. Act. Create a QR formula field, install the UnofficialSF scanner package, build the Screen Flow and add it to a Lightning app. Follow the original Asset example for single or continuous scans. No clone required.

**[Open the setup guide](https://dochertydev.github.io/Salesforce-Barcode-Scanner/)**

[![Desktop preview of the setup guide with step navigation and prerequisites](images/guide-desktop.png)](https://dochertydev.github.io/Salesforce-Barcode-Scanner/)

## Package installation

[Read step 2](https://dochertydev.github.io/Salesforce-Barcode-Scanner/#input) and [Josh Dayment’s package article](https://unofficialsf.com/from-josh-dayment-barcode-scanning-component-for-flow/) before installing. These are the original installer links. Test with limited access in a sandbox first.

- [Sandbox Org Package](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t5G000004fz7hQAA)
- [Production Org Package](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t5G000004fz7hQAA)

The QR formula sends the encoded value to an external service. Salesforce [lists the Flow Data Table as incompatible with mobile devices](https://help.salesforce.com/s/articleView?id=sf.flow_ref_elements_screencmp_data_table.htm&language=en_US&type=5). The guide preserves the original steps and explains these limitations separately.

## Run the guide locally

Choose **Code → Download ZIP** on GitHub or use your local checkout. Extract it and open [docs/index.html](docs/index.html) in a browser. GitHub’s file viewer displays HTML source. There is no build step. If local HTML is blocked, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs` from the project root and open `http://127.0.0.1:8000/`.

This is an independent tutorial. It contains no deployable Flow, package or LWC source. The original org is unavailable. The walkthrough has not been retested in a current org. The [original guide](https://github.com/DochertyDev/Salesforce-Barcode-Scanner/blob/9e4624db70c165b8053357c94b260ce7f8b95740/README.md) and its screenshot are the sources for this guide.

The static site is self-contained under `docs/` for GitHub Pages. [MIT license](LICENSE).
