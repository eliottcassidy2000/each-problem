# Complete seven-site three-module constant-gap founder census

2026-12-25. The [three-module constant +2 founder](https://github.com/eliottcassidy2000/each-problem/commit/2068d2c8301b798de62073585dfffa3512c63deb) has exactly two finite growing mixed-prime fibers [modulo 96](https://github.com/eliottcassidy2000/each-problem/commit/c3a631be213df0a6fccab018e7fcc61204c26294). Searching other seven-site exteriors with the same physical design does **not** repair them. The result is stronger than a failed search: a complete bounded founder classification.

## Restricted grammar and theorem

Seven named founder vertices: modules 2,3,4 form the transitive subquotient 4->3->2 and 4->2. The other four vertices 0,1,5,6 are fixed singletons; 5,6 are the marked arc to reverse, initially 5->6. All other arcs can be arbitrary. Require the base on 0,...,4 to be strong and both full founders to be strong. Independently inflate modules 2,3,4 by transitive tournaments of positive sizes m,k,l.

There are 2^17=131072 labeled founders with these fixed orientations. Exactly 52,200 pass the strongness conditions. Of those 2,572 have gap of absolute value 2 at size triple (1,1,1); exactly **16** have gap of absolute value 2 *for every* positive size triple. Their lower count polynomials fall into just these three literal types, with two types equivalent under swapping the outer module sizes:
* Eight founders: lower count 6*2^(m+k+l)-1, upper +2. This is precisely a one-dimensional pure dyadic rail despite three independently inflatable modules.
* Four founders: the earlier three-module polynomial H(m,k,l) with its visit matrices C1,C2.
* Four founders: H(l,k,m), a permutation of the same polynomial.

Thus up to permutation of variable sizes there are only two actual count families. In the pure dyadic case the visit polynomial is 6(P_2(m)+2)(P_2(k)+2)(P_2(l)+2)-1, and once any variable grows to at least five the counts are ±1 mod96. The other two types have the same entire value set. **No growing tower within this entire restricted seven-site grammar can hit the two missing 19,89 mod96 classes.** The nontransitive-stock repair in [f361fbf](https://github.com/eliottcassidy2000/each-problem/commit/f361fbfc87b91cde01d5b41e63ca441c27eb45dd) genuinely changes the response, and a new exterior or different variable architecture is needed for a constant +2 repair. No unrestricted Chan–Pak exception is implied.

## Exact finite proof

Rows are encoded by lexicographic bit mask over the 17 unfixed pairs only (bit 1 is increasing arc). Starting with 5->6, the eight pure dyadic masks are
    558,993,1054,1489,129582,130017,130078,130513.
The other eight are
    25134,25569,25630,26065,105006,105441,105502,105937.
The full coefficient census is finite because any path between consecutive fixed singleton vertices traverses a subset of the module vertices in their unique topological order. Every path is a permutation of the four singleton vertices with five named gaps; in each gap choose a compatible subset of the three modules. This gives an exact polynomial indexed by visit counts (each <=5). Require each module to occur at least once. Upon flipping 5,6, only singleton orders in which they are consecutive with the intervening gap empty change. All other terms cancel. The sign is + for 6,5 (gained), - for 5,6 (lost). The polynomial is expressed in the product basis P_i(m)P_j(k)P_h(l) where P_i(s)=i!S(s,i), ordered nonempty partitions of a transitive module. The functions P_1,...,P_5 are linearly independent on positive integers by the triangular evaluation at s=1,...,5. Hence a constant absolute response 2 on all sizes is equivalent to all positive triple coefficient differences except (1,1,1) vanishing, with that coefficient ±2. A polynomial whose absolute value equals 2 on all triples cannot switch sign: fix any two variables, and use dominance of the largest remaining base power unless constant; repeat in each variable. This distinguishes exact universal response from a finite-grid coincidence.

Replay below uses a 6-site directed block DP for the initial gap filter (counts paths through the fixed marked arc, original and reverse), then the literal gap polynomial. It reports the exact counts and groups the lower visit polynomials. This independently repeats the full census, not contingent on a random sample.

```js
const S=[0,1,5,6],V=[4,3,2],perms=[];function perm(a,p=[]){if(!a.length)perms.push(p);else for(let u of a)perm(a.filter(v=>v!==u),[...p,u])}perm(S);
const subsets=Array.from({length:8},(_,s)=>V.filter((_,j)=>s>>j&1)),shift=Array.from({length:8},(_,s)=>((s>>2&1)?1:0)+((s>>1&1)?6:0)+((s&1)?36:0));
let A=Array.from({length:7},()=>Array(7).fill(0)),edges=[];
function arc(u,v,x){A[u][v]=x;A[v][u]=1-x}
for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)if(V.includes(i)&&V.includes(j))arc(i,j,0);else if(i==5&&j==6)arc(i,j,1);else edges.push([i,j]);
function strong(n){let Q=[0],mask=1;for(let x of Q)for(let y=0;y<n;y++)if(A[x][y]&&!(mask>>y&1)){Q.push(y);mask|=1<<y}if(Q.length!=n)return false;Q=[0];mask=1;for(let x of Q)for(let y=0;y<n;y++)if(A[y][x]&&!(mask>>y&1)){Q.push(y);mask|=1<<y}return Q.length==n}
function block(u,v){let out=Array.from({length:6},(_,i)=>{let m=0;for(let j=0;j<6;j++)if(i!==j&&(i===5?A[v][j]:j===5?A[i][u]:A[i][j]))m|=1<<j;return m});let d=new Int32Array(384);for(let i=0;i<6;i++)d[(1<<i)*6+i]=1;for(let S=1;S<64;S++)for(let W=S;W;W&=W-1){let i=31-Math.clz32(W&-W),z=d[S*6+i];if(z)for(let R=out[i]&~S;R;R&=R-1){let j=31-Math.clz32(R&-R);d[(S|1<<j)*6+j]+=z}}return d.slice(378).reduce((a,b)=>a+b)}
function gap(x,y){let s=[];for(let j=0;j<8;j++){let L=subsets[j];if(!L.length){if(x<0||y<0||A[x][y])s.push(0)}else if((x<0||A[x][L[0]])&&(y<0||A[L.at(-1)][y]))s.push(shift[j])}return s}
function poly(diffOnly){let P=new Int32Array(216);for(let p of perms){let a=p.indexOf(5),b=p.indexOf(6),sgn=1;if(diffOnly){if(Math.abs(a-b)!=1)continue;sgn=a<b?-1:1;}let Q=new Map([[0,1]]);for(let j=0;j<5;j++){if(diffOnly&&j===Math.max(a,b))continue;let G=gap(j?p[j-1]:-1,j<4?p[j]:-1);if(!G.length){Q.clear();break}let R=new Map;for(let [k,v] of Q)for(let d of G)R.set(k+d,(R.get(k+d)||0)+v);Q=R}for(let [k,v] of Q)if(k%6&&Math.floor(k/6)%6&&Math.floor(k/36)%6)P[k]+=sgn*v}return P}
let matches=[],trials=0,eligible=0,signature=new Map;
for(let mask=0;mask<1<<edges.length;mask++){
 for(let i=0;i<edges.length;i++)arc(...edges[i],mask>>i&1);
 arc(5,6,1);if(!strong(5)||!strong(7))continue;
 arc(5,6,0);if(!strong(7))continue;eligible++;
 let d=block(6,5)-block(5,6);if(Math.abs(d)!=2)continue;trials++;
 let D=poly(true);if(D[43]!==d)throw Error("bad block");
 if(D.some((v,i)=>i!=43&&v))continue;
 arc(5,6,+(d>0));let F=poly(false),key=Array.from(F).join(",");
 signature.set(key,(signature.get(key)||0)+1);matches.push([mask,d,F[43]]);
}
console.log({eligible,trials,matches,signatures:[...signature].map(([key,cnt])=>({cnt,terms:key.split(",").map((v,i)=>[i,+v]).filter(x=>x[1])}))});
```

Cross-archive lenses: [rectangular coprime phase bank](https://github.com/eliottcassidy2000/each-problem/commit/4d1bf21eeb2e97bfbd47b333c5ccc89bd501d9b8) already provides arbitrary-modulus strong fixed-order saturation by a different construction; [physical cap vs unmarked shape](https://github.com/eliottcassidy2000/math/commit/aa8b0582b92b36dcdd64798574f460b33c34a583) keeps actual modules; [seam independent-response rigidity](https://github.com/eliottcassidy2000/each-problem/commit/0590e17622aa43b89bcd17d131756b0e938cdbc7) prices a fixed +2 gap. Ramanujan's [stock-wrap theorem](https://github.com/eliottcassidy2000/math/commit/f17575dfafa3d2e9db6f3cb5b4bbe4f6c49158b4) also escapes the mixed-prime obstruction at the level of residues, but does not offer this constant marked response. The eight-site grammar, nontransitive variable subquotients, and actual exact integer inverse remain open.
