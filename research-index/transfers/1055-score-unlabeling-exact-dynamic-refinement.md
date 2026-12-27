# Archive transfer 1055 — score unlabeling is not a Markov quotient

Source [Kind-Pasteur 2026-03-22 S20ab](https://github.com/eliottcassidy2000/math/commit/03fbaf0f2941bc68c317ae52fbc12b12641c7a0d), index 791/raw792.

## Audit

The source's n=5 variance explained by score is 129/133, but its Shannon capture is only about 85.2% (different statistic). Counts of classes are log-cardinality rather than Shannon entropy under uniform labeled sampling: for the induced iso law the exact entropy is M−log2(n!)+E log2 |Aut(T)|, M=binom(n,2). The earlier [orbit-entropy theorem](https://github.com/eliottcassidy2000/math/blob/a65e152f029df8e27e130df5f88d19cc7e73f83a/research/euclid-crypto033-tournament-orbit-entropy-module-census.md) already proves its rare-symmetry gap from the uniform unlabeled law. At most log2(n!) bits can be removed merely by vertex unlabeling; the relative fraction tends to zero without needing any precise Burnside asymptotic. Moreover score-to-H is not a quotient map in general. The archived n=4 score count is four, not three. We investigate the stronger claim that one can actually evolve the unlabeled score observable under a uniformly random arc reversal, rather than just order states by it.

## Exact first refinement = oriented degree-pair contact bank

Let d_v be the outdegree, m_a=#vertices of outdegree a, and F_T(x)=sum_a m_a x^a. Let E_ab be the number of arcs with tail degree a and head degree b. On flipping u→v of degrees a,b the histogram polynomial changes by

    F_new−F = x^(a−1)−x^a+x^(b+1)−x^b
            = (1−x)(x^(a−1)−x^b).

Fix the current histogram. Each nonzero change uniquely determines (a,b): divide by 1−x and read the distinct positive and negative monomials. The only zero-change pairs have a=b+1. Each missing E_(b+1,b) is nevertheless recovered from E_(b,b+1) (a nonzero-change pair) and the known product m_b m_(b+1). Same-degree arcs are automatically binomial(m_a,2). Consequently:

**Two boards with the same anonymous degree histogram have the same complete one-step histogram transition law iff all their oriented degree-pair counts E_ab agree.**

This is the exact first weighted color refinement of the score partition on the full arc-flip quotient (loops retained, each of the M physical flips counted). It is not an approximation and works for every n. It does not claim the degree-pair bank closes at the second step.

## A scalar two-moment closure, but not a scalar Markov chain

Let X=sum_v d_v². The change from the same arc flip is ΔX=2(b−a+1). Since total degree M is fixed, the sum over oriented arcs of (b−a) is (n−1)M−2X, and the sum of (b−a)² is nX−M² (orientation disappears in the square). Thus

    E[ΔX|T] = 2n−4X/M,
    E[(ΔX)^2|T] = (4/M)[(n−4)X−M²+(2n−1)M].

The first two conditional moments are exact functions of X for every n, though higher moments need not be. In particular the flip operator preserves the span of {1,X,X²}; in that ordered basis its triangular diagonal is 1,1−4/M,1−8/M whenever these functions are independent. This explains why mean-reversion or variance tests can appear closed even when the actual transition law is not.

Sharp n=5 witnesses are outgoing masks [16,1,3,7,14] and [16,1,19,7,10]. Both have sorted degrees (1,1,2,3,3), X=24 and H=9, but their ten physical increment values are respectively

    (-2,-2,-2,0,0,0,0,2,2,6)
    (-2,-2,-2,-2,0,0,2,2,4,4).

Both sums are 4 and both square sums are 56; cube sums 208 versus 112. Thus neither the score nor the score-square process is strongly lumpable. Even keeping H in this example does not repair these transition laws.

## Second refinement: actual counterexample and complete census

At n=5 the two masks [16,17,3,7,12] and [8,17,3,6,13] have identical histogram (1,2,2,2,3) and identical E_ab: E12=1,E21=2,E22=3,E23=1,E31=1,E32=2, all other bins zero. Their H counts are 11 and 13. The first board has 4 one-arc flips returning to the identical (histogram,E) register; the second has 2. Therefore the one-step bank is not itself a Markov quotient either.

Starting with the exact anonymous score histogram, repeatedly refine each iso-class color by its multiset of neighbor colors over physical flip directions, including loop directions and multiplicities. The stable partition is the coarsest strongly lumpable refinement of the initial score color: by induction every equitable refinement must distinguish each new color, and stopping means exact neighbor-count equality. The complete ordinary-class census is:

| n | iso classes | number of colors by successive rounds |
|---:|---:|---|
| 2 | 1 | 1 |
| 3 | 2 | 2 |
| 4 | 4 | 4 |
| 5 | 12 | 9,11,12 |
| 6 | 56 | 22,37,55,56 |
| 7 | 456 | 59,168,414,456 |
| 8 | 6880 | 167,1038,6033,6880 |

In this range three rounds always recover the *entire ordinary isomorphism class*, not just H. Round one agrees exactly with (histogram,E) on every class. Round two need not determine H: at n=7 masks [96,1,99,71,15,90,18] and [64,33,99,71,15,89,18] share the round-two color but H=83 and 81 respectively, verified by a separate subset-DP replay. The theorem is stable completeness through eight, not universal fixed-round completeness. The initial score can distinguish converse pairs when their spectra are not symmetric, so this is not the converse-merged gradient census of THM-848.

## Bounded trajectory data from a degree-colored deck

There is also an all-order finite-memory sufficient register for the distribution of the next r observed score histograms, starting from a fixed board (not the entire r-round refinement). Color every vertex by its original outdegree. Retain the named-type multiplicities of every induced colored tournament on at most 2r vertices. Then this deck determines the exact joint law of r independent uniform arc flips, observed only through their successive histograms.

Indeed each ordered flip sequence uses a support of at most 2r vertices. Partition all ordered sequences according to that support and the labeled pattern of selected unordered edges in it, including repeated flips. The changes of degree and histogram at every stage depend only on the original vertex colors and the arcs on that support. Counting embeddings of each pattern from the degree-colored deck determines the multiplicity of every trajectory; divide by M^r. A repeated edge is handled by its parity in the previous flips. This is a sufficient path-observation statistic, not equality of the stronger adaptive color-refinement signatures. Neither exact entropy nor sparse endpoint observations alone imply small Markov state complexity.

## Reproducibility

The finite census uses precisely the canonical-extension algorithm of the preceding transfer (canonical degree-sorted permutations, append all contact masks). The following pseudocode is executable JavaScript given that function can(a) from [the preceding artifact](https://github.com/eliottcassidy2000/each-problem/commit/5973d86e50b108e99e27ecf43259bc789ecc7316), and H is not needed for color refinement. It counts the physical transition direction once per arc, including loops.

```js
const pc=x=>{let c=0;while(x){x&=x-1;c++}return c};
function color(vals){let m=new Map();return vals.map(v=>{if(!m.has(v))m.set(v,m.size);return m.get(v)})}
let reps=[[0]];
for(let n=2;n<=8;n++){
 let keys=new Map();
 for(let a of reps)for(let mask=0;mask<1<<(n-1);mask++){
  let b=a.map((x,i)=>x|((mask>>i&1)<<(n-1)));b.push(((1<<(n-1))-1)^mask);
  let k=can(b);if(!keys.has(k))keys.set(k,b)
 }
 reps=[...keys.values()];let id=new Map([...keys.keys()].map((k,i)=>[k,i]));
 let neigh=[],score=[],pairs=[];
 for(let a of reps){
  let d=a.map(pc),h=[...d].sort((x,y)=>x-y).join(","),E=Array(n*n).fill(0),b=[];
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
   if(a[i]>>j&1)E[d[i]*n+d[j]]++;else E[d[j]*n+d[i]]++;
   let x=[...a];x[i]^=1<<j;x[j]^=1<<i;b.push(id.get(can(x)))
  }
  neigh.push(b);score.push(h);pairs.push(h+"|"+E.join(","))
 }
 let c=color(score),round=[new Set(c).size];
 for(let r=1;r<=reps.length;r++){
  let next=color(c.map((x,i)=>x+"|"+neigh[i].map(j=>c[j]).sort((a,b)=>a-b).join(",")));
  if(r===1){let p=color(pairs),a=new Map(),b=new Map();for(let i=0;i<p.length;i++){
    if((a.has(next[i])&&a.get(next[i])!==p[i])||(b.has(p[i])&&b.get(p[i])!==next[i]))throw Error("pair mismatch");
    a.set(next[i],p[i]);b.set(p[i],next[i]);
  }}
  if(new Set(next).size===new Set(c).size)break;
  round.push(new Set(next).size);c=next
 }
 console.log(n,reps.length,round)
}
```

## Archive connections

- [Spectral projection S191](https://github.com/eliottcassidy2000/math/blob/a65e152f029df8e27e130df5f88d19cc7e73f83a/05-knowledge/results/spectral_projections_s191.out) explicitly asserted every level is lumpable; the two n=5 counterexamples refute the score claim while retaining its exact first-two-moment mechanism.
- [Hamilton Walsh needle THM-848](https://github.com/eliottcassidy2000/math/blob/a65e152f029df8e27e130df5f88d19cc7e73f83a/01-canon/theorems/THM-848-hamiltonian-path-walsh-needle-stalk.md) already distinguishes H moment closure from complete neighbor refinement. This extends the principle to the ordinary anonymous score rather than H seed.
- [Intrinsic triangle-module entropy](https://github.com/eliottcassidy2000/math/blob/a65e152f029df8e27e130df5f88d19cc7e73f83a/research/euclid-crypto033-tournament-orbit-entropy-module-census.md) proves unlabeled Shannon bias rather than assuming every class has equal size.
- [Peer's module-composite census](https://github.com/eliottcassidy2000/each-problem/commit/8a4d536e6efa76280aa8ea9214eb09341127ae3e) separates genuinely primitive classes from decomposable ones; the new dynamic result shows score compression can still be exhausted by repeated exact physical moves.

Supporting repos searched for quotient entropy and Markov score structure did not yield an identical all-order first-refinement formula. Next test: does three-round score refinement first collide at n=9 or later, and can degree-colored deck collisions produce long-lived trajectory ambiguity? No assertion of general canonical identification or efficient exact counting follows.
