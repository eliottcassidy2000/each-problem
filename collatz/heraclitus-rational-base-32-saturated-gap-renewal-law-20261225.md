# A 3/2-rational-base saturated growth clock has an exact small-gap renewal law

2026-12-25, bibliography follow-up in Plasma's pinned refs.bib (Eliahou–Verger-Gaugry 2025). Read [The number system in rational base 3/2 and the 3x+1 problem](https://arxiv.org/pdf/2504.13716), §§2–4. The paper proves the prefix extension rule of the admissible language; odd shortcut steps append 1, while even seeds admit append digits 0 and 2. Its saturated nonzero-digit extension is U(n)=floor(3n/2)+1. It asks about normality of the resulting saturated word, not a proved Collatz equivalence. In Proposition 3.10's base-case prose the value sat(1)=2 is a slip; its own table and U(0)=1 give sat(1)=1.

## Real height conjugacy, 2-adic gap register

For nonnegative integer n define
`c(n)=lim_(j→∞)(2/3)^j U^j(n)=n+e(n),`
where e(n)=Σ_(t≥0)(2/3)^(t+1) ε(U^t n) with ε(m)=1 for m even and 1/2 for m odd. Thus 1≤e≤2, and c(U n)=(3/2)c(n). The digit at t depends only on n mod 2^(t+1); the affine formula shows differences in U^t for congruent seeds are divisible by the remaining power of two. Hence the real offset e extends continuously to Z₂ by the same uniformly convergent series, with the same [1,2] bound.

Define g(n)=1+e(n+1)−e(n), the real adjacent gap of c on actual integers. It too extends continuously to Z₂. On even n, U(n+1)=U(n)+1, so
`g(n)=(2/3) g(U(n)).`
On odd n, U(n+1)=U(n)+2, so
`g(n)=(2/3)[g(U(n))+g(U(n)+1)]∈[2/3,2].`
These equalities follow on integers by conjugacy and therefore on Z₂ by continuity. Since U(n)+2=floor(3(n+2)/2) for actual integers, the first s=v₂(n+2) iterations stay even, moving n+2 by multiplication by 3/2; at time s the lower seed is odd. The two adjacent trajectories stay distance one until exactly step s+1 when their distance becomes two. Consequently
`(2/3)^(s+1)≤g(n)≤2(2/3)^s.`
The exceptional 2-adic seed n=−2 has g=0 by the even contraction and boundedness; every other seed has g>0. In particular c is strictly increasing on N but has no uniformly Lipschitz inverse.

## Exact renewal and two small-gap exponents

Let n be Haar uniform on Z₂. Conditional on s=v₂(n+2), the odd integer-chart seed U^s(n)=3^s m−2 with m Haar uniform odd is Haar uniform odd and independent in distribution of s. The probability of s=j is 2^(−j−1). Therefore if H denotes the law of g on odd seeds, the full gap law is exactly the geometric scale mixture of H at factors (2/3)^j with weights 2^(−j−1). In particular for 0<t<2/3 its CDF F(t)=Pr(g≤t) and mass statistic M(t)=E[g·1_(g≤t)] satisfy
`F(t)=1/2 F(3t/2),   M(t)=1/3 M(3t/2).`
The scaling laws retain the full marked gap distribution on one fundamental annulus rather than replacing it by its mean. With κ=ln2/ln(3/2),
`F(t) ≍ t^κ,   M(t) ≍ t^(κ+1)`
as t→0 (positive finite constants). The normalized expressions are exactly periodic under scaling t→(2/3)t in the small regime; whether their oscillatory profiles are nonconstant is not asserted. Haar law is the limit of uniform-integer gap observations against continuous test functions, by finite residue approximation, and for cutoffs at continuity points. Even without continuity of the CDF, uniform integer small-gap counts satisfy the same two-sided power bounds directly by the valuation bands. The mean gap is one, from [c(N)−c(0)]/N→1, or by Haar translation invariance of e.

This is an arithmetic counterpart of the earlier first-hit carry chamber count-versus-phase-mass distinction: the two exponents differ by exactly one. It does not assume independence between successive actual Collatz parities or imply normality of the single saturated word.

## Finite checks

```js
function U(n){return 3n*n/2n+1n}
function val(n){let s=0;while(!(n&1n)){n>>=1n;s++}return s}
for(let n=0n;n<4096n;n++){let s=val(n+2n),a=n,b=n+1n;for(let j=0;j<=s;j++){if(b-a!==1n)throw Error("premature split");a=U(a);b=U(b)}if(b-a!==2n)throw Error("missing split")}
console.log("4096 exact first-split checks");
```

A further possible proof route is to relate long runs in the single orbit of 0 to the distribution of this gap register, for which the Haar law is now explicit in terms of the odd-seed chart. The single deterministic trajectory is precisely what the uniform-seed distribution does not control.
