import fs from 'node:fs';
import crypto from 'node:crypto';

const SITE_HOST = 'www.sakarijobs.blog';
const SITE_URL = `https://${SITE_HOST}`;
const SITEMAP_URL = `${SITE_URL}/sitemap.xml`;
const INDEXNOW_KEY = 'd29410d13eaa8f17c947ff3246c4675e';

const args = process.argv.slice(2);
const sendAllToGoogle = args.includes('--all');
const keyFileIdx = args.indexOf('--key-file');
const keyFilePath = keyFileIdx >= 0 ? args[keyFileIdx + 1] : null;

async function getSitemapUrls() {
  try {
    const res = await fetch(SITEMAP_URL);
    if (res.ok) {
      const xml = await res.text();
      return [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
    }
  } catch {
    // fallback to local dist/sitemap.xml
  }
  if (fs.existsSync('dist/sitemap.xml')) {
    const xml = fs.readFileSync('dist/sitemap.xml', 'utf8');
    return [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
  }
  throw new Error('Could not load sitemap.xml from live site or dist/sitemap.xml');
}

async function submitIndexNow(urls) {
  console.log(`\n[IndexNow] Submitting ${urls.length} URLs to api.indexnow.org...`);
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: SITE_HOST,
      key: INDEXNOW_KEY,
      keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
      urlList: urls,
    }),
  });
  const body = await res.text();
  console.log(`[IndexNow] HTTP ${res.status} ${res.statusText}${body ? ` — ${body}` : ''}`);
}

function base64url(input) {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

async function getGoogleAccessToken(sa) {
  const now = Math.floor(Date.now() / 1000);
  const header = base64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = base64url(
    JSON.stringify({
      iss: sa.client_email,
      scope: 'https://www.googleapis.com/auth/indexing',
      aud: 'https://oauth2.googleapis.com/token',
      iat: now,
      exp: now + 3600,
    })
  );
  const unsigned = `${header}.${claim}`;
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(unsigned);
  const signature = base64url(signer.sign(sa.private_key));
  const jwt = `${unsigned}.${signature}`;

  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwt,
    }),
  });
  const tokenData = await tokenRes.json();
  if (!tokenRes.ok || !tokenData.access_token) {
    throw new Error(`OAuth token error (${tokenRes.status}): ${JSON.stringify(tokenData)}`);
  }
  return tokenData.access_token;
}

async function submitGoogleIndexing(urls) {
  const rawKey = keyFilePath
    ? fs.readFileSync(keyFilePath, 'utf8')
    : process.env.GOOGLE_INDEXING_KEY;

  if (!rawKey) {
    console.log('\n[Google Indexing API] Skipped — GOOGLE_INDEXING_KEY not configured.');
    return;
  }

  const sa = JSON.parse(rawKey);
  console.log(`\n[Google Indexing API] Authenticating as ${sa.client_email}...`);
  const token = await getGoogleAccessToken(sa);

  // Target job & guide URLs (or all URLs if --all is passed)
  const targetUrls = sendAllToGoogle
    ? urls
    : urls.filter((u) => u.includes('/jobs/') || u.includes('/guides/') || u === `${SITE_URL}/`);

  // Respect daily quota cap safely
  const batch = targetUrls.slice(0, 100);
  console.log(`[Google Indexing API] Submitting ${batch.length} URL(s) (URL_UPDATED)...`);

  let okCount = 0;
  let errCount = 0;
  for (const url of batch) {
    const res = await fetch('https://indexing.googleapis.com/v3/urlNotifications:publish', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ url, type: 'URL_UPDATED' }),
    });
    if (res.ok) {
      okCount++;
      console.log(`  ✓ ${res.status} ${url}`);
    } else {
      errCount++;
      const text = await res.text();
      console.log(`  ✗ ${res.status} ${url} — ${text.slice(0, 200)}`);
    }
  }
  console.log(`[Google Indexing API] Done: ${okCount} succeeded, ${errCount} failed.`);
}

async function main() {
  const urls = await getSitemapUrls();
  console.log(`Loaded ${urls.length} URLs from sitemap.`);
  await submitIndexNow(urls);
  await submitGoogleIndexing(urls);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
