import { Loader2 } from "lucide-react";

interface ToolCallBadgeProps {
  toolName: string;
  args: Record<string, unknown>;
  state: "partial-call" | "call" | "result";
}

function getLabel(toolName: string, args: Record<string, unknown>): string {
  const filename = (path: unknown) => {
    if (typeof path !== "string" || !path) return null;
    return path.split("/").filter(Boolean).pop() ?? path;
  };

  if (toolName === "str_replace_editor") {
    const name = filename(args.path);
    switch (args.command) {
      case "create":    return name ? `Creating ${name}` : "Creating file";
      case "str_replace":
      case "insert":    return name ? `Editing ${name}` : "Editing file";
      case "view":      return name ? `Reading ${name}` : "Reading file";
      case "undo_edit": return name ? `Reverting ${name}` : "Reverting file";
      default:          return name ? `Working on ${name}` : "Working on file";
    }
  }

  if (toolName === "file_manager") {
    const name = filename(args.path);
    const newName = filename(args.new_path);
    switch (args.command) {
      case "rename": return name && newName ? `Renaming ${name} → ${newName}` : "Renaming file";
      case "delete": return name ? `Deleting ${name}` : "Deleting file";
      default:       return "Managing files";
    }
  }

  return "Processing...";
}

export function ToolCallBadge({ toolName, args, state }: ToolCallBadgeProps) {
  const isDone = state === "result";
  const label = getLabel(toolName, args);

  return (
    <div className="inline-flex items-center gap-2 mt-2 px-3 py-1.5 bg-neutral-50 dark:bg-neutral-700 rounded-lg text-xs font-mono border border-neutral-200 dark:border-neutral-600">
      {isDone ? (
        <div className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
      ) : (
        <Loader2 className="w-3 h-3 animate-spin text-blue-600 shrink-0" />
      )}
      <span className="text-neutral-700 dark:text-neutral-300">{label}</span>
    </div>
  );
}
