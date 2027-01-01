import type { AnchorHTMLAttributes } from "react";
import { Link } from "react-router-dom";

/** One link for every kind of address: page (router), #section, or another site (new tab). */
const Go = ({ href, children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) =>
  href.startsWith("/") ? <Link to={href} {...rest}>{children}</Link>
  : href.startsWith("http") ? <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>
  : <a href={href} {...rest}>{children}</a>;

export default Go;
