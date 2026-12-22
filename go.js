// A short link's one job: go on to the address in the page's <link rel="canonical">, with whatever
// followed the short address kept (?embed=1, #CSE-60641). It replaces the short address in the
// browser's history, so the Back button does not lead back into it.
location.replace(document.querySelector('link[rel="canonical"]').href + location.search + location.hash);
