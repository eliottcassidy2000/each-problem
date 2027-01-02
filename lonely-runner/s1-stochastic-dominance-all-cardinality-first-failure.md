# S1 correction: first stochastic-dominance failure at every cardinality; exact all-missing carrier

Source: [opus 2026-06-21 S1](https://github.com/eliottcassidy2000/math/commit/59e77f3b4dd20865ba44cf0b07fac830827b9f28), in particular [Thread C's actual output](https://github.com/eliottcassidy2000/math/blob/59e77f3b4dd20865ba44cf0b07fac830827b9f28/05-knowledge/results/lrc14_threadC_stdom_boundary_macmini.out). The output shows a counterexample already at span k for k=8,9,10, while its final prose incorrectly says that the span-17 binding bank is inside the dominance regime. The broader even-Krawtchouk conjecture is distinct; this note does not refute all individual moment comparisons.

## Exact all-order boundary

For s>=2 sectors of width 1/s, anchor 0 and let N_E(x) denote the number of missing nonzero sectors, 0<=N<=s-1. Define Q(E)=Pr(N_E=s-1). This is the probability that every clock belongs to sector 0.

If E contains the initial run {0,1,...,r} with r>=1, imposing the all-missing event on this run is equivalent (up to measure-zero endpoints) to 0<=x<1/(sr). Indeed clock 1 bounds x<1/s; each successive clock adds x and cannot wrap from a point in [0,1/s) into that same sector, since 2/s<=1. Thus rx<1/s.

More generally if E contains that run and each consecutive gap after it is <=(s-1)r, no wrapping can occur on the all-missing event: a predecessor in sector 0 adds strictly less than (s-1)/s. By induction all phases are literal products, not reductions modulo 1. Consequently
    Q(E)=1/(s max E).
This gap condition is sharp for no-wrap certification: E={0,...,r,sr+1} has next gap (s-1)r+1, and a new all-missing component at [1/(sr+1),1/(sr)), of positive length.

For k>=3 and s>=3, consecutive C={0,...,k-1} has Q(C)=1/(s(k-1)). Replace its last clock by k, giving E={0,...,k-2,k}. The no-wrap criterion applies (including k=3). Then Q(E)=1/(sk), and
    F_C(s-2)-F_E(s-2) = Q(E)-Q(C) = -1/[s k(k-1)] < 0.
Here F is the CDF of the number of missing sectors. Hence for every s>=3,k>=3 the first possible competitor (span k) already destroys stochastic dominance of C by a fixed named tail. In seven sectors this gives -1/392,-1/504,-1/630 for k=8,9,10, reproducing the archived exact values. No numerical scan can repair the contradictory span-17 prose.

## Full one-far tail and exact periodic remainder

On E={0,...,r,H} with H>r, first restrict x to [0,1/(sr)). Write H=sr b+a, 0<=a<sr. Then
    Q(E)=[b/s+min(a/(sr),1/s)]/H
        =[br+min(a,r)]/(srH).
Proof: y=Hx runs from 0 to b+a/(sr); each full period contributes 1/s and the last partial period contributes min(a/(sr),1/s). This is a literal residue remainder for the named far phase and remains valid at all heights, with no approximation.

For s>=5 the entire single-replacement ray H>r+1 fails the same stochastic-order test versus C={0,...,r+1}. If H<=sr then Q=1/(sH)<1/(s(r+1)); for H>=sr, b>=1 and Q<=(b+1)/(sH)<=2/(s^2 r)<1/(s(r+1)). Thus this obstruction persists across arbitrarily wide offsets. It does not imply the consecutive set ceases to maximize q0 or the quartic/fifth Delsarte readouts. Indeed the latter are designed to weight both ends differently.

## Archive links

[Branch uniqueness versus measure](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L12717-L12725) distinguishes named actual phase from a total mass; [congruence overlap in Poisson moments](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L36419-L36427) explains why a single tail can defeat scalar concentration; [taut directed endpoint bridges](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70111-L70119) suggests charging the exact no-wrap endpoints. Atlas: residue-tree precision, joint switch legality, hidden mixed direction. Parmenides's first-order phase table is a related named-denominator approach; the expression above gives a fully exact special tail, not just its asymptotic bias.

## Exact integer replay

Independent full breakpoint enumeration for s=2..9, r=1..12, H=r+1..100 agrees with the closed formula.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
let checks=0;
for(let s=2;s<=9;s++)for(let r=1;r<=12;r++)for(let H=r+1;H<=100;H++){
 let L=1;for(let e=1;e<=r;e++)L=L*e/gcd(L,e);L=L*H/gcd(L,H);const D=s*L;
 let E=Array.from({length:r},(_,j)=>j+1).concat(H);
 let bp=new Set([0,D]);for(let e of E)for(let t=0;t<=s*e;t++)bp.add(t*L/e);
 let b=[...bp].sort((a,b)=>a-b),q=0;
 for(let j=1;j<b.length;j++)if(E.every(e=>Math.floor(e*(b[j]+b[j-1])/(2*L))%s===0))q+=b[j]-b[j-1];
 let B=Math.floor(H/(s*r)),a=H%(s*r);
 if(BigInt(q)*BigInt(s*r*H)!==BigInt(D)*BigInt(B*r+Math.min(a,r)))throw Error("mismatch");
 checks++;
}
console.log(checks);
```
