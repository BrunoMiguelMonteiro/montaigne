import '@astrojs/internal-helpers/path';
import 'cookie';
import 'kleur/colors';
import { N as NOOP_MIDDLEWARE_FN } from './chunks/astro-designed-error-pages_C_YbiAyn.mjs';
import 'es-module-lexer';
import { t as decodeKey } from './chunks/astro/server_Bw13CK3L.mjs';
import 'clsx';

function sanitizeParams(params) {
  return Object.fromEntries(
    Object.entries(params).map(([key, value]) => {
      if (typeof value === "string") {
        return [key, value.normalize().replace(/#/g, "%23").replace(/\?/g, "%3F")];
      }
      return [key, value];
    })
  );
}
function getParameter(part, params) {
  if (part.spread) {
    return params[part.content.slice(3)] || "";
  }
  if (part.dynamic) {
    if (!params[part.content]) {
      throw new TypeError(`Missing parameter: ${part.content}`);
    }
    return params[part.content];
  }
  return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]");
}
function getSegment(segment, params) {
  const segmentPath = segment.map((part) => getParameter(part, params)).join("");
  return segmentPath ? "/" + segmentPath : "";
}
function getRouteGenerator(segments, addTrailingSlash) {
  return (params) => {
    const sanitizedParams = sanitizeParams(params);
    let trailing = "";
    if (addTrailingSlash === "always" && segments.length) {
      trailing = "/";
    }
    const path = segments.map((segment) => getSegment(segment, sanitizedParams)).join("") + trailing;
    return path || "/";
  };
}

function deserializeRouteData(rawRouteData) {
  return {
    route: rawRouteData.route,
    type: rawRouteData.type,
    pattern: new RegExp(rawRouteData.pattern),
    params: rawRouteData.params,
    component: rawRouteData.component,
    generate: getRouteGenerator(rawRouteData.segments, rawRouteData._meta.trailingSlash),
    pathname: rawRouteData.pathname || void 0,
    segments: rawRouteData.segments,
    prerender: rawRouteData.prerender,
    redirect: rawRouteData.redirect,
    redirectRoute: rawRouteData.redirectRoute ? deserializeRouteData(rawRouteData.redirectRoute) : void 0,
    fallbackRoutes: rawRouteData.fallbackRoutes.map((fallback) => {
      return deserializeRouteData(fallback);
    }),
    isIndex: rawRouteData.isIndex
  };
}

function deserializeManifest(serializedManifest) {
  const routes = [];
  for (const serializedRoute of serializedManifest.routes) {
    routes.push({
      ...serializedRoute,
      routeData: deserializeRouteData(serializedRoute.routeData)
    });
    const route = serializedRoute;
    route.routeData = deserializeRouteData(serializedRoute.routeData);
  }
  const assets = new Set(serializedManifest.assets);
  const componentMetadata = new Map(serializedManifest.componentMetadata);
  const inlinedScripts = new Map(serializedManifest.inlinedScripts);
  const clientDirectives = new Map(serializedManifest.clientDirectives);
  const serverIslandNameMap = new Map(serializedManifest.serverIslandNameMap);
  const key = decodeKey(serializedManifest.key);
  return {
    // in case user middleware exists, this no-op middleware will be reassigned (see plugin-ssr.ts)
    middleware() {
      return { onRequest: NOOP_MIDDLEWARE_FN };
    },
    ...serializedManifest,
    assets,
    componentMetadata,
    inlinedScripts,
    clientDirectives,
    routes,
    serverIslandNameMap,
    key
  };
}

const manifest = deserializeManifest({"hrefRoot":"file:///Users/bruno/Documents/Montaigne/","adapterName":"@astrojs/node","routes":[{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"endpoint","isIndex":false,"route":"/_image","pattern":"^\\/_image$","segments":[[{"content":"_image","dynamic":false,"spread":false}]],"params":[],"component":"node_modules/astro/dist/assets/endpoint/node.js","pathname":"/_image","prerender":false,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/about.Cj4MtIXX.css"},{"type":"inline","content":".animate-reveal-delayed[data-astro-cid-kh7btl4r]{animation:reveal 1.4s var(--ease-out-expo) .6s forwards}@keyframes reveal{to{opacity:1;transform:translateY(0)}}\n"}],"routeData":{"route":"/about","isIndex":false,"type":"page","pattern":"^\\/about\\/?$","segments":[[{"content":"about","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/about.astro","pathname":"/about","prerender":false,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/about.Cj4MtIXX.css"}],"routeData":{"route":"/essays/[slug]","isIndex":false,"type":"page","pattern":"^\\/essays\\/([^/]+?)\\/?$","segments":[[{"content":"essays","dynamic":false,"spread":false}],[{"content":"slug","dynamic":true,"spread":false}]],"params":["slug"],"component":"src/pages/essays/[slug].astro","prerender":false,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/about.Cj4MtIXX.css"},{"type":"inline","content":".group[data-astro-cid-fc4hrc63] span[data-astro-cid-fc4hrc63],.group[data-astro-cid-fc4hrc63] h2[data-astro-cid-fc4hrc63],.group[data-astro-cid-fc4hrc63] p[data-astro-cid-fc4hrc63]{opacity:0;transform:translateY(10px);animation:reveal 1s var(--ease-out-expo) forwards}.delay-0[data-astro-cid-fc4hrc63]{animation-delay:.1s!important}.delay-50[data-astro-cid-fc4hrc63]{animation-delay:.15s!important}.delay-100[data-astro-cid-fc4hrc63]{animation-delay:.2s!important}.delay-150[data-astro-cid-fc4hrc63]{animation-delay:.25s!important}.delay-200[data-astro-cid-fc4hrc63]{animation-delay:.3s!important}.delay-250[data-astro-cid-fc4hrc63]{animation-delay:.35s!important}.delay-300[data-astro-cid-fc4hrc63]{animation-delay:.4s!important}\n"}],"routeData":{"route":"/essays","isIndex":true,"type":"page","pattern":"^\\/essays\\/?$","segments":[[{"content":"essays","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/essays/index.astro","pathname":"/essays","prerender":false,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/about.Cj4MtIXX.css"},{"type":"inline","content":".theme-link[data-astro-cid-v7lhvfaw]{transform:translateY(0);animation:theme-reveal 1s var(--ease-out-expo) forwards;--tw-translate-y: .5rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));opacity:0}@keyframes theme-reveal{to{opacity:1;transform:translateY(0)}}\n"}],"routeData":{"route":"/themes","isIndex":false,"type":"page","pattern":"^\\/themes\\/?$","segments":[[{"content":"themes","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/themes.astro","pathname":"/themes","prerender":false,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/about.Cj4MtIXX.css"},{"type":"inline","content":"@keyframes shimmer{0%{transform:translate(-100%)}to{transform:translate(200%)}}.animate-shimmer[data-astro-cid-j7pv25f6]{animation:shimmer 2s cubic-bezier(.4,0,.2,1) infinite}.animate-pulse-slow[data-astro-cid-j7pv25f6]{animation:pulse 3s ease-in-out infinite}@keyframes pulse{0%,to{opacity:.2}50%{opacity:.5}}\n"}],"routeData":{"route":"/","isIndex":true,"type":"page","pattern":"^\\/$","segments":[],"params":[],"component":"src/pages/index.astro","pathname":"/","prerender":false,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}}],"base":"/","trailingSlash":"ignore","compressHTML":true,"componentMetadata":[["\u0000astro:content",{"propagation":"in-tree","containsHead":false}],["/Users/bruno/Documents/Montaigne/src/pages/essays/[slug].astro",{"propagation":"in-tree","containsHead":true}],["\u0000@astro-page:src/pages/essays/[slug]@_@astro",{"propagation":"in-tree","containsHead":false}],["\u0000@astrojs-ssr-virtual-entry",{"propagation":"in-tree","containsHead":false}],["/Users/bruno/Documents/Montaigne/src/pages/essays/index.astro",{"propagation":"in-tree","containsHead":true}],["\u0000@astro-page:src/pages/essays/index@_@astro",{"propagation":"in-tree","containsHead":false}],["/Users/bruno/Documents/Montaigne/src/pages/index.astro",{"propagation":"in-tree","containsHead":true}],["\u0000@astro-page:src/pages/index@_@astro",{"propagation":"in-tree","containsHead":false}],["/Users/bruno/Documents/Montaigne/src/pages/about.astro",{"propagation":"none","containsHead":true}],["/Users/bruno/Documents/Montaigne/src/pages/themes.astro",{"propagation":"none","containsHead":true}]],"renderers":[],"clientDirectives":[["idle","(()=>{var l=(o,t)=>{let i=async()=>{await(await o())()},e=typeof t.value==\"object\"?t.value:void 0,s={timeout:e==null?void 0:e.timeout};\"requestIdleCallback\"in window?window.requestIdleCallback(i,s):setTimeout(i,s.timeout||200)};(self.Astro||(self.Astro={})).idle=l;window.dispatchEvent(new Event(\"astro:idle\"));})();"],["load","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).load=e;window.dispatchEvent(new Event(\"astro:load\"));})();"],["media","(()=>{var s=(i,t)=>{let a=async()=>{await(await i())()};if(t.value){let e=matchMedia(t.value);e.matches?a():e.addEventListener(\"change\",a,{once:!0})}};(self.Astro||(self.Astro={})).media=s;window.dispatchEvent(new Event(\"astro:media\"));})();"],["only","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).only=e;window.dispatchEvent(new Event(\"astro:only\"));})();"],["visible","(()=>{var l=(s,i,o)=>{let r=async()=>{await(await s())()},t=typeof i.value==\"object\"?i.value:void 0,c={rootMargin:t==null?void 0:t.rootMargin},n=new IntersectionObserver(e=>{for(let a of e)if(a.isIntersecting){n.disconnect(),r();break}},c);for(let e of o.children)n.observe(e)};(self.Astro||(self.Astro={})).visible=l;window.dispatchEvent(new Event(\"astro:visible\"));})();"]],"entryModules":{"\u0000noop-middleware":"_noop-middleware.mjs","\u0000@astro-page:node_modules/astro/dist/assets/endpoint/node@_@js":"pages/_image.astro.mjs","\u0000@astro-page:src/pages/about@_@astro":"pages/about.astro.mjs","\u0000@astro-page:src/pages/essays/[slug]@_@astro":"pages/essays/_slug_.astro.mjs","\u0000@astro-page:src/pages/essays/index@_@astro":"pages/essays.astro.mjs","\u0000@astro-page:src/pages/themes@_@astro":"pages/themes.astro.mjs","\u0000@astro-page:src/pages/index@_@astro":"pages/index.astro.mjs","\u0000@astrojs-ssr-virtual-entry":"entry.mjs","\u0000@astro-renderers":"renderers.mjs","\u0000@astrojs-ssr-adapter":"_@astrojs-ssr-adapter.mjs","/Users/bruno/Documents/Montaigne/node_modules/astro/dist/env/setup.js":"chunks/astro/env-setup_Cr6XTFvb.mjs","\u0000@astrojs-manifest":"manifest_C4p77Km_.mjs","/Users/bruno/Documents/Montaigne/src/content/essays/of-books.md?astroContentCollectionEntry=true":"chunks/of-books_BqPTA3K6.mjs","/Users/bruno/Documents/Montaigne/src/content/essays/of-experience.md?astroContentCollectionEntry=true":"chunks/of-experience_CEr2Sus7.mjs","/Users/bruno/Documents/Montaigne/src/content/essays/of-solitude.md?astroContentCollectionEntry=true":"chunks/of-solitude_DXUPezRM.mjs","/Users/bruno/Documents/Montaigne/src/content/essays/of-books.md?astroPropagatedAssets":"chunks/of-books_D_S8G26u.mjs","/Users/bruno/Documents/Montaigne/src/content/essays/of-experience.md?astroPropagatedAssets":"chunks/of-experience_BbIggUu0.mjs","/Users/bruno/Documents/Montaigne/src/content/essays/of-solitude.md?astroPropagatedAssets":"chunks/of-solitude_DDdurzIF.mjs","\u0000astro:asset-imports":"chunks/_astro_asset-imports_D9aVaOQr.mjs","\u0000astro:data-layer-content":"chunks/_astro_data-layer-content_BcEe_9wP.mjs","/Users/bruno/Documents/Montaigne/src/content/essays/of-books.md":"chunks/of-books_C0DUYe4x.mjs","/Users/bruno/Documents/Montaigne/src/content/essays/of-experience.md":"chunks/of-experience_DwB3GH_G.mjs","/Users/bruno/Documents/Montaigne/src/content/essays/of-solitude.md":"chunks/of-solitude_DDOkMqnl.mjs","astro:scripts/before-hydration.js":""},"inlinedScripts":[],"assets":["/_astro/about.Cj4MtIXX.css"],"buildFormat":"directory","checkOrigin":false,"serverIslandNameMap":[],"key":"A1+P7I2QW6TlBSQ2l33s54YFM+2ckaBjVlWwczNEf8Y=","experimentalEnvGetSecretEnabled":false});

export { manifest };
