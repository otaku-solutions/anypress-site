import Link from "next/link";
import { CARE_DEAL as CARE, dollars } from "@/lib/care";

/**
 * The Black Friday bar, above the header on every page. Hidden unless the deal is on (see lib/deal.ts); while it
 * shows, the affiliate bar in SiteHeader steps aside so there is one bar at a time.
 */
export function DealBar() {
  return (
    <aside className="announce deal-only" aria-label="Black Friday deal">
      <div className="in">
        <span className="pill">Black Friday</span>
        <span className="text-balance max-sm:hidden">
          Pay yearly by Mon Nov 30, 11:59pm&nbsp;PT and your first month of {CARE.name} is free ({dollars(CARE.monthly)} value).
        </span>
        <span className="text-balance sm:hidden">Pay yearly by Nov 30, 11:59pm&nbsp;PT and get a free month of {CARE.name}.</span>
        <Link href="/pricing#deal">
          <span className="max-sm:hidden">See yearly prices</span>
          <span className="sm:hidden">See prices</span> →
        </Link>
      </div>
    </aside>
  );
}
