'use client'

import { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";

export const CalEmbed = () => {
    useEffect(() => {
        (async function () {
          const cal = await getCalApi({ namespace: "project-call" });
          cal("ui", {
            hideEventTypeDetails: false,
            layout: "month_view",
            styles: {
              branding: { brandColor: "#000000" },
            },
          });
        })();
      }, []);
      return (
        <div className="App">
          <button data-cal-namespace="project-call" data-cal-link="shaah1d/project-call" data-cal-config='{"layout": "month_view"}'>
            Book me
          </button>
        </div>
      );
}
