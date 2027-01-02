# S86b: shifted-sector occupancy law from marked gap excesses

Source [codex S86b](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50557), actual [LRCDenseCovers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCDenseCovers.lean) and [LRCBonferroniMeasure](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCBonferroniMeasure.lean) read. Their anchored dense-cover inclusion and probability Bonferroni glue are sound in their stated domains. Here is an all-q occupancy refinement of S84/S86.

Let X be a finite nonempty phase set. Scale positions by q>=2, making the circle length q and each bin length 1. Pick a shift u mod 1 uniformly; bins are [u+j,u+j+1) modulo q, j=0,...,q-1. For each consecutive phase gap (a_i,b_i) in these scaled coordinates (unwrap the last gap), let

    h_i=(b_i-a_i-1)_+,  m_i=floor h_i,  r_i={h_i},
    J_i=(a_i,a_i+r_i] mod 1,  B=sum_i m_i.

The number C(u) of empty bins has the exact pointwise formula

    C(u)= B + sum_i 1[u in J_i].

For a gap of length <=1, no bin fits strictly after its left phase and up to its right phase (the right endpoint is excluded from our half-open bin). Otherwise the bin starts in this gap are exactly u+j in (a_i,b_i-1]. Their count is floor(b_i-1-u)-floor(a_i-u)=m_i+1[u in J_i]. Distinct gaps cannot share such a bin. The formula includes exact boundary conventions. It handles one phase too: its gap has length q, h=q-1 and C=q-1 for every u.

Thus the deterministic integer part is independent of the grid shift; the residuals are overlapping Bernoulli arcs with **marked projected starts**, not independent coins. Exact consequences:
- E C=sum_i h_i=q sum_i (g_i-1/q)_+, where g_i are unscaled gaps.
- Probability of no empty bin is zero if B>0, otherwise 1-mu(union_i J_i).
- Var C=sum_{i,j}(mu(J_i intersect J_j)-r_i r_j), including i=j.
- E[(1+z)^C]=(1+z)^B sum_{S} z^{|S|} mu(intersection_{i in S}J_i). The empty intersection has measure 1. This gives every factorial moment and the full histogram, including arbitrary fixed marks on a phase configuration.
- All shifts cover iff B=0 and every r_i=0, equivalently every original gap <=1/q. The histogram preserves the difference between the actual dense predicate and one anchored cover read.

There is a simple exact compiler: sweep residual endpoints modulo 1, adding +1 at arc start and -1 at arc end (with wrap and a starting count); the integer level on each interval gives its probability weight. O(r log r) comparisons for r phases, independently of q. Use the actual endpoint jumps from the S86 signed charge register; no binwise independence or exponential inclusion-exclusion is needed if the whole histogram is desired.

## Exact replay

All 4,095 nonempty subsets of the twelve twelfth-circle sites, q=2,...,8: 28,665 shape/q rows, 119,225 shift pieces, 11,395 rows with a nonzero deterministic base, zero discrepancies in direct occupied-bin count, gap-law count and mean. Integer arithmetic, no tolerance. This tests the whole count, not only p0.

```js

const D=12;let checks=0,bad=0,pieces=0,integerBase=0;
for(let mask=1;mask<(1<<D);mask++){
 let X=[];for(let i=0;i<D;i++)if(mask>>i&1)X.push(i);
 for(let q=2;q<=8;q++){
  let arcs=[],base=0,exp=0,cuts=new Set([0,D]);
  for(let i=0;i<X.length;i++){
   let a=q*X[i],b=q*(i+1<X.length?X[i+1]:X[0]+D),h=Math.max(0,b-a-D);
   exp+=h;base+=Math.floor(h/D);
   let r=h%D,s=a%D;if(r){arcs.push([s,r]);cuts.add(s);cuts.add((s+r)%D)}
   cuts.add(a%D);
  }
  if(base)integerBase++;
  let a=[...cuts].sort((a,b)=>a-b),mean=0;
  for(let j=1;j<a.length;j++){
   let t=a[j]+a[j-1],w=a[j]-a[j-1];
   let occupied=0;
   for(let x of X){let r=(2*q*x-t+2*q*D)%(2*q*D);occupied|=1<<Math.floor(r/(2*D))}
   let direct=q-occupied.toString(2).replaceAll("0","").length;
   let predicted=base+arcs.filter(([s,r])=>{let v=(t-2*s+2*D)%(2*D);return 0<v&&v<=2*r}).length;
   if(direct!==predicted)bad++;mean+=w*direct;pieces++;
  }
  if(mean!==exp)bad++;checks++;
 }
}
let res={checks,bad,pieces,integerBase};console.log(res);
```

Three archive lenses: [commensurate tower and fattening](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L12719-L12727), [odd Fourier gate and finite certificate](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L35341-L35349), [forbidden residue hierarchy](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L64781-L64789). This is a phase-local marked histogram and improves the observation interface; it does not establish a universal runner-speed extremum, nor a new Lean replay.
