import { clubCopy as uiCopy } from "../../../content/copy/club.ts";
import { formatCopy } from "../../../content/copy/format.ts";
import { clubHistoryEntries } from "@/content/club-history";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { groupHistoryByYear } from "../history";

export function ClubTimeline() {
  const history = groupHistoryByYear(clubHistoryEntries);

  return (
    <section
      aria-labelledby="club-history-heading"
      className="scroll-mt-40 py-14"
      id="history"
    >
      <Container>
        <Card className="overflow-hidden">
          <CardContent className="p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-6">
              <div className="max-w-2xl space-y-3">
                <p className="text-sm font-semibold text-primary">
                  {uiCopy.clubTimeline.description}
                </p>
                <h2
                  className="text-2xl font-semibold tracking-normal sm:text-3xl"
                  id="club-history-heading"
                >
                  {uiCopy.clubTimeline.heading}
                </h2>
                <p className="text-base leading-7 text-neutral-600 dark:text-neutral-300">
                  {uiCopy.clubTimeline.description2}
                </p>
              </div>
              {clubHistoryEntries.length > 0 ? (
                <p className="rounded-full border border-border bg-background px-3 py-1.5 text-sm font-medium">
                  {formatCopy(uiCopy.clubTimeline.recordCount, {
                    count: clubHistoryEntries.length,
                  })}
                </p>
              ) : null}
            </div>
            {history.length > 0 ? (
              <ol className="divide-y divide-border">
                {history.map(({ year, events }) => (
                  <li
                    className="grid min-w-0 gap-6 py-8 last:pb-0 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-8"
                    key={year}
                  >
                    <h3 className="text-2xl font-semibold tabular-nums text-primary">
                      <time dateTime={String(year)}>
                        {formatCopy(uiCopy.clubTimeline.yearLabel, { year })}
                      </time>
                    </h3>
                    <ol className="space-y-3 border-l-2 border-primary/25 pl-4 sm:pl-6">
                      {events.map((event) => (
                        <li
                          className="min-w-0 rounded-lg border border-border bg-background p-5"
                          key={event.id}
                        >
                          <time
                            className="text-sm font-semibold tabular-nums text-primary"
                            dateTime={
                              event.month
                                ? `${year}-${String(event.month).padStart(2, "0")}`
                                : String(year)
                            }
                          >
                            {event.month
                              ? formatCopy(uiCopy.clubTimeline.monthLabel, {
                                  month: event.month,
                                })
                              : formatCopy(uiCopy.clubTimeline.yearLabel, { year })}
                          </time>
                          <h4 className="mt-2 text-lg font-semibold leading-7 [overflow-wrap:anywhere]">
                            {event.title}
                          </h4>
                          {event.description ? (
                            <p className="mt-2 whitespace-pre-line text-base leading-7 text-neutral-600 [overflow-wrap:anywhere] dark:text-neutral-300">
                              {event.description}
                            </p>
                          ) : null}
                        </li>
                      ))}
                    </ol>
                  </li>
                ))}
              </ol>
            ) : (
              <div className="flex flex-col items-center px-2 py-10 text-center sm:py-14">
                <span className="mb-4 flex size-12 items-center justify-center rounded-xl border border-border bg-background text-primary">
                  <svg
                    aria-hidden="true"
                    className="size-6"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <rect height="16" rx="2" width="18" x="3" y="5" />
                    <path d="M16 3v4M8 3v4M3 11h18M8 15h2M14 15h2" />
                  </svg>
                </span>
                <h3 className="text-lg font-semibold">
                  {uiCopy.clubTimeline.emptyHeading}
                </h3>
                <p className="mt-2 max-w-md text-base leading-7 text-neutral-600 dark:text-neutral-300">
                  {uiCopy.clubTimeline.emptyDescription}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </Container>
    </section>
  );
}
