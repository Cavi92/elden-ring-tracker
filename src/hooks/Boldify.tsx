import { type ReactNode } from "react";
export function Boldify(text: string): (string | ReactNode)[] {
  return text.split(/(\*[^*]+\*)/g).map((part, i) => {
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <span key={i} className="font-bold">
          {part.slice(1, -1)}
        </span>
      );
    }
    return part;
  });
}
