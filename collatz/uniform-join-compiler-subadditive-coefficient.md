# A limiting coefficient for the uniform Collatz join compiler

Use the [min-plus residue compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798202234902849) on the [actual opposite-sign inverse rail](https://github.com/eliottcassidy2000/each-problem/commit/2091357f5b5579fb52edbba90bbfbc5b22968523). Define C_k as the least even budget that works for *every* starting W≡1 mod3: use E: W→2W and exactly k legal O: W→(2W+1)/3, then finish W≡1 mod3. Starting states can be tested just modulo 3^(k+1). The actual join compiler starts at W=4 (two evens from 1), and if the terminal W happens to be 1 mod9, multiplies by 4 to force W−1 to have valuation exactly one.

**Limit.** C_(k+l)≤C_k+C_l, because the k-stock finishes in the very class required to apply the l-stock. The second piece may depend on the actual output, and the composite is itself a legal (k+l)-stock for each input residue. Thus C_k/k converges to γ=inf_k C_k/k. This uniform coefficient is separate from a minimum for the one fixed stock W=4.

**Bounds.** Let ρ be the unique positive root of (1+ρ)log₂(1+ρ)−ρ log₂ρ=log₂3; numerically ρ=0.64179412077…. Every word with k O steps recognizes at most one input residue mod 3^(k+1) with final value 1 mod3: clear denominators of the affine formula, whose numerator slope is a power of 2 and therefore a 3-unit. Allowing even syntactically invalid words with e≤C, there are at most binom(k+C+1,k+1) words. Covering all 3^k inputs requires that many words. Stirling therefore gives
```
C_k ≥ ρ k + log₂ k / (2 log₂(1+1/ρ)) − O(1).
```
For rigor, test C=floor(ρ k+log₂ k/(2 log₂(1+1/ρ))−D) in the binomial upper count; its logarithm is k log₂3 minus D log₂(1+1/ρ)+O(1), uniformly as k grows. Take D large and use monotonicity of the binomial in C.

The exact min-plus recurrence gives C_14=19 (attained at one input residue) and **C_15=19** (attained at 1182 of 3^15 inputs). Hence ρ≤γ≤19/15=1.2666…. In particular repeat the 15-odd stock to get an actual prescribed-depth join tail with at most (19/15)ν+O(1) evens, with the previous congruence and height conditions for a literal first hit. This is neither the value of γ nor an estimate for arbitrary Collatz forward descent.

## Reproducible all-residue computation

D_0=(∞,0,1). Given D_(k−1)(u), the unique predecessor for one O is v=(3u−1)/2 mod 3^(k+1). Shift backward along the divide-by-2 unit cycle to add any initial run of E moves, paying one per step. The divisor 2 generates the unit group mod 3^j since it is primitive mod 9 and binomial lifting preserves order. Two complete passes suffice: a minimum path never needs a full positive-cost lap. Use the residue map D_0 to include the final E run.
```js
let D=new Int16Array([32700,0,1]),m=3;
for(let k=1;k<=15;k++){
  const M=3*m,F=new Int16Array(M); F.fill(32700);
  for(let u=1;u<m;u++){
    const v=3*u-1; F[((v&1)?v+M:v)/2]=D[u];
  }
  let x=1,b=32700,L=2*m;
  for(let j=0;j<2*L;j++){
    b=Math.min(b+1,F[x]);
    if(j>=L) F[x]=b;
    x=((x&1)?x+M:x)/2;
  }
  let top=-1,count=0;
  for(let x=1;x<M;x+=3){
    if(F[x]===32700) throw Error("uncovered residue");
    if(F[x]>top){top=F[x];count=0;}
    if(F[x]===top)count++;
  }
  if(k===14 && (top!==19||count!==1))throw Error("14");
  if(k===15 && (top!==19||count!==1182))throw Error("15");
  D=F;m=M;
}
```
The sentinel represents infinity: it cannot lead to a spurious small cost, and all units have a finite route (e.g. from the explicit older uniform constructions). Nonunits cannot reach 1 mod 3 by E moves and cannot take the next O.

Archive connections: [open interior versus closed boundary](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69918-L69934) says why every starting residue must be covered, not almost all; [cycle-space dual chart](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L35843-L35852) suggests folding the true divide-by-2 cycle rather than treating units as independent; [density margin handoff](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50122-L50137) separates a uniform composable certificate from just a positive average. The [one-fixed-stock lower bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798202206280769) constrains optimization over actual tail paths, while the counting argument here uses the full uniform bank.
