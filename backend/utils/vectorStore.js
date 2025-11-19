// Simple in-memory vector search
function dot(a,b){ return a.reduce((s,x,i)=>s + x*(b[i]||0), 0); }
function norm(a){ return Math.sqrt(a.reduce((s,x)=>s + x*x, 0)); }
function cosine(a,b){ return dot(a,b) / ( (norm(a)*norm(b)) + 1e-12 ); }

export function searchVectors(queryVec, items, topK=5) {
  const scores = items.map(it => ({ id: it._id, url: it.url, title: it.title, score: cosine(queryVec, it.embeddings), text: it.text }));
  scores.sort((a,b) => b.score - a.score);
  return scores.slice(0, topK);
}
