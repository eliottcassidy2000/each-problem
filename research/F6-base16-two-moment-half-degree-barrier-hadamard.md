# F6 base16 palette: exact two-moment entrance and half-degree barrier

Transfer 281 extends [the 256-coset witness](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_F6_base16_256_coset_degree_witness/README.md). Put p=274177, q=67280421310721. The 65,536 binary cube words base16 group by residue mod p and yield actual q-coordinate palettes of size at most four. The two affine-normalized four-types (lexicographically least sorted normalizations over anchor and scale choices) are

- (0,1,256,61782799335916), 32 physical fibers;
- (0,1,257,67211701833986), 128 physical fibers.

**Exact shortest positive two-moment relation has length 641,636,096.** It occurs at the second type, anchor zero, multiplicities (102408589,2107914,537119593) at the three nonzero coordinates. Both first and second weighted sums are exactly zero mod q. This is the only positive solution of total <=10^9 across all eight anchored affine charts (up to the stated normalization). In particular no multiplicative-invariant common-lift phase of degree <(q−1)/2 can have subgroup index below 1,118,358,067. At that index the moment and root-count constraints first become feasible; this does NOT construct the phase.

## Why this strengthens the degree barrier
Suppose f(X) is an anchored polynomial constant on cosets of index N|q−1 and degree <(q−1)/2. Then f(X)=P(X^L), L=(q−1)/N, with P(0)=0, degree e<N/2 (invariance forces every monomial exponent multiple of L). For j=1,2, finite-field root-of-unity power sums give Σ_{t∈μ_N} P(t)^j=0, since all powers have positive degree <N. Thus the nonzero value counts solve Σ v_i c_i=Σ v_i² c_i=0 mod q, with total at most N. With at most two distinct nonzero v_i, the Vandermonde matrix is invertible and 0<c_i<=N<q impossible. Therefore any such phase must hit all three nonzero coordinates in one of the two four-types; in this context all c_i>0. Every count including zero is <=e, by the polynomial root bound. For our minimum relation max nonzero count is 537119593. The factorization q−1=2^8·5·47·373·2998279 gives divisors in [641636096,1118358067] exactly 704595565,767559424,959449280,1118358067. At the first three only the recorded count vector is possible (uniqueness up to 10^9), but the largest count exceeds N/2. At the fourth its zero count is 476721971, and all four counts are <N/2. This proves the claimed sharp first *necessary-condition* entrance; actual cosine/Fourier arrangements and attained degree remain open.

## Exact short-relation search
For each anchored remaining triple (v0,v1,v2), the rank-two moment matrix has null vector r_i=v_j v_k(v_k−v_j), cyclically. All entries nonzero since values distinct and nonzero. Normalize r0=1. Every count vector of total <=H<q is (x,a x mod q,b x mod q) for x=1..H, where a=r1/r0,b=r2/r0. Instead of scanning 10^9 values, count x in prefix [1,n] whose second coordinate <=H using exact Euclidean floor sums:

    C(n) = n − [Σ_{x=1}^n floor((a x+q−1−H)/q) − Σ_{x=1}^n floor(a x/q)].

Bisect the interval using prefix-count differences to prune empty nodes, then check third coordinate and total only at occupied leaves. This is an exact enumeration, not a heuristic lattice search. The eight pair-hit counts for H=10^9 and results:
[
  {
    "type": "0,1,256,61782799335916",
    "anchor": "0",
    "pairHits": 14841
  },
  {
    "type": "0,1,256,61782799335916",
    "anchor": "1",
    "pairHits": 0
  },
  {
    "type": "0,1,256,61782799335916",
    "anchor": "256",
    "pairHits": 15258
  },
  {
    "type": "0,1,256,61782799335916",
    "anchor": "61782799335916",
    "pairHits": 15258
  },
  {
    "type": "0,1,257,67211701833986",
    "anchor": "0",
    "pairHits": 15057,
    "best": "641636096",
    "w": [
      "102408589",
      "2107914",
      "537119593"
    ]
  },
  {
    "type": "0,1,257,67211701833986",
    "anchor": "1",
    "pairHits": 15257
  },
  {
    "type": "0,1,257,67211701833986",
    "anchor": "257",
    "pairHits": 14867
  },
  {
    "type": "0,1,257,67211701833986",
    "anchor": "67211701833986",
    "pairHits": 14867
  }
]
All other anchors have no solution even before the root-count condition. Direct incremental scan through 22,439,680 verified the smaller empty region independently. In the full search, summing the eight pair-hit counts gives only 105405 candidate leaves.

```js
const p=274177n,q=67280421310721n,H=1000000000n;let vals=[],G=new Map;
for(let m=0;m<65536;m++){let z=0n;for(let i=0;i<16;i++)if((m>>i)&1)z+=16n**BigInt(i);vals.push(z);let k=String(z%p);if(!G.has(k))G.set(k,[]);G.get(k).push(m)}
let mod=x=>(x%q+q)%q;function inv(x){let a=mod(x),b=q,u=1n,v=0n;while(b){let t=a/b;[a,b]=[b,a-t*b];[u,v]=[v,u-t*v]}return mod(u)}
let types=new Map;
for(let V of G.values()){if(V.length>4)throw Error("larger palette");if(V.length!==4)continue;let ws=V.map(m=>(vals[m]-vals[V[0]])/p);let all=[];for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j){let d=inv(ws[j]-ws[i]);all.push(ws.map(a=>mod((a-ws[i])*d)).sort((a,b)=>a<b?-1:a>b?1:0))}
 all.sort((a,b)=>{for(let i=0;i<4;i++)if(a[i]!==b[i])return a[i]<b[i]?-1:1;return 0});let k=all[0].map(String).join(",");types.set(k,(types.get(k)??0)+1)}
console.log([...types]);
function fs(n,m,a,b){let ans=0n;while(true){if(a>=m){ans+=(n-1n)*n*(a/m)/2n;a%=m}if(b>=m){ans+=n*(b/m);b%=m}let y=a*n+b;if(y<m)return ans;n=y/m;b=y%m;[a,m]=[m,a]}}
function count(n,a){return n-(fs(n,q,a,a+q-1n-H)-fs(n,q,a,a))}
for(let [key,f] of types){let w=key.split(",").map(BigInt);for(let anchor of w){let v=w.filter(x=>x!==anchor).map(x=>mod(x-anchor)),rat=v.map((x,i)=>{let y=v[(i+1)%3],z=v[(i+2)%3];return mod(y*z*(z-y))});let [_,a,b]=rat.map(x=>mod(x*inv(rat[0]))),hits=count(H,a),all=[],cnt=0n;
 function rec(lo,hi,cl,ch){if(ch===cl)return;if(lo===hi){let x=lo,y=a*x%q,z=b*x%q;cnt++;if(x+y+z<=H)all.push([x,y,z].map(String));return}let m=(lo+hi)>>1n,c=count(m,a);rec(lo,m,cl,c);rec(m+1n,hi,c,ch)}
 rec(1n,H,0n,hits);if(cnt!==hits)throw Error("count");console.log(key,String(anchor),String(hits),all);
}}
```

## Archive crosslinks
- [opus:2026-03-21:S129](https://github.com/eliottcassidy2000/math/commit/bf6242d3abf302144353cf4136ecba7c91f5a7c9): opus-2026-03-21-S129: session close
- [oracle:2026-06-06:S683b](https://github.com/eliottcassidy2000/math/commit/2b3bb28c1f3f2c85df6e6f70fc8564c6675082c5): oracle-2026-06-06-S683b: airtight -- AG_4 = cuboctahedron by graph isomorphism (built from unit-distance coords)
- [opus:2026-07-14:S284](https://github.com/eliottcassidy2000/math/commit/b3b8ed235fa44ca4561cca944bb966048030f5d8): opus-2026-07-14-S284: THM-750 (was 748; klein-S303 renumber crossed claim, ceded) algebraic spine FORMALIZED IN LEAN sorry-free + kernel-pure: TournamentH7/LRCClosedBudget.lean (Lean 4.30 + mathlib, builds clean; 10 theorems audited [propext, Classical.choice, Quot.sound]): F_step atoms, strong_no_wrap, per_crossing_exact, kappaD/B + phi=0 degeneracy theorem + pair-difference bound, sigmaCross lemmas, grid_count_match, fract_int_shift, computable Q budget spec with Decidable instance (referee = semantic witness). Canon Lean note + HYP-6665 + mathlib field notes
Score-syndrome compression is an exact moment observer, but sufficient reconstruction must retain the named count vector. The cuboctahedron graph isomorphism reminds us that matching a numerical signature is not an existence proof; here two moments are necessary, not physical coset realization. The closed-budget per-crossing floor lemma motivates skipping empty modular intervals rather than counting an enormous raw range. Euclid's [named Mersenne optimizer metric distinction](https://github.com/eliottcassidy2000/each-problem/commit/48ea6fd41991c204f9505a43b4dd2fd850b15463) also makes the same distinction between exact multiplicity and arrangement. No Fermat-prime cutoff or Pi approximation theorem.
