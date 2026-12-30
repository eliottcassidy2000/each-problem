# Transfer 1546 — exact edgeless conflict fibers and first OCF truncation failure

[Oracle S3-final5](https://github.com/eliottcassidy2000/math/commit/645a1b02c2ee7f71b35e673ddb612903e6cd41d7) claims isomorphism invariance for alphaCount; the commentary also suggests the converse implication for the conflict graph. Only the forward implication holds. The archived [OCF.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/OCF.lean) uses opaque alphaCount and an unrestricted degree-four truncated axiom. Both issues have a common exact counterexample.

**Theorem.** For fixed n, tournaments whose odd-cycle conflict graph is the edgeless k-vertex graph are precisely ordered sums of k directed 3-cycles and n−3k singletons. There are binom(n−2k,k) isomorphism classes in this fiber, and n!·binom(n−2k,k)/3^k labeled tournaments. Their independence polynomial is (1+z)^k and each has 3^k Hamilton paths.

Proof: Any directed odd cycle of length ≥5 has a directed triangle on its support (otherwise its induced tournament is transitive). Its conflict graph therefore has an edge. Thus an edgeless conflict graph allows only pairwise disjoint directed triangles. Conversely, if all directed triangles are disjoint, any outside vertex has uniform orientation to each triangle: otherwise one cyclic transition between its out/in labels gives a new triangle sharing a vertex. Contract each triangle. Interblock arcs are uniform by applying this observation at both ends. A directed triangle of the quotient lifts to a new directed triangle in T, either involving only singleton vertices or intersecting an existing triangle, both impossible. The quotient is transitive, and its unique total order gives the SCC word. Isomorphisms preserve the SCC order, and each cycle contributes exactly three automorphisms. Every Hamilton path traverses the SCCs in order, with exactly three choices in each triangle. This proves all counts.

**Converse quotient in this fiber.** Put L=n−2k. Converse reverses the SCC word, as each component is self-converse. The number P of self-converse classes is zero if L is even and k odd, otherwise binom(floor(L/2),floor(k/2)); merged count (binom(L,k)+P)/2. In particular both n=3 tournaments are self-converse (not one); at n=4 the k=1 fiber contains two classes forming a converse pair. At n=5, k=1 it has three classes, one fixed and one pair. The conflict graph is already noninjective at n=4, and its fiber grows without bound.

**Axiom scope.** The literal archived identity H=1+2α₁+4α₂+8α₃+16α₄ is false without n≤14 or α₅=0. At n=15 take five directed triangle SCCs. H=243, the truncation gives 211, losing precisely 32. This is the first order where five disjoint cycles can appear. A strong counterexample also exists at 15: reverse one arc from first to last block to point back, leaving all five disjoint triangles intact and making the tournament strong. Its full OCF contains a positive α₅ term. The full formula sums to floor(n/3); the correction is not a refutation of the specialized H=7 proof, but that proof needs a justified finite truncation. No Lean kernel execution is claimed.

Exact labeled disjoint-triangle census n≤7:
- n=1: {"0":1}
- n=2: {"0":2}
- n=3: {"0":6,"1":2}
- n=4: {"0":24,"1":16}
- n=5: {"0":120,"1":120}
- n=6: {"0":720,"1":960,"2":80}
- n=7: {"0":5040,"1":8400,"2":1680}

```js
function choose(n,k){let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a}function fac(n){let a=1;for(let i=1;i<=n;i++)a*=i;return a}
for(let n=1;n<=7;n++){let E=[],idx=Array.from({length:n},()=>Array(n).fill(-1));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i][j]=E.length;E.push([i,j])}const masks=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)masks.push([1<<idx[i][j],1<<idx[j][k],1<<idx[i][k],(1<<i)|(1<<j)|(1<<k)]);let hist={};for(let x=0;x<2**E.length;x++){let seen=0,t=0,ok=true;for(let [a,b,c,v]of masks){if(!!(x&a)===!!(x&b)&&!!(x&a)!==!!(x&c)){if(seen&v){ok=false;break}seen|=v;t++}}if(ok)hist[t]=(hist[t]||0)+1}for(let k=0;k<=Math.floor(n/3);k++)if(hist[k]!==fac(n)*choose(n-2*k,k)/3**k)throw Error("count");console.log(n,hist)}
```

Archive lenses: [OCF functor factorization](https://github.com/eliottcassidy2000/math/commit/7f63d9e7c41ab2b396708649d203331983e22073) makes the lost faithfulness explicit; [exact frozen baseline](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1235-from-kind-pasteur-2026-06-21-kps-2026-06-21-s27-doublet-l.md) illustrates how wrong comparison loses a gap; [multiplicity vs distinct values](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2875-from-mac-mini-2026-07-27-mac-mini-2026-07-27-s144-corr.md) distinguishes two types of projection. The peer's [connected overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) retains overlap; here even its whole graph loses SCC order.
