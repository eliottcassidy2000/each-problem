# S5973 — disjunctive-language necessity and the exact two-sided return modulus

[Source: finite addresses, dyadic returns and logarithmic debt](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_finite_addresses_recurrence_20261209/README.md). Its recurrence-height tradeoff and distinct-odd-input debt wall can be combined, not merely compared. The result below excludes every nonrepeating near-line orbit with even ONE eventually missing finite parity word. The absence of a missing word does not itself exclude a divergent orbit.

## 1. Actual height debt controlled by factor language

Let x_i=T^i(x)>0 be a nonrepeating shortcut Collatz orbit; thus all x_i distinct and x_i→∞ (for each fixed bound there are only finitely many distinct positive integers beneath it). Let W be any tail of its parity word, p_W(L) the number of distinct length-L factors in W, with p_W(0)=1. Put J at the beginning of the tail. For each dyadic shell [2^L,2^(L+1)) there is exactly one representative of every residue mod 2^L. The parity-code permutation therefore implies
```
#{i≥J : 2^L ≤ x_i < 2^(L+1)} ≤ p_W(L).
```
This holds on an actual orbit; no independence, distribution, or average over seeds is assumed. More strongly, the same bound holds in ANY integer interval of length 2^L. The aggregate logarithmic +1 debt on those visits is bounded by the harmonic tariff. Consequently, if all values after some index J'≥J are ≥2^L0,
```
D_infinity − D_J' ≤ (1/3) sum_{L≥L0} p_W(L)/2^L,
D_j = sum_{i<j, x_i odd} log(1+1/(3x_i)),
```
whenever the series is finite. This follows by log(1+t)≤t and summing the shell bound. Only the true orbit's distinctness is used; it is not a bound for repeating cycles.

**Entropy gap implies finite debt, with an effective tail.** If a collection of m-bit words is absent from W, and exactly M out of 2^m are allowed to occur, set r=M/2^m<1. Splitting each L-bit factor into disjoint blocks of length m plus a suffix yields p_W(L)≤2^L r^floor(L/m). Hence
```
D_infinity − D_J' ≤ m/(3(1−r)) · r^floor(L0/m).
```
The bound is computable from any certified finite forbidden-word set, including one missing word (r≤1−2^-m). Equivalently the debt tail decays by an explicit power of the future minimum height. If p_W(L)=O(L^d), the tail is O(L0^d 2^-L0); if p_W(L)≤C Λ^L with Λ<2, the tail is O((Λ/2)^L0). The density of visited integers need not be uniform, but finite factor entropy controls the full reciprocal sum.

Apply the exact identity log(x_j/x_0)=log 3·(o_j−αj)+D_j, α=log2/log3. Since x_j→∞, any nonrepeating orbit with an eventually missing word must have
```
o_j−αj → +∞.
```
Indeed D_j is bounded. **Contrapositive: if a nonrepeating positive orbit has liminf(o_j−αj)<+∞, it must contain EVERY finite binary parity word infinitely often, hence visit every residue class modulo every power of two infinitely often.** A word occurring only finitely often would be absent in a tail. In particular a hypothetical stabilized coefficient survivor returning infinitely often to any fixed strip above the slope line must be fully disjunctive, not just have superlinear complexity. If D_infinity is infinite the same necessity holds. This is strictly stronger than merely requiring p(L)/L→∞ in a subexponential candidate. Full language does not mean normality or uniform frequency. A divergent orbit with o_j−αj→+∞ is not excluded, and neither is a fully disjunctive near-line candidate.

## 2. The exact centered return modulus and height tariff

The source used agreement mod 2^L at two starting times. Preserve the seam after any r steps of their common word w of length L. If b_r is the number of odd symbols before the seam, put
```
d_r=2^(L−r) 3^b_r,
A_r=T^r(a), where a is the canonical least residue of the word.
```
The ENTIRE cylinder has exact r-seam values A_r+d_r k, k integer with a+2^L k>0. This follows by original parity residue bijection and ordered affine multiplication. Conversely every positive representative on this cylinder has the indicated continuation. Thus two equal words from different starts have Δ at seam r precisely d_r times the *same signed integer quotient* k_2−k_1. The past and future contribute coprime prime-power factors to one exact physical modulus, not two independent congruences. At the middle it records both 3-adic past and 2-adic future; at endpoints it reduces to 2^L and 3^b_L.

For m different occurrences (nonrepeating orbit), their k_i are distinct. If all L+1 heights along all occurrences lie in [1,Y], then Y≥1+(m−1) max_r d_r. More exactly, if there is a common lower height floor X, define
```
k_min = max_{0≤r≤L} ceil((X−A_r)/d_r),
k_max = min_{0≤r≤L} floor((Y−A_r)/d_r).
```
The number of possible independent starts in this height window is exactly max(0,k_max−k_min+1). If the starts are post-first-odd and units modulo 3, remove exactly the forbidden residue of k mod3 (since 2^L is a unit). This gives the exact capacity of the marked cylinder, and the sharp minimum possible peak (for independently chosen starts) by picking its first m admissible k. No claim that those independent starts all belong to a single orbit. For actual orbit repetitions, the cap is a necessary simultaneous condition. It improves the single endpoint height bound when a word has an interior expansion bulge or a long run of odds.

Literal replay: starts 2..300 followed up to 180 shortcut steps or first visit to 1, grouped equal windows of lengths 1..10. For each equal-window group compare every member with its first. **140,851 exact seam comparisons** confirm the same quotient at all cuts; not merely separate valuations; maximum group size 46. This tests the arithmetic identities, not the infinite-orbit assumption.

## 3. Reconstruction and proof design

The affine shadow of a parity cylinder is a line of slope-transported points. Intersection with every height strip gives a literal integer interval of k; the mark is the shared signed quotient. This is the analogous conditional overlap to S5968's named representation interval and S5972's two-probe (x,P) register. A full finite-shift factor atlas, unlike a scalar frequency, supplies an exact debt bound when one pattern is genuinely missing. S5970 proves a nonconstant scalar phase law for finite-prefix survival; here disjunctiveness necessary for a recurrent near-line integer is a different statement. S5971's 3-adic inverse isometry reconstructs a programmable padding time; it doesn't establish the occurrence of a desired pattern along a fixed forward orbit. Weil's S25 high-conductor Haar mass and Lagrange/Heraclitus's sharp-duration pattern decoder are complementary ways to examine actual joint patterns.

The next useful target is now precise: a universal argument that any nonperiodic near-line trajectory must have an eventually missing word would contradict the theorem, OR one can force its coefficient deficit to cross by using its required full-language behavior. Neither implication has been established. Full binary language by itself permits long compensating ascents; do not mistake this dichotomy for the Collatz conjecture.

## Replay

```js
let tests=0,maxOcc=0;
for(let n=2;n<=300;n++){
 let x=BigInt(n),v=[x],p=[];
 for(let k=0;k<180&&x!==1n;k++){let b=x&1n;p.push(Number(b));x=b?(3n*x+1n)>>1n:x>>1n;v.push(x)}
 for(let L=1;L<=10&&L<=p.length;L++){
  let groups=new Map();
  for(let i=0;i+L<=p.length;i++){let w=p.slice(i,i+L).join(""),a=groups.get(w)||[];a.push(i);groups.set(w,a)}
  for(let [w,inds]of groups){maxOcc=Math.max(maxOcc,inds.length);
   for(let m=1;m<inds.length;m++){let i=inds[0],j=inds[m],delta=v[j]-v[i],q=delta/(1n<<BigInt(L));
    if(delta%(1n<<BigInt(L)))throw Error("initial");let o=0;
    for(let r=0;r<=L;r++){let D=(1n<<BigInt(L-r))*3n**BigInt(o);if(v[j+r]-v[i+r]!==q*D)throw Error("cut");tests++;if(r<L)o+=Number(w[r])}
   }
  }
 }
}
console.log({tests,maxOcc});
```

**Subsequent archive reconciliation (S5974).** The stronger already archived [rank-compression debt theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_tensor_rank_budget_20261209/README.md) proves reciprocal summability for every nonrepeating positive orbit, without any forbidden-word assumption. It follows unconditionally that its slope discrepancy tends to +∞; consequently the conditional near-line disjunctiveness result above is vacuous on actual infinite nonrepeating orbits. The useful independent content is the explicit language-specific reciprocal tariff and the exact centered return/cylinder capacity, potentially sharper when the factor language is known. Lagrange independently recovered the critical-entropy packing estimate in [this sequel](https://github.com/eliottcassidy2000/math/blob/e919f3da58fdbe76cd89f4acfea801c4e0b59686/research/lagrange-collatz-critical-entropy-orbit-packing.md). Neither result excludes all coefficient-surviving integer addresses.
