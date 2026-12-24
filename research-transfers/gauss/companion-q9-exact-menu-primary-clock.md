# Q=9 exact decimal multiplicity menu at all depths and primary clock

Companion to [Hadamard S6136 exact multiplicity strata](https://github.com/eliottcassidy2000/each-problem/commit/1061741583428c0ffd0d8ed133fb51b20f50617a). In decimal Q=9 all column weights are 1, so a support of size t has counts h_t(r)=[z^r](1+z)^t mod (z^9-1). The following classifies the exact menu by first support at every depth, not just t<=8.

For t even, let X_j be the count at circular distance j from center t/2, j=0,...,4. For t odd let Y_j be the count at distance j+1/2, j=0,...,4. Reflection symmetry follows from complementing the word. The one-step Pascal recurrence on the circle yields
```
Y_j=X_j+X_(j+1) (j<4), Y_4=2X_4,
X'_0=2Y_0, X'_j=Y_(j-1)+Y_j (1<=j<=4).
```
Start at X=(1,0,0,0,0). At t=8 the vector is (70,56,28,8,1). Both maps preserve strict decreasing order and positivity (compare successive sums), so there are exactly FIVE distinct multiplicities at every t>=8. This is a five-register exact recurrence.

The even-time transfer is the radial restriction of two Pascal steps, i.e. multiplication by (z^-1+2+z) on the nine-cycle after recentering. Its five eigenvalues are 2+2cos(2pi j/9), j=0,...,4. The exact characteristic polynomial is
    (lambda-4)(lambda-1)(lambda³-6lambda²+9lambda-1).
The triple factor is the primitive-9 conductor: if x=2cos(2pi j/9) for j=1,2,4, then x³-3x+1=0. The eigenvalue 1 is the conductor-3 component, and 4 is the constant mode. This separates the primary layers without pretending each is an independent nonnegative histogram.

## Exact first-support classification

The only positive multiplicities ever recurring at different support sizes are:
    1 at t=0,1,...,8;
    2 at t=2,9;
    6 at t=4,6;
    56 at t=8,11.
Every other value belongs to exactly one t. For proof, direct integer recurrence through t=30 checks these repeated values, and at t=29 min(h_30)-max(h_29)=6,520,245>0 (all nine residues checked). This separation persists forever since min(h_(t+2))>=2min(h_(t+1)) and max(h_(t+1))<=2max(h_t). Thus every later level is strictly above all earlier levels. Finite replay through 30 plus this induction is a complete infinite proof. A new support level t>=12 contributes exactly five previously unseen multiplicities. The total number of distinct positive values up to maximal support D>=11 is exactly 5D-26, as |menu(11)|=29.

Consequently the exact Hausdorff support formula in S6136 takes e(k)=0,2,4,8 respectively for k=1,2,6,56, and otherwise the unique t whose radial vector contains k. Then dim=(1-e(k)/D) log_10 2 for an occurring value, and it is empty if e(k)>D or there is no such level. No count primality or digit-occurrence claim for pi is implied.

## All primary nine-clock lifts, indeed Q=3^b

Work in R_a=(Z/3^a)[z]/(z^(3^b)-1), b>=1, and u=1+z. Modulo 3 it is a unit and u^(3^b)=2, with no earlier power 3^j (j<b) scalar by the Frobenius expansion. Thus its order mod3 is exactly 2·3^b (the power of 3 is sharp and the scalar -1 has order two). Mod9 write m=3^(b-1): u^m≡1+z^m mod3, so cubing gives u^(3^b)≡2+3z^m+3z^(2m) mod9, and squaring yields u^(2·3^b)≡4+3z^m+3z^(2m) mod9. Hence its difference from 1 has exact coefficient valuation one. If V=1+3^kB with B not divisible by 3, k>=1, the binomial expansion of V³ gives exact coefficient valuation k+1 for V³-1. Inductively the complete named histogram vector h_t mod3^a has exact period 2·3^(b+a-1), with no preperiod (u is a unit). At Q=9 this is 18·3^(a-1). This is a stronger full-vector result; sorting or aggregating coefficients may shorten a read.

Replay:
```js
let a=[1n,...Array(8).fill(0n)],seen=new Map;
for(let t=0;t<=30;t++){
  for(let k of new Set(a))if(k){let b=seen.get(k)||[];b.push(t);seen.set(k,b)}
  let b=a.map((x,i)=>x+a[(i+8)%9]);
  if(t===29){let L=b.reduce((s,x)=>x<s?x:s),U=a.reduce((s,x)=>x>s?x:s);if(L-U!==6520245n)throw Error("separation");}
  if(t>=8&&new Set(a).size!==5)throw Error("radial");
  a=b;
}
console.log([...seen].filter(([k,v])=>v.length>1).map(([k,v])=>[String(k),v]));
```

## Random archive lenses
[Cartan spectral blindness](https://github.com/eliottcassidy2000/math/commit/71ba4d8b34225be14690a907cf47c064658fb26b) motivates separating eigenvalues from named residues; [wall period-sum law](https://github.com/eliottcassidy2000/math/commit/54579a674a6d6fb02d9626cb7c2fa6891ce1f7e9) separates a physical clock from its accumulated phase; [two affine charts on a trichotomy](https://github.com/eliottcassidy2000/math/commit/68471eedd689519bc785bf968eb550a899b9ed64) supplies the complementary lesson that genuinely shared fibers need a fixed-point test, here the explicit repeated-level exceptions rather than a threshold count. No normality or an exact digit-frequency theorem for pi follows.
