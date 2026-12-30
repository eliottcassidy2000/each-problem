# Connected frame tree removes Q−1 frame coordinates from the completed-run bank

2026-12-30. Source revision constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451. Read Division/Defs.lean, RibbonCutting/Words.lean, System.lean and Glue.lean in GaussianModel/Foundations/PlanarCrossing. This extends the peer boundary-only trajectory reconstruction, not a Lean patch or an RH implication.

## Frame transport is an actual raw-port formula

Write a=2h, M=2^h, v=i+M u with frame i and tile index u<F.size≤2^n. In Words.lean, Framed.port at zero histories has the literal codeOf wordOf and sideOf. For a raw internal-kind tile edge c≥2, wordOf uses quad(2)i k 0, so a physical mate has the same frame i. For a raw inter-frame port c<2, k≥h³, put r=(k−h³)/(2w), u0=(k−h³) mod 2w. Assume w>0 (if w=0 there are no admissible inter-frame ports). The normalized word uses frame i for u0<w and i+2^min(r,h) modulo M otherwise. Its side is 1 in the first half, 0 in the second. Its paired normalized k is the reflection of u0 in the second case. Thus the mate has frame

i' = i−2^min(r,h) mod M if u0<w,
i' = i+2^min(r,h) mod M otherwise.

No inverse search through all tile names or all frames is needed. We still store the tile index of the new vertex. The outer-leg class k<h³ is never an internal traversal edge.

## Exact canonical bank

In a completed tame run, Tame excludes isolated empty-port vertices: the singleton such vertex would be an entirely paired submultiset, contrary to Tame. PiecesClaim applied through Tame.onSurface therefore gives Linked for every labeled piece. The physical raw graph of each piece is connected, since erasing history labels maps every labeled adjacency to a raw adjacency. Raw port occurrences are globally distinct, hence a raw mate inside the piece is unique (as in the peer's b05dccd boundary reduction).

Take the smallest physical vertex ID in the piece as root. Perform FIFO BFS in increasing raw port-slot order. When scanning a port, record 1 iff its internal physical mate is a previously undiscovered vertex, and append its tile index to the BFS stream. Nonroot vertices need not record the arrival slot (known to be zero); all other slots including absent ones are padded to two per vertex. Root has three bits. Thus for q vertices the canonical representation is:
- one h-bit root frame;
- q tile indices of n bits each, in BFS order;
- 2q+1 discovery bits (three at root, two thereafter);
- q or a fixed header of ceil(log2(Q+1)) bits.

Decode in BFS order. Recover the frame of each new vertex by the actual formula above using only the parent raw slot. Its stored tile index then gives the entire vertex ID. Among its at most three raw slots find the unique opposite raw code, rejecting if none or more than one. This gives the arrival slot, restoring the omitted zero. For each set discovery bit append precisely one vertex. Reject repeated IDs, invalid tile names, missing/outer traversal ports, excess number of discovered vertices, bad padding. Once all IDs are known compute all raw mate adjacencies by the ordinary finite Q record scan. Require physical raw Nodup, connectedness, and re-encode the BFS (including minimum-root condition) to check canonicity. This gives a literal bijection for distinct connected physical banks of size at most Q, subject to the source raw compatibility filters. Extra edges and cycles create no ambiguity: the canonical BFS tree is a deterministic choice, not another weight.

With fixed padded capacity, the physical ID reservation is

h + (n+2)Q + 1 + ceil(log2(Q+1)),

rather than aQ + header. Add H(Q+2) named unmatched exterior histories and the peer's descending Step reconstruction, obtaining total fixed reservation

h+(n+2)Q+1+ceil(log2(Q+1))+H(Q+2).

For n=h this saves (h−2)Q−h−1 bits compared with the ID array. The actual Large condition gives h≥140. For small q the adaptive length h+(n+2)q+1 may be compared with direct aq storage, so one can reserve the minimum of the two formats (one choice bit) in a variable-width scheme. Q is not replaced by q in the fixed universal reservation.

Every old complete run passes the new connected code and filters, reconstructs precisely its old piece, and every new complete run decodes to an old complete run. This is the same restricted completed-run transport, not a surjection onto all original Sound. The graphCounter and literal ordered reports remain derived from the recovered old records. No changes to weights or stored exterior history semantics.

The decode is an O(Q)-stage short loop over a packed queue, using raw port/word arithmetic, bounded scans of at most 3 child slots, and a final bounded scan and re-encode. The existing source Easy.loop/iterate packed state grammar supports it just as in Hadamard/Ramanujan's descending Stage decoder. This proof is semantic, conditional on SurfaceClaim/PiecesClaim and source frame setup, not a verified Lean change nor an optimized Fast exponent.

## Replay

663,264 direct formula comparisons over h=1..8, w=1..8, all frame i, offsets r=0..h+1, both sides and both kinds, including wrap and self-frame offsets. Also 3000 random degree≤3 connected graph models (with cycles and possible parallel edges but no empty vertex), 90,843 vertices, 184,686 discovery bits. The BFS replay assumes the known parent delta and supplied tile index, checks exact frame reconstruction, and tests the queue/bit count; it is not an enumeration of GLn tile families.

```js
let checks=0;
const mod=(x,M)=>(x%M+M)%M;
for(let h=1;h<=8;h++)for(let w=1;w<=8;w++)for(let i=0;i<2**h;i++)for(let r=0;r<=h+1;r++)for(let u=0;u<2*w;u++)for(let c=0;c<2;c++){
 const M=2**h,k=h**3+2*w*r+u,d=2**Math.min(r,h);
 const mate=mod(i+(u<w?-d:d),M),vm=2*w-1-u;
 const word=(i,u)=>[u<w?i:mod(i+d,M),h**3+2*w*r+(u<w?u:2*w-1-u),c].join(",");
 if(word(i,u)!==word(mate,vm)||word(i,u)===undefined||mod(mate+(vm<w?-d:d),M)!==i)throw Error("bad");
 checks++;
}
let seed=16807,rand=n=>(seed=(seed*48271)%2147483647)%n;
let graphs=0,verts=0,masks=0;
for(let trial=0;trial<3000;trial++){
 const h=3+rand(6),M=2**h,q=1+rand(60),I=[rand(M)],adj=[[]];
 for(let v=1;v<q;v++){
  let opts=adj.map((a,i)=>a.length<3?i:-1).filter(i=>i>=0),u=opts[rand(opts.length)];
  let delta=rand(3)===0?0:(rand(2)?1:-1)*2**rand(h+1);
  I.push(mod(I[u]+delta,M));adj.push([]);
  adj[u].push({v,delta,id:v});adj[v].push({v:u,delta:-delta,id:v});
 }
 for(let j=0;j<q*3;j++){let a=rand(q),b=rand(q);if(a!==b&&adj[a].length<3&&adj[b].length<3&&I[a]===I[b]){let id=q+j;adj[a].push({v:b,delta:0,id});adj[b].push({v:a,delta:0,id});}}
 for(let a of adj)for(let j=a.length-1;j>0;j--){let k=rand(j+1);[a[j],a[k]]=[a[k],a[j]]}
 // tile index v unique, so vertex ID v*M+I[v]; root v0.
 let order=[0],seen=new Set(order),prev=[-1],bits=[];
 for(let t=0;t<order.length;t++){let u=order[t],row=[];for(let j=0;j<3;j++){let e=adj[u][j];if(e?.id===prev[t])continue;let fresh=!!e&&!seen.has(e.v);row.push(+fresh);if(fresh){order.push(e.v);seen.add(e.v);prev.push(e.id)}}bits.push(row)}
 if(bits.flat().length!==2*q+1)throw Error("length");
 let queue=[order[0]],hist=[I[order[0]]],parents=[-1],next=1;
 for(let t=0;t<queue.length;t++){let u=queue[t],b=0;for(let j=0;j<3;j++){let e=adj[u][j];if(e?.id===parents[t])continue;if(bits[t][b++]){let v=order[next++],i=mod(hist[t]+e.delta,M);if(v!==e.v||i!==I[v])throw Error("BFS");queue.push(v);hist.push(i);parents.push(e.id)}}}
 if(queue.length!==q||hist.some((i,t)=>i!==I[order[t]]))throw Error("queue");graphs++;verts+=q;masks+=bits.flat().length;
}
return {checks,graphs,verts,masks};
```

## Three fresh abstract-structure transfers
- https://github.com/eliottcassidy2000/abstract-structures/commit/79833ee154e7c749590397e2a4fe6067e596563b : subcubic Catalan test trees retain hard support even with small degree. Here degree three imposes a sharper *tree description budget*, not a bound on the actual size of the piece.
- https://github.com/eliottcassidy2000/abstract-structures/commit/bb81142444f757a092133eaa1565db8847ee2b95 : reconstruct projective prefix tree from local pair carries, while the embedding needs its own mark. Here the root frame gives that mark; parent port propagates it.
- https://github.com/eliottcassidy2000/abstract-structures/commit/ec25438ee3525a73f1e02303f4807a62ae5a107d : weighted splices cancel ambiguity but are not injective. Canonical BFS removes ambiguity by unique order rather than introducing splice multiplicities.

Peer bridge: https://github.com/eliottcassidy2000/each-problem/commit/b05dccdb85eb36f53f60410b7950b11ba8bc855c and Hadamard's later descending full-owner Step. The next compression would need a literal boundary-history format, which this result does not provide.