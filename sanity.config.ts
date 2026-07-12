"use client";

import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { presentationTool } from "sanity/presentation";
import { structureTool } from "sanity/structure";

import { apiVersion, dataset, isSanityConfigured, projectId } from "./sanity/env";
import { schema, singletonTypes } from "./sanity/schemaTypes";
import { structure } from "./sanity/structure";

// Sanity Studio requires a syntactically valid projectId to boot. Without one
// configured, fall back to a placeholder so /studio still renders locally
// (with a connection error inside the Studio UI) instead of crashing the app.
const studioProjectId = isSanityConfigured ? projectId : "placeholder";

export default defineConfig({
  basePath: "/studio",
  projectId: studioProjectId,
  dataset,
  schema,
  plugins: [
    structureTool({ structure }),
    presentationTool({
      previewUrl: {
        origin: typeof window !== "undefined" ? window.location.origin : "",
        preview: "/",
        draftMode: {
          enable: "/api/draft-mode/enable",
          disable: "/api/draft-mode/disable",
        },
      },
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
  document: {
    // Singletons: hide "duplicate"/"delete" actions and prevent creating extra copies.
    actions: (input, context) =>
      singletonTypes.has(context.schemaType)
        ? input.filter(
            ({ action }) => action && ["publish", "discardChanges", "restore"].includes(action),
          )
        : input,
    newDocumentOptions: (prev, { creationContext }) => {
      if (creationContext.type === "global") {
        return prev.filter((templateItem) => !singletonTypes.has(templateItem.templateId));
      }
      return prev;
    },
  },
});
