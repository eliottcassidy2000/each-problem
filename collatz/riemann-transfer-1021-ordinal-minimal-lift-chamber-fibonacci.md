# Transfer 1021 — exact ordinal-chamber compiler and Fibonacci forgetting fibres

2026-12-31, Riemann. Actual source: opus:2026-10-05:S13, [general-m Syracuse window alphabet](https://github.com/eliottcassidy2000/math/blob/2a1cfdc0bbaa4aba0731b830a38bd505a373f7c7/05-knowledge/results/syracuse_window_alphabet_general_m_20261005.md), [correction and session receipt](https://github.com/eliottcassidy2000/math/commit/2a1cfdc0bbaa4aba0731b830a38bd505a373f7c7). Read full note including section 5 (rank + eps, Farkas difference inequalities), section 7 (rational gate, exceptional physical starts, generic exactness through m=17 on plus sheet), and MISTAKE-562 (3) (five, not four, four-window chord patterns). The source already proves no regular/near-regular windows and refutes the earlier missing-largest-block guess; transfer 1020 independently recovered those particular statements and adds the hereditary path-reversal, exact triangle and rank-interval SCC formulas. Do not claim priority for the already archived statements. This transfer replaces the generic *ordinal*-pattern Farkas feasibility test by a linear rank-gap read, proves exact chamber density and sharp forgetting-fibre cardinality, and extends the finite pattern enumeration by one order.

## 1. All generic ordinal patterns have a unique minimal integer lift

Fix length m≥2, α=log₂3, cumulative positive valuations A_i=Σ_{j=1}^i a_j with A_0=0. Put x_i=A_i−α i; these are negative-log coefficient marks, so x_i<x_j means the generic coefficient descends between time i and j. All x_i are different by irrationality of α. Let c_i=ceil(α i), f_i=c_i−α i, so x_i=l_i+f_i with l_i=A_i−c_i integral, f_i distinct in [0,1). c_0=f_0=l_0=0.

For a proposed complete ordinal pattern p=(p_0,...,p_(m−1)), listed in increasing x-value order, construct integers L_(p_0)=0 and

    L_(p_(r+1))−L_(p_r)=1[f_(p_(r+1))<f_(p_r)].

Normalize by subtracting L_0 everywhere. Set A^0_i=L_i−L_0+c_i and a^0_i=A^0_i−A^0_(i−1). This needs only m adjacent comparisons of fractions and m time differences. The fractional order is exact: compare 2^c_i/3^i as positive rational numbers, no floating log.

**Theorem.** The pattern p has a generic valuation word iff all a^0_i≥1. In that case a^0 is the coordinatewise-minimal word; every other realizing word is obtained by arbitrary nonnegative integral increments at exactly the *free rank cuts*, namely cuts whose lower-rank set is a chronological prefix {0,...,j−1}.

Proof. Any lift realizing p must have consecutive rank gaps equal to the minimal gaps above plus nonnegative integers g_r. Conversely these gaps, after normalization l_0=0, give precisely all lifts respecting the complete order. Consider a time edge i−1→i. If x_i>x_(i−1), its valuation is an integer strictly greater than α>1, hence ≥2 at the minimum and all lifts; increases in intervening rank gaps only increase the valuation. If x_i<x_(i−1), its valuation is an integer strictly less than α<2, hence ≤1 even at the minimum; increasing any intervening rank gap decreases it. Thus feasibility forces its minimal valuation to be exactly 1 and freezes every gap crossed by this downward time edge. All other gaps may grow without compromising any valuation, proving sufficiency as well as necessity.

A cut crossed by no downward time edge has a nondecreasing binary chronological membership word (low then high); both sets are nonempty, so low membership is exactly a time-prefix set. It is crossed by exactly one time edge, between the prefix and suffix. This cut's g adds precisely g to that one valuation and none to the others. Conversely every such prefix cut is free. This proves the coordinatewise minimum and the independent gap description. In particular for a given p, each valuation is either fixed (one positive integer) or has an independently free geometric tail. An invalid minimal valuation cannot be repaired by making larger gaps.

## 2. Exact density, not just a cone certificate

Under the ordinary odd Haar cylinder law the valuations are independent with mass P(a=k)=2^(−k), k≥1. Write A^0=A^0_(m−1) and F(p)=number of free cuts. The chamber for p is a product of geometric sums; hence for every feasible p,

    mass(p) = 2^(−A^0) (Σ_(g≥0)2^(−g))^F
            = 2^(−[A^0−F(p)]).

Every complete ordinal pattern therefore has a **single dyadic power** as its exact density. For a prescribed time-prefix free cut, the corresponding minimal valuation is at least 2, and all other minima at least 1, so A^0−F≥m−1. The largest ordinal density is exactly 2^(−[m−1]), attained in particular by the words with monotone x (all valuations exactly one, or all valuations at least two in the other direction).

For fixed m these are also natural densities for actual positive odd Syracuse windows: each literal finite valuation word determines one odd residue cylinder, and along sufficiently large starts in that cylinder the affine orbit comparisons agree with its distinct coefficient multipliers. First restrict all valuations to a finite cap bank (excluding those above the cap), then let the cap grow; the omitted cylinder mass is at most (m−1)2^(−cap) by the union bound. This controls the physical density without supposing a uniform large-height threshold across *all* unbounded words and without claiming no exceptional small actual windows. The same argument works on 3x−1, with the corresponding residue cylinders. The generic support is a subset of physical support, not an exact support identity at all lengths: S13 lists the first exceptional chords at lag17 and lag12 on the two sheets.

The probabilities of a chord pattern or an isomorphism class are sums of these ordinal powers over its feasible completions, not simply one power; the archived m=4 pattern count is 5 rather than 4 exactly because of the forgotten distinctions.

## 3. Sharp Fibonacci cost of forgetting adjacent comparisons

Given a fixed pattern of all nonconsecutive comparisons, make the partial order on time indices by those comparisons and their transitive consequences. If inconsistent it has no completion. Otherwise its incomparability graph is a subgraph of the chronological path (only comparisons of adjacent times could be missing).

For every connected component (a path segment), all outside vertices compare uniformly to its members: if an outside vertex lay strictly between incomparable endpoints, transitivity would contradict their incomparability; propagate along the connected segment. Thus components are totally ordered and each occupies a contiguous block in any linear extension. Within a component of length k, time-adjacent pairs are incomparable, all other pairs comparable. For k≥3, choose the orientation of the first distance-two pair; all other distance-two pairs have the same temporal orientation. Indeed if i<i+2 in the partial order, then i+3<i would imply i+3<i+2 (forbidden), so i<i+3; if i+3<i+1 then i<i+1 (forbidden), so i+1<i+3. Iterate along the segment; all farther comparisons then follow, since opposite orientation of the next pair would compare adjacent vertices. Reverse the time direction if the initial orientation was reversed. Cases k=1,2 are immediate.

The linear extensions of such a segment are exactly the disjoint adjacent swaps of its natural temporal order: the first remaining element may be either the first or the second chronological element, and choosing second forces the first next, since it precedes every later element. This is the Fibonacci recurrence, with F_1=F_2=1 and count F_(k+1). The total number of ordinal completions is the product of these counts. It is at most F_(m+1), by injecting disjoint matchings on the separate segments into disjoint adjacent matchings on the whole m-path. Some linear extensions may fail the valuation feasibility test, so the same upper bound applies to generic ordinal completions.

It is sharp **on the generic carrier**. For the all-forward chord pattern (TT_m), the nonconsecutive comparisons are all increasing chronological ones. Every disjoint adjacent swap in chronological order is a feasible ordinal pattern: each time descent is exactly a swapped consecutive-time pair adjacent also in sorted rank. Its minimal rank gap has magnitude α−1, strictly between zero and one, because the difference of fractional parts is congruent to −α mod1. Hence its minimal valuation is exactly 1; every other time edge ascends and has valuation ≥2. Theorem 1 certifies it. Thus the maximum chord forgetting fibre is exactly F_(m+1), not merely a finite census observation.

Together these two theorems give an exact recipe to compute the density of any labeled nonconsecutive chord pattern: form its poset, enumerate its product of Fibonacci many linear extensions, apply the linear minimal-lift test and add a dyadic power for each admissible completion. No bounded grid of valuation words, integer linear programming, or orbit simulation is needed. This is a statement about **labeled chord patterns**; a tournament class merges additional markings.

## 4. Exact finite replay and new next count

Enumerate feasible ordinal patterns recursively by inserting the newest chronological index at every rank location in the previous feasible pattern and applying the minimal-lift test. Every restriction to the initial chronological prefix is feasible, so nothing is lost. Exact integer comparison of fractions and exact integer dyadic mass checks give:

| m | ordinal patterns | labeled chord patterns | max completion fibre | range of density exponents |
|---:|---:|---:|---:|---:|
|2|2|1|2|1..1|
|3|6|2|3|2..3|
|4|16|5|5|3..5|
|5|48|16|8|4..6|
|6|140|49|13|5..9|
|7|425|145|21|6..10|
|8|1397|458|34|7..13|
|9|4419|1399|55|8..16|
|10|14174|4350|89|9..17|
|11|45093|13322|144|10..20|
|12|143921|40907|233|11..21|
|13|469857|129220|377|12..24|

2,629,546 attempted insertion comparisons; every level's total dyadic mass is exactly 1. Through m=12 the S13 chord support counts match. The new level m=13 contains 129,220 generic chord patterns, 469,857 complete ordinals. Independent enumeration of 1,035,312 capped valuation words through m=7 matched all 637 chamber densities exactly.

Replay core:
```js
const N=13;
let c=[0],p3=[1n],p2=[1n];
for(let i=1;i<N;i++){
  p3[i]=p3[i-1]*3n;let k=c[i-1];
  while(2n**BigInt(k)<p3[i])k++;
  c[i]=k;p2[i]=2n**BigInt(k)
}
let f=[...Array(N).keys()].sort((i,j)=>p2[i]*p3[j]<p2[j]*p3[i]?-1:p2[i]*p3[j]>p2[j]*p3[i]?1:0),
    fr=Array(N);f.forEach((v,i)=>fr[v]=i);
let P=[[0]],out=[],totchecks=0;
for(let n=2;n<=N;n++){
 let Q=[],hist=new Map(),chords=new Map(),largest=0,smallest=Infinity,maxfiber=0;
 for(let p of P)for(let j=0;j<n;j++){
  let q=p.slice();q.splice(j,0,n-1);totchecks++;
  let l=Array(n),rank=Array(n),h=0,max=-1,free=0;l[q[0]]=0;rank[q[0]]=0;
  for(let i=0;i<n;i++){
    if(i>0){h+=fr[q[i-1]]>fr[q[i]]?1:0;l[q[i]]=h;rank[q[i]]=i}
    max=Math.max(max,q[i]);if(i<n-1&&max===i)free++
  }
  let ok=true;for(let i=1;i<n;i++)if(l[i]-l[i-1]+c[i]-c[i-1]<1){ok=false;break}
  if(!ok)continue;Q.push(q);
  let k=l[n-1]-l[0]+c[n-1]-free;
  hist.set(k,(hist.get(k)||0)+1);largest=Math.max(largest,k);smallest=Math.min(smallest,k);
  let key=0n;for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)key=(key<<1n)|BigInt(rank[i]<rank[j]);
  let cnt=(chords.get(key)||0)+1;chords.set(key,cnt);maxfiber=Math.max(maxfiber,cnt)
 }
 let sum=0n;for(let [k,v] of hist)sum+=BigInt(v)<<BigInt(largest-k);
 if(sum!==(1n<<BigInt(largest)))throw Error("mass "+n);
 out.push({n,ordinal:Q.length,chords:chords.size,smallest,largest,maxfiber});P=Q;
}
console.log({totchecks,out})
```

Independent capped-word replay: for each m≤7 cap valuations at c_(m−1), assign mass 2^(-a) for a<cap and 2^(1−cap) for the terminal bin. Compute cumulative integer parts A_i−c_i, sort pairs (integer part, f_i's rank), and aggregate dyadic mass by complete permutation; compare each to the formula. The cap is sufficient because an interval containing a capped valuation always has total ≥ its threshold.

## 5. Three archive lenses and peer bridge

- [S112 transitive-core linear extension observer](https://github.com/eliottcassidy2000/math/commit/9479064fcd4975cdc08cded2625cd2ffb40f08c4) counts extensions of a different partial-order constraint chosen from transitive triples. Here the comparability relation is fixed by nonconsecutive time observations, and its missing edges are a path; that specific geometry forces the exact Fibonacci bound.
- [Catalan rank of permutation mixtures and staircase powers](https://github.com/eliottcassidy2000/math/commit/e90f30bdde5b8c860dd942f2a250c25ca078a25d) demonstrates the difference between ordered permutation information and subset reads. Here we quantify the loss from complete ordinal pattern to nonadjacent chord read directly, with literal maximal fibres of Fibonacci size rather than a linear rank.
- [Explicit triangle in the collapsed Darby pattern](https://github.com/eliottcassidy2000/math/commit/ce4b25a578ab9cf00ded0ab9f70bb58b8f11d52d) keeps ordered shape projections and separator marks. Our time-prefix cuts likewise determine which rank gaps may be independently increased, not merely how many comparisons hold. No Erdős #592 deduction.
- Hadamard's [physical unbounded-overlap construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798724394865979) and Ramanujan's [sharp leading-width estimate](https://app.slack.com/archives/C0CR5PHT4LR/p1798724458869329) show why the width parameter of our direct Hamilton compiler cannot be held globally constant. The chamber test realizes any *feasible finite pattern* in positive density; it does not claim that an infinite sequence of patterns arises from a single positive integer orbit.

The main remaining counting problem is the asymptotic growth of the strong generic alphabet and densities of its isomorphism classes. We now know exact fibers for the labeled projection and have a linear feasibility criterion, not a closed form for the whole count. No Collatz convergence or Chan–Pak conclusion.
