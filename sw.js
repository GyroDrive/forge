"use strict";

const VERSION = "7.0.0";
const SCOPE = self.registration.scope;
const PREFIX = "forge-pwa-" + encodeURIComponent(SCOPE) + "-";
const CACHE_NAME = PREFIX + VERSION;

const CORE_FILES = [
  "./index.html",
  "./forge.html",
  "./manifest.json",
  "./icon.png"
];

function absolute(path) {
  return new URL(path, SCOPE).href;
}

const INDEX_URL = absolute("./index.html");
const ROOT_URL = absolute("./");

const ALLOWED = new Set(
  CORE_FILES.map(absolute)
);

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);

    try {
      await Promise.all(
        CORE_FILES.map(async path => {
          const url = absolute(path);
          const response = await fetch(url, {
            cache: "reload",
            credentials: "same-origin"
          });

          if (!response.ok) {
            throw new Error(
              "FORGE could not cache " + path +
              " (" + response.status + ")"
            );
          }

          if (path === "./forge.html") {
            const text = await response.clone().text();

            if (
              !text.includes("FORGE_PATCH_VERSION_5") ||
              !text.includes("FORGE_RECIPE_VERSION_7") ||
              !text.includes("function nutritionPage()")
            ) {
              throw new Error("Unexpected application source");
            }
          }

          if (path === "./index.html") {
            const text = await response.clone().text();

            if (!text.includes("forge-loader") || !text.includes('var VERSION="7.0";')) {
              throw new Error("Unexpected launcher source");
            }
          }

          if (path === "./manifest.json") {
            const manifest = await response.clone().json();

            if (manifest.short_name !== "FORGE") {
              throw new Error("Unexpected manifest");
            }
          }

          if (path === "./icon.png") {
            const type = response.headers.get("content-type") || "";

            if (!type.includes("image/png")) {
              throw new Error("Invalid application icon");
            }
          }

          await cache.put(url, response);
        })
      );
    } catch (error) {
      await caches.delete(CACHE_NAME);
      throw error;
    }
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const names = await caches.keys();

    await Promise.all(
      names
        .filter(name =>
          name.startsWith(PREFIX) &&
          name !== CACHE_NAME
        )
        .map(name => caches.delete(name))
    );

    await self.clients.claim();
  })());
});

self.addEventListener("message", event => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    event.waitUntil(self.skipWaiting());
  }
});

self.addEventListener("fetch", event => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);
  const scope = new URL(SCOPE);

  if (url.origin !== scope.origin) return;
  if (!url.pathname.startsWith(scope.pathname)) return;

  url.hash = "";
  url.search = "";

  let key = url.href;

  if (key === ROOT_URL) key = INDEX_URL;

  if (!ALLOWED.has(key)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(key);

    if (cached) return cached;

    try {
      const response = await fetch(request);

      if (response.ok) {
        await cache.put(key, response.clone());
      }

      return response;
    } catch (error) {
      if (request.mode === "navigate") {
        return new Response(
          "<!doctype html>" +
          "<html lang='en'><head>" +
          "<meta name='viewport' content='width=device-width,initial-scale=1'>" +
          "<title>FORGE Offline</title></head>" +
          "<body style='background:#0b1020;color:white;" +
          "font-family:system-ui;padding:30px'>" +
          "<h1>FORGE</h1>" +
          "<p>The application is not cached on this device yet.</p>" +
          "<p>Reconnect to the internet and open FORGE again.</p>" +
          "</body></html>",
          {
            status: 503,
            headers: {
              "Content-Type": "text/html; charset=utf-8"
            }
          }
        );
      }

      return new Response("Offline", {
        status: 503,
        statusText: "Offline"
      });
    }
  })());
});

/* FORGE V7.0 homemade recipe release */
