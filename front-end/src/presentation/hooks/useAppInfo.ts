import { fetchAppInfo } from "@/infrastructure/http/app-info";
import { useEffect, useState } from "react";

export function useAppInfo() {
  const [versionLabel, setVersionLabel] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetchAppInfo()
      .then((info) => {
        if (!cancelled) setVersionLabel(info.version_label);
      })
      .catch(() => {
        if (!cancelled) setVersionLabel(null);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { versionLabel };
}
