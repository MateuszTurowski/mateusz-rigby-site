import { TOOL_GROUPS } from "@/content/site-data";

export default function ToolsTechSection() {
  return (
    <section
      id="narzedzia"
      className="bg-white text-[#090909] border-b border-[#eeeeee] py-16 md:py-20"
    >
      <div className="rigby-container">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-[0.08em] text-[#0e6d3c] mb-2">
            Warsztat codzienny
          </p>
          <h2 className="font-heading text-3xl md:text-[40px] leading-[1.2] text-[#090909]">
            Narzędzia i technologie
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-[#e2e2e2]">
          {TOOL_GROUPS.map((group, idx) => (
            <div
              key={group.category}
              className={`p-6 md:p-7 border-[#e2e2e2] ${
                idx < TOOL_GROUPS.length - 1 ? "border-b lg:border-b" : ""
              } ${idx % 3 !== 2 ? "lg:border-r" : ""} ${
                idx % 2 === 0 ? "md:border-r lg:border-r" : "md:border-r-0"
              }`}
            >
              <h3 className="font-heading text-lg text-[#090909] mb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const isHighlight = item.includes("Medusa.js");
                  return (
                    <span
                      key={item}
                      className={`px-3 py-1.5 text-xs md:text-[13px] border ${
                        isHighlight
                          ? "bg-[#effef5] border-[#0a8b48] text-[#014223] font-medium"
                          : "bg-[#f7f7f7] border-[#e2e2e2] text-[#090909]"
                      }`}
                    >
                      {item}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
