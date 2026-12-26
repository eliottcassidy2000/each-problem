# A sharp remote-batch bipartite threshold and a local strip tariff

Let A⊂[0,N) and B⊂[x,x+h], x≥N and x=min B, be individually 3-AP-free.
After the forced deletions for progressions with two B points, let G be
the ordinary blocker graph of the remaining A points: an edge a<b has
a label 2b−a∈B. Write d=x−N+1 and z=x−a for an old point. In deficits an
edge joins z<z′ with z′=2z+e, 0≤e≤h. This refines the
[dyadic-shell rounding bound](https://github.com/eliottcassidy2000/each-problem/commit/601c0d3cadeb6c4ba8caefe9a1c40b0c78371393)
near the precise remote boundary.

**Mixed-strip lemma.** Orient each edge from smaller to larger deficit.
A vertex with both incoming and outgoing edges must lie in
`[2d,floor(x/2)]`. In particular if x<4d the whole graph is bipartite,
with exact weighted vertex-cover relaxation. More generally, put
`W=(floor(x/2)−2d+1)_+`. Then the unweighted rounding gap is at most
`r_3(W)/2` (r_3(0)=0), and the weighted gap is at most half the total
weight of the remaining A points in that strip.

Indeed the predecessor has deficit at least d, yielding z≥2d, and
the successor at most x, yielding 2z≤x. Removing the strip leaves only
pure sources and pure sinks, hence a bipartite graph. In a half-integral
optimal vertex-cover solution keep the ones and discard the zeros as
usual. On its half-valued induced graph pay the strip vertices in full
and use the exact bipartite weighted cover on the rest. Its cost there
does not exceed that of the feasible uniform half cover. Thus the extra
cost is at most half the strip weight (or only half the weight of its
half-valued members). Reflection gives the left-batch version.

**Odd-girth fence for narrow batches.** For h>0 put
`epsilon=log_2(1+h/(2d))`. Every odd cycle has at least
`2 ceil(1/epsilon)+1` vertices. In signed log-deficits its steps are
±(1+delta), with 0≤delta≤epsilon. The majority direction supplies at
least one uncompensated unit; each step of the minority direction can
compensate at most epsilon. The sum around a cycle is zero. If h=0
there can be no odd cycles. This is an exact bipartite test whenever the
whole graph is smaller than this odd-girth bound; the strip gives a
different, span-independent exact cutoff.

**Sharp boundary, even with all forced deletions applied.** At x=4d,
the unique possible mixed vertex has deficit 2d and its two neighbors
must be d and 4d, by two consecutive factor-two steps in that interval.
A triangle would require label x+2d in B as well as x. Then its mixed
vertex, at x−2d, is already forced out by those two B points.
A five-cycle nevertheless survives: A={0,2,8,9,12}, N=13,
B={16,18,22}. Here x=16=4d and the only edges are
(0,8), (0,9),(2,9),(2,12),(8,12);
equivalently the cycle is 0–8–12–2–9–0. No forced deletion occurs.
Its integral and fractional cover costs are 3 and 5/2, so the single-site
strip bound is attained. Dilating gives arbitrary scales exactly on the
threshold.

The strip's **order in r_3 is sharp**. Let C⊂[0,M) be any 3-AP-free
set with min C=0 and w=max C, and take any integer L>2w. With the
preceding A_0,B_0 let A=L A_0+C, B=L B_0+C, N=12L+w+1.
Any progression among these sets splits into a coarse progression
and an equal fine digit (the fine expression has absolute value ≤2w<L).
It follows that both sets remain internally AP-free, every forced
deletion remains absent, and the graph consists of exactly |C| independent
five-cycles. Now d=4L−w and x−4d=4w, so W=2w+1, and the gap equals
|C|/2. With C extremal in [0,M), after translating its minimum to zero,
monotonicity and interval subdivision give r_3(W)≤2r_3(M)=2|C|.
Thus the gap is at least r_3(W)/4, with L arbitrarily large compared
with M. This is not an example with an extremal A in its full parent
interval, and it does not produce a cheap batch on an actual extremizer.

No signed power mean or fixed-length asymptotic follows.

## Archive connections

- [Reflection and odd-cycle phase slip](https://github.com/eliottcassidy2000/math/blob/cadf40e87d2659fd5515605de20728291e6e7149/07-reflections/the-linearization-defect-is-the-mu-greater-than-M-locus-kps-S76.md)
  motivates reading signed closure, rather than merely an average color.
- [Affine odd-girth price](https://github.com/eliottcassidy2000/math/blob/c2399aaa7ced5fc976977eea872b4c095603a1ae/research/gauss-erdos151-odd-girth-affine-coset-two-weight-shell-20261223.md) uses a physical
  girth bound to gate a subsequent combinatorial certificate. Here the
  number of minority factor-two steps supplies the girth.
- [Short-cycle pinch interface](https://github.com/eliottcassidy2000/math/blob/e9910293b71c3f3237e22e644dd80b4693ee2b9c/research/hardy-erdos151-triangular-pinch-short-cycle-theta-block-interface.md) keeps
  the literal connector before gluing. Here the mixed strip is precisely
  the carrier connecting the two phases.

## Small exact replay of the lift

```js

const ap=(a)=>a.some(x=>a.some(y=>x<y&&a.includes(2*y-x)));
const A0=[0,2,8,9,12],B0=[16,18,22];
let n=0;
for(let M=1;M<=8;M++)for(let z=1;z<2**M;z+=2){
 const C=Array.from({length:M},(_,j)=>j).filter(j=>(z>>j)&1);
 if(ap(C))continue;
 for(const L of [2*M,5*M,40*M]){
  const A=A0.flatMap(a=>C.map(c=>L*a+c)), B=B0.flatMap(b=>C.map(c=>L*b+c));
  const N=12*L+Math.max(...C)+1,x=16*L,d=x-N+1;
  if(ap(A)||ap(B)||B.some(b=>B.some(c=>c>b&&A.includes(2*b-c))))throw Error('AP');
  const E=A.flatMap(a=>A.filter(y=>a<y&&B.includes(2*y-a)).map(y=>[a,y]));
  if(E.length!==5*C.length||E.some(([a,b])=>a%L!==b%L)||x-4*d!==4*Math.max(...C))throw Error('graph');
  for(const a of A)if(E.filter(e=>e.includes(a)).length!==2)throw Error('component');
  n++;
 }
}
console.log(n);

```
