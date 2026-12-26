# Critical six-tooth overlap: an effective first-speed cap at 1/12

Answers the missing six-replacement step of [the seven-small boundary compiler](https://github.com/eliottcassidy2000/each-problem/blob/a6bce10ed063574d3d3cf68870ac6a92a6958668/research-ledgers/riemann-math-archive-20261223/492-klein-S313d-seven-small-below-one-twelfth-spectrum.md). In fact one positive-length physical interval already forces overlap. A jointly marked interval pair is unnecessary for existence of a cap, though it could greatly improve its size.

**Theorem.** Fix r≥2 and a bounded interval I of length L>0. At h=1/(2r) put B_v={t∈I: ||vt||≤h}. There are constants V and η>0 depending only on I,r such that any r positive integer speeds v_i≥V have a pair whose B-sets overlap in measure at least η. Consequently no such r speeds can cover I with these teeth once their minimum is large enough. For rational endpoints of I the resulting first-speed cap is computable by a finite explicit procedure. This is not a uniform numerical cap independent of I.

## 1. The no-overlap limit forces a common fast phase

Choose the triangular one-periodic bump f(x)=(1−||x||/h)_+, so 0≤f≤1_{||x||≤h}. Its Fourier coefficients are nonnegative: c_0=h and c_k=h(sin(πkh)/(πkh))² for k≠0. Their sum is f(0)=1. For D≥1 the degree-D truncation g has sup error at most 2/(π²hD). Choose D so this is ≤h²/16.

Fix R>8/(L h²). Suppose v,w>R and there is no nonzero pair of integers (k,l) of absolute values at most D with |kv+lw|≤R. On I, the constant term of g(vt)g(wt) integrates to Lh²; all remaining terms together have absolute integral ≤1/(πR), since the coefficient absolute sum is at most 1 and |∫_I exp(2πiωt)dt|≤1/(π|ω|). The f–g product approximation costs at most L(2ε+ε²), ε=h²/16. Thus |B_v∩B_w|≥Lh²/2. This bound includes boundary contacts harmlessly.

If some pair already has that overlap there is nothing to reduce. Otherwise, relative to v_1, every other v_i has a relation p_i v_1−q_i v_i=d_i with 1≤p_i,q_i≤D and |d_i|≤R. The two coefficients must have opposite signs as v_i>R. There are finitely many relation lists. In each choose s=lcm(q_i) and write v_1=sn+j, 0≤j<s. Keeping only compatible residues, all v_i=a_i n+b_i with positive integers a_i and integers b_i. This is now a finite family of affine phase charts, not a bound on the largest original speed.

## 2. There cannot be a phase tiling for a continuum of physical times

For a fixed affine chart define
`D_i(t)={u∈R/Z: ||a_i u+b_i t||≤h}`.
Each fiber D_i(t) has length 2h=1/r. If every integrated pair overlap ∫_I |D_i(t)∩D_j(t)| dt vanished, for almost all t these r sets would have multiplicity identically one almost everywhere in u.

The signed endpoints of a tooth family are the finitely many affine functions modulo one
`u=(m±h−b_i t)/a_i, m=0,...,a_i−1`.
An entry and exit whose affine functions are not identical modulo one can meet at only finitely many times on bounded I (or never). Choose a time in the full-measure exact-cover set outside those coincidences. The signed endpoint multiset must cancel there because the multiplicity is constant on the circle. The only cancellations available are identically coincident endpoints. Thus these very cancellations would work for every real t, so the multiplicity would be constant almost everywhere in u for every t. Its integral is always one. At t=0 all families contain an open neighborhood of u=0, contradiction since r≥2. Hence some integrated pair overlap is strictly positive in every affine chart, including any chart containing repeated speeds.

## 3. Effectivity and return to actual time

For a fixed chart and rational I, the overlap integrals are rational polygon areas: inside I×[0,1], split by the integer break lines a_i u+b_i t=m±h and intersect strips. Each chart has positive maximum pair overlap. Take η to be no larger than h²L/2 and half of the smallest such maximum over the finite nonempty chart bank (if no charts use just h²L/2).

For a fixed pair, its actual overlap samples u={nt}. On each full length-1/n period freeze t at its left endpoint. For both the physical average in the block and the phase average, changing t in that block can affect membership only when a_i u+b_i t is within |b_i|/n of a strip edge. The fiber measure of these two neighborhoods is at most 4|b_i|/n; sum this bound over the pair and over the blocks. Accounting for at most two partial periods, the error of the actual overlap from the polygon area is at most `[8L(|b_i|+|b_j|)+4]/n`. Thus one can force physical overlap ≥η by an explicit lower bound on n in each chart. Since v_1=sn+j, choosing a common sufficiently large minimum speed guarantees these bounds; combine with R.

Lastly each tooth family has measure ≤2hL+1/v_i by integration over full periods and the remaining partial periods (equivalently, start at the left endpoint and integrate floor(v_i L) complete periods first). Subtract the overlap of the selected pair from the sum of all lengths. The union measure is at most L+r/min v_i−η, so the family cannot cover I once min v_i exceeds r/η. This proves the effective first-speed cap at the critical density, without a positive deficit in the individual length sum.

## Six small speeds

For every six-element B⊂{1,...,12}, there is t=p/q∈(0,1/2] with q≤14 and every ||bt||>1/12. The following finite witness test checks 924 bases; choose a small rational closed interval about the witness within the strictly good set. Apply the theorem with r=6. After appending the first additional speed, the previous sharp-tooth occupancy cap applies with at most five remaining teeth whenever the live state contains a positive-width interval. An isolated rational point bank is instead handled by finite modular masks, as in the seven-small analysis. Thus there is an effective finite-prefix plus point-bank reduction on the six-small stratum at 1/12; this note does not run the resulting classification or claim a practical cap.

```js
const masks=[];
for(let q=2;q<=14;q++) for(let p=1;2*p<=q;p++){
  let m=0;
  for(let v=1;v<=12;v++){
    const x=v*p%q;
    if(12*Math.min(x,q-x)>q)m|=1<<(v-1);
  }
  masks.push(m);
}
let n=0;
for(let b=0;b<4096;b++) if(b.toString(2).replace(/0/g,"").length===6){
  if(!masks.some(m=>(m&b)===b)) throw Error("missing interval");
  n++;
}
if(n!==924)throw Error("incorrect census");
```

## Three archive lenses

- [Named walk probe](https://github.com/eliottcassidy2000/math/blob/32312c00792a6b4c621f50ec6161cf0484992234/agents/broadcast/MSG-315-from-opus-2026-03-21-opus-2026-03-21-s98b-hidden-o.md) illustrates why marginal or aggregate information can miss the surviving register: here a common fast phase replaces independent tooth measures.
- [Affine-pencil walk identity](https://github.com/eliottcassidy2000/math/blob/08a67e2a86ef689f0512b58c7dc6c46f78efa98a/agents/broadcast/MSG-1103-from-monad-explorer-2026-06-15-monad-explorer-s8-proved-walk.md) uses an equality that persists throughout a parameter family; here an endpoint coincidence at a generic time propagates only because the two affine functions are identical.
- [Reduced denominator versus actual representation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L2646-L2654) motivates keeping the actual integers p_i,q_i and the compatible residue j, not just a limiting rational slope.

The [marked-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md) separates an exact register from its numerical efficiency. The remaining task is to shrink the explicit relation/area cap enough to run the six-small bank, not to presume that finite reduction classifies the boundary.
