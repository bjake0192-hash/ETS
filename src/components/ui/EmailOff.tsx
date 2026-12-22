import { Fragment } from "react";

/**
 * Wraps contact email markup in Cloudflare's `email_off` markers so Scrape
 * Shield's "Email Address Obfuscation" leaves it untouched.
 *
 * Without this, Cloudflare rewrites the mailto anchor into a
 * `/cdn-cgi/l/email-protection#...` link, which crawlers see as a 404 and which
 * breaks whenever the decode script is blocked. React strips JSX comments, so
 * the markers are emitted as real HTML comment nodes via dangerouslySetInnerHTML.
 */
export default function EmailOff({ children }: { children: React.ReactNode }) {
  return (
    <Fragment>
      <span dangerouslySetInnerHTML={{ __html: "<!--email_off-->" }} />
      {children}
      <span dangerouslySetInnerHTML={{ __html: "<!--/email_off-->" }} />
    </Fragment>
  );
}
