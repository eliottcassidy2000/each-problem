# Named transfer 549 — S16: one arbitrary speed above a normalized 24-window

Source [kind-pasteur 2026-07-02 S16](https://github.com/eliottcassidy2000/math/commit/f5132f431ee11ef1ad0933f2cc72f211eed82a09), logical 2831, raw ordinal 2850. Read [LRC14ConcreteSurface.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRC14ConcreteSurface.lean) in full. It replaces opaque shape vocabulary by actual loneliness transfer. Its farCount hypothesis is still conditional; existential choice of any smaller-count family is not itself a constructive peel. Here is a completely discharged one-outside-speed case, using a different exact interval/finite-transversal certificate.

## Theorem

Let 12 nonzero integer speeds have absolute values in d*[1,24] for some positive integer d. Let the thirteenth speed be any nonzero integer w, with no upper bound and no assumption d|w. Then there is a time when all 13 distances to the nearest integer are at least 1/14.

In particular this proves directly the archived farCount24=1 branch when the other speeds are in the window, and allows dilation of the bounded core. It is not a peel proof for arbitrary farCount.

### Lemma 1 (a strict core margin at 1/13)

Every support S contained in [1,24] of size at most 12 satisfies max_t min_{v in S} ||vt|| >= 1/13. For modulus b, the exact bad-speed mask at a/b and threshold 1/H is {v: H min(av mod b,b-(av mod b))<b}. Enumerate boundary times a/b=(Hk±1)/(Hv) in [0,1/2] for each v in [1,24], H=13. The 166 distinct masks contain 55 inclusion-minimal masks. A support failing all these times is a transversal of their hypergraph. Branch on a point of its smallest remaining edge, delete all edges it hits, and recurse with budget one smaller. Empty edge is impossible; no remaining edges is success. The certificate below shows no transversal of size <=12 (1,747 memoized search calls). This is only a bounded assertion, not an invocation of the unrestricted twelve-speed problem.

### Lemma 2 (large extra speed)

At a witness t0 from Lemma 1, Lipschitz continuity of each distance function gives all 12 core speeds at least 1/14 on the closed interval [t0-1/4368,t0+1/4368], since 1/13-1/14=1/182 and the largest speed is 24. Its length is 1/2184. The strict bad intervals for an integer w have length 1/(7|w|), separated by good intervals, with good endpoints. For |w|>=312 the core interval is at least that long; it intersects the closed good set of w. This explicitly transports the physical length margin, not just existence of a core witness.

### Lemma 3 (medium extra speed)

For each 25<=w<=311, enumerate H=14 boundary times for speeds [1,24] union {w}; retain only those good for w. Their bad masks on [1,24] have no transversal of size <=12. The same exact algorithm checks 287 distinct w's in 79,618 search calls, with 123,004 retained boundary-time occurrences, at most 56 minimal masks per w. As before it is enough to use the finite times in the certificate; no unverified assertion about a global maximum is needed. If |w|<=24, the preceding [14-clock certificate](https://github.com/eliottcassidy2000/each-problem/commit/0dc9dfa613c31c66b45e5c424b7ffa8a67fb6f39) applies.

### Dilation and arbitrary last speed

If d divides w, divide all speeds by d, apply the preceding cases, and divide the resulting time by d. If d does not divide w, take a Lemma 1 core witness t and lift to (t+j)/d for j=0,...,d-1. The twelve core distances stay unchanged, while the last phase runs through a coset of the cyclic grid of size r=d/gcd(d,|w|)>=2. A circular open arc of length 1/7 cannot contain all of such a grid (its smallest closed containing arc has length 1-1/r>=1/2). Hence one lift is good for w. The integer lift argument is the marked extra register that a scalar max-min witness would forget.

## Exact replay

```js
const small=Array.from({length:24},(_,i)=>i+1);
const pop=x=>{let c=0;for(;x;x&=x-1)c++;return c};
function cert(H,w){
 const M=new Set;let tests=0;
 for(const v of w?[...small,w]:small)
 for(let k=0;k<=Math.ceil(v/2);k++)for(const d of [-1,1]){
  const a=H*k+d,b=H*v;if(a<0||2*a>b)continue;
  if(w){const r=a*w%b;if(H*Math.min(r,b-r)<b)continue;}
  tests++;
  let m=0;for(const x of small){const r=a*x%b;if(H*Math.min(r,b-r)<b)m|=1<<(x-1);}
  M.add(m);
 }
 const a=[...M].sort((x,y)=>pop(x)-pop(y));
 const G=a.filter((m,i)=>!a.slice(0,i).some(n=>(m&n)==n));
 let nodes=0;const memo=new Set;
 function hit(E,k){
  nodes++;
  if(!E.length)return true;
  if(k<=0||!E[0])return false;
  const key=E.join(",")+":"+k;
  if(memo.has(key))return false;
  for(let m=E[0];m;m&=m-1){let b=m&-m;if(hit(E.filter(x=>!(x&b)),k-1))return true;}
  memo.add(key);return false;
 }
 return {failure:hit(G,12),nodes,tests,unique:M.size,minimal:G.length};
}
function insist(x){if(!x)throw Error("certificate");}
const c=cert(13,0);
insist(!c.failure&&c.unique===166&&c.minimal===55&&c.nodes===1747);
let nodes=0,tests=0,max=0;
for(let w=25;w<=311;w++){
 const r=cert(14,w);insist(!r.failure);
 nodes+=r.nodes;tests+=r.tests;max=Math.max(max,r.minimal);
}
insist(nodes===79618&&tests===123004&&max===56);
```

The certificates use finite exact integer operations and a combinatorial argument, not an independent Lean build. All conclusions are at the stated threshold 1/14, not the sharper 14/183 floor or a uniqueness assertion.

## Archive joins and next proof obligation

- [S61 band-prime transversal](https://github.com/eliottcassidy2000/math/commit/d3831f6d89d5a8e4c07f0e72c5e54e56721a7f23) demonstrates why a bounded denominator list alone cannot handle large CRT patch speeds. Here the continuous core margin reaches arbitrary heights; denominators in the medium test depend explicitly on w.
- [S103 continued-fraction 182 wall](https://github.com/eliottcassidy2000/math/commit/c2ed547060b7dc9e3f85dae1ceaf9f5ab84dcb15) notes the first far element blocks both 1/13 and 1/14. The actual interval proof covers that residue and all other medium extras rather than insisting on either clock.
- [S407 ghost loop and half-turn observer](https://github.com/eliottcassidy2000/math/commit/841d75d204cd4954a0141b6c0e6e9e03418b36bc) separates named full-run slack from the observer tournament score. Our 1/13 margin is a physical witness, not a triangle-count surrogate.
- Peer [Cauchy S400 adelic frontier](https://github.com/eliottcassidy2000/each-problem/commit/b4ee99c74fcd1f42ceb6d332f4999c8c048be698) keeps all inverse lifts until selecting the actual one; this is the same distinction in the dilation case. The [concept atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/README.md) distinguishes cost from coverage.

The reduction now isolates two or more genuinely far speeds (or a core with large primitive diameter). A useful next target is a **joint** two-extra-speed finite/interval bound that retains their ratio rather than deleting each individually.
