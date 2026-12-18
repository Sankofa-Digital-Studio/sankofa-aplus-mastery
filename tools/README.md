# Static template build

Run `node tools/render.cjs /path/to/sankofa-visual-template-library` from the project root with esbuild, react and react-dom available to Node. Use a trusted local library checkout containing SiteFooter, Button and ActionGroup. The generated HTML is committed so that the offline build requires no React runtime.

Update site/release.js with a new id and short description for every published release. Add longer content in tools/release-notes.html. Keep the route and all new assets in site/sw.js. Run the update test before publishing. The bell counts unread release notices for this browser. Later defers the banner and leaves the notice unread until the release page is viewed.
