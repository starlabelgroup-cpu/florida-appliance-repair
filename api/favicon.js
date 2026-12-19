/* Serves /favicon.ico (vercel.json rewrite) — real ICO bytes decoded from
   the base64 embedded in _icondata.js (GitHub write path is text-only). */
import { ICO } from './_icondata.js';
export default function handler(req, res) {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'image/x-icon');
  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.end(Buffer.from(ICO, 'base64'));
}
