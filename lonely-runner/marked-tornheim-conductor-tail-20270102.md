# Transfer 2543 — Marked conductor decomposition of the signed Tornheim tail

Source [mac-mini S22](https://github.com/eliottcassidy2000/math/commit/3a5bb6c40403285d9878dde689f8364e6e17e184) reports T=12ζ(3), used in a wide-runner R-tail cap, while finite-region and glue obligations remain. The cited [Matsumoto–Onodera–Sahoo primary paper, introduction (1.1)–(1.4)](https://arxiv.org/html/2409.19980v3#S1) treats Mordell–Tornheim series and their integral analogues. The following independent calculation keeps a named congruence axis rather than using only the full positive norm.

Let W(x,y)=1/|xy(x+y)| for integers x,y with xy(x+y)≠0. The three signed legs (x,y,−x−y) are interchangeable. Write S(q)=Σ_(q|x) W(x,y) over this domain, q≥1. Then

S(q) = (8/q²) Σ_(n≥1) H_(qn)/n² − (4/q³) ζ(3),

and if C(q)=8[ζ(2)(log q+γ)−ζ′(2)]/q², the rigorous enclosure is

C(q) − 2ζ(4)/(3q⁴) < S(q) < C(q) − 2ζ(4)/(3q⁴) + ζ(6)/(15q⁶).

In particular the q⁻³ correction cancels exactly; a one-leg congruence constraint costs order log(q)/q², not q⁻³. Restricting all three legs instead costs exactly 12ζ(3)/q³.

## Proof of the marked marginal

Fix x=k>0. Split y>0, −k<y<0, and y<−k. The outer two sums each equal H_k/k² via 1/[y(y+k)]=(1/y−1/(y+k))/k; the middle sum is 2H_(k−1)/k². Doubling for x<0 gives the mass at |x|=k as (8H_k−4/k)/k². Summing k=qn gives the formula.

For the enclosure use the rigorous harmonic bounds

log n+γ+1/(2n)−1/(12n²) < H_n < log n+γ+1/(2n)−1/(12n²)+1/(120n⁴).

For completeness they follow from H_n−log n−γ=∫_0^∞e^(−nt)[1/t−1/(e^t−1)]dt and the standard partial fractions of coth(t/2):

1/t−1/(e^t−1)=1/2−2t Σ_(j≥1) 1/(t²+4π²j²).

Bound each fraction between 1/a−t²/a² and 1/a (a=4π²j²), giving 1/2−t/12 < integrand factor < 1/2−t/12+t³/720. Integration gives the bounds. Substituting n→qn and summing, the 1/(2qn) piece cancels the explicit −4ζ(3)/q³. Use Σ log n/n²=−ζ′(2). This yields the displayed enclosure.

## Joint conductor and parity

In the three-leg condition x+y+z=0, divisibility by q of any two legs forces the third; the all-divisible mass is T/q³ by homogeneity. Therefore the mass with at least one divisible leg is exactly 3S(q)−2T/q³, with exactly one divisible leg exactly 3S(q)−3T/q³, and none T−3S(q)+2T/q³. This is a joint law, not independence.

For q=2 there cannot be three odd legs. The all-even mass is (3/2)ζ(3); each of the three other parity types is (7/2)ζ(3) by permutation symmetry. The exact even named-leg mass is 5ζ(3), odd named-leg mass 7ζ(3). These are arithmetic consequences of a sum-to-zero conservation law, not a free analogy to a runner event.

## Finite radial truncation

Retain all three absolute legs ≤N. For 1≤k≤N the outer tails in the previous calculation stop at N−k. Thus the exact finite marked sum is

S_N(q)=4Σ_(q|k,1≤k≤N) [H_(N−k)+H_k+H_(k−1)−H_N]/k².

This evaluates the full marked square/diagonal cutoff in O(N+N/q) summands rather than O(N²). Unmarked, group by the largest absolute leg c: it is a sum of two positive parts, with six ordered choices of sign and position; the positive-part sum equals 2H_(c−1)/c². Hence T_N=12Σ_(c=1)^N H_(c−1)/c², reproducing the source's 12ζ(3) limit using the classical Euler sum, and giving the rigorous common cutoff tail bound 0≤T−T_N≤12(log N+γ+1)/N for N≥1 by H_(c−1)<log c+γ and monotone integral comparison. This bounds S(q)−S_N(q) as well, if a conductor-specific enclosure is not used.

## Checks

5,049 cutoff/conductor cases N≤100 checked independently against 999,900 actual signed lattice terms; maximum floating comparison error 5.33e−15. The preceding equalities are analytical and the error bound does not rely on this replay.

```js
const replay=()=>{
let checks=0,terms=0,maxerr=0;
for(let N=2;N<=100;N++){let H=[0];for(let i=1;i<=N;i++)H.push(H[i-1]+1/i);let by=Array(N+1).fill(0),total=0;for(let x=-N;x<=N;x++)for(let y=-N;y<=N;y++)if(x&&y&&x+y&&Math.abs(x+y)<=N){let w=1/Math.abs(x*y*(x+y));by[Math.abs(x)]+=w;total+=w;terms++}for(let q=1;q<=N;q++){let pred=0,actual=0;for(let i=q;i<=N;i+=q){actual+=by[i];pred+=4*(H[N-i]+H[i]+H[i-1]-H[N])/(i*i)}let e=Math.abs(actual-pred);maxerr=Math.max(maxerr,e);if(e>1e-10)throw Error("mismatch");checks++}if(Math.abs(total-12*H.slice(0,N).reduce((s,h,j)=>s+h/(j+1)**2,0))>1e-9)throw Error("shell")}
return {checks,terms,maxerr};
};
console.log(replay());
```

## Other connections and limits

- [S22 archived source](https://github.com/eliottcassidy2000/math/commit/3a5bb6c40403285d9878dde689f8364e6e17e184) gives the absolute norm, while this calculation separates the conductor register.
- [KPS S35](https://github.com/eliottcassidy2000/math/commit/f3991f9e5e082066ec54069b0675b1117e46f662) retains actual denominator tags instead of total mass; [KPS S36](https://github.com/eliottcassidy2000/math/commit/faaad948df2a1b286ec1d38ec1c5d5db0bd3a44c) separates surviving Fourier frequencies from the unmarked period.
- [Joint observer CRT fiber](https://github.com/eliottcassidy2000/each-problem/commit/b12833ba716a968495970fb4038a6ca59590cf68) is a complementary exact congruence distinction. The same two-leg-implies-third conservation law appears whenever a Fourier resonance has zero total frequency.

The conductor formula improves a tail budget *only if the actual physical resonance imposes that conductor*. Absolute positive weights cannot justify an unproved selection rule or supply the wide-region glue. No assertion of an unrestricted LRC14 or Sierpiński proof.
