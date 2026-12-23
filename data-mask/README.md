# Data Mask

Ink Veil uses an original manga archivist with a physical ink roller. The manuscript proof contains actual redacted ink strips and the speech panel reports exact redaction regions.

A local text-redaction preview styled as an inked manuscript proof. Select email, ID token, and an optional exact case-sensitive custom phrase. Overlapping patterns become one redaction region; the displayed replacement and downloaded UTF-8 text both contain only the redacted version. The original remains editable locally, allowing reversibility. Uncheck a pattern to restore its text in the preview.

## Install (reserved name; not yet on npm)

`npm install @brajesh31-dev/hushgrid-data-mask`

Pack locally using `npm pack ./data-mask`, install the resulting archive, or serve this component's directory. No external dependencies. No data is sent anywhere. The pattern set is deliberately limited: it does not detect every form of sensitive information and is not a security guarantee. Review the preview before sharing the downloaded file.

Keyboard: use Tab, Space and native editing commands. The preview is focusable and scrollable. Restore sample clears the local custom phrase and returns fictional sample data.

The bubbling `hushgrid-mask-change` event provides redacted text and count. The source text is never included in the event.

Artwork: original generated manga ink archivist.
