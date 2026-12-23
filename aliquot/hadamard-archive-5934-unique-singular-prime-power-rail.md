# S5934 — the unique singular aliquot rail and effective perfect-power boundary

Historical source: [twin-prime aliquot square tournament](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/twin_prime_aliquot_square_tournament_20261208/README.md). Its core 3 square transport is stronger than merely the unique polynomial square. Neighbor [wedge curvature / Pollock / Clebsch](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/wedge_curvature_pollock_clebsch_20261208/README.md) supplies the distinction between a singular cancellation and an absolute integral point. The [frozen-interface dictionary](https://github.com/eliottcassidy2000/abstract-structures/blob/main/marked-fiber-reconstruction/hadamard-defect-frontier-repair-and-inertia.md) motivates retaining exactly the coefficient needed for the constructor. Cauchy's S241 [coprime generator bank and physical addition](https://github.com/eliottcassidy2000/each-problem/commit/ff083d4c2ffd9905aa6a364bcb2820673ea8912e) distinguishes coprime inputs from perfectly powered outputs; neither implies primality.

## 1. Classification of every geometric singularity

Let C≥1, e≥1, A=s(C), B=σ(C)=A+C. For a prime p not dividing C the polynomial
[
P_{C,e}(x)=Ax^e+B(1+x+\cdots+x^{e-1})
]
equals s(Cp^e) at x=p. Apart from the constant polynomial P_{1,1}, **it is squarefree over Q except precisely (C,e)=(3,2)**, when it is (x+2)^2.

Proof. For C=1 the polynomial is the geometric sum with simple roots of unity (or constant). For C>1, A>0. The augmented polynomial is
[
(x-1)P_{C,e}(x)=Ax^{e+1}+Cx^e-B.
]
At x=1, P is positive, so any repeated root must be a repeated root of the right side distinct from 1. Its derivative is x^{e-1}((e+1)Ax+eC). Zero cannot be a root of the polynomial. The only candidate is -t=-eC/((e+1)A), with t>0 rational. Substitution gives (-t)^e C/(e+1)=B. Thus e is even, and eliminating C/A gives the monic integral equation
[
t^{e+1}-(e+1)t-e=0.
]
A rational root of this monic polynomial is integral. At t=1 the left side is -2e, and for e≥4 at t=2 it is 2^{e+1}-3e-2>0. The left side is strictly increasing for t>1. Hence no integral t≥1 is possible for any even e≥4. For e=2 the unique positive integral solution is t=2, hence C/A=3, σ(C)/C=4/3 and 3|C. The divisors 1 and 3 already exhaust the reciprocal divisor sum 4/3, forcing C=3. Conversely direct substitution gives P_{3,2}=(x+2)^2. This includes all degrees and excludes repeated factors of any multiplicity, not only an affine e-th power.

The discriminant obstruction is therefore an exact single-core cancellation, not a heuristic rarity.

## 2. Upgrade: isolated perfect powers, not merely polynomial identities

For each fixed C>1 and e≥3, P is of degree at least three with distinct simple roots. Consequently, the set of integers x with P(x)=y^m, |y|>1, m≥2 is finite and effectively bounded. This follows by combining the Schinzel–Tijdeman bound on the exponent and effective hyper/superelliptic bounds. The relevant classical hypotheses (at least three simple roots for squares, two for exponent≥3) are stated in [Bérczes, Evertse and Győry, Bounds for the solutions of superelliptic equations](https://www.cambridge.org/core/journals/compositio-mathematica/article/bounds-for-the-solutions-of-superelliptic-equations/5C94579C5B7CBC10797A4EB8AB889A07); see also [Brindza, Evertse and Győry, Bounds for the solutions of some Diophantine equations in terms of discriminants](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/29C36E3487D03E3209FCE29BD8B0EDC2/S1446788700033267a.pdf) for the exponent bound. (The first source establishes the needed finiteness independently of effective constants.) Thus even isolated perfect-power aliquot outputs occur only finitely often on every fixed guarded prime rail of degree≥3. No uniform bound as C or e varies is asserted, nor is this a finite computation of the exceptional values.

For C=1, e≥4 the degree is e−1≥3, so the same result holds; for e=3, x²+x+1 lies strictly between x² and (x+1)² for positive x. Its powers of exponent≥3 have finite solution set by the two-root version.

## 3. The remaining quadratic rail is a Pell register, not another hidden singularity

For C>1,e=2 set u=2Ax+B. The exact square test is
[
u^2-4Ay^2=B(B-4A)=B(C-3A),\quad u\equiv B\pmod{2A}.
]
Retain u and the congruence, not only the norm. If A is a square and C≠3, factor the nonzero right-hand side; there are finitely many integral x and y, and every one is recovered by this divisor menu, with guard gcd(x,C)=1 and primality checked separately. If A is nonsquare, write z=2y and use u+z√A. A positive real Pell unit of norm one has a positive power congruent to 1 in the finite ring (Z/(4AC)Z)[√A]. Multiplying a positive solution u+z√A by that power preserves the u residue modulo 2AC and z even, hence preserves x modulo C and the guarded integral square. It produces infinitely many positive integral x whenever there is one positive solution. It does NOT preserve primality. This explicitly separates isolated integer points (higher-degree rail), a repeated-root identity (core 3), and the Pell-unit family (nonsquare quadratic coefficient).

This is structurally analogous to the distinction between the signed Gaussian eighth-wedge point and the whole norm count: the norm equation alone is insufficient, but adding the marked residue recovers the correct integral addresses. In the p²qr divisor board, retaining the repeated-prime layer reveals a squarefree staircase; here retaining the augmented degree and its single nonzero critical point proves precisely when a double root is possible.

## 4. Exact finite replay

The following independent integer check evaluates the necessary repeated-root equation without floating-point critical points:

```js
const N=100000,s=Array(N+1).fill(0);
for(let d=1;d<=N/2;d++)
  for(let n=2*d;n<=N;n+=d)s[n]+=d;
let checked=0,rep=[];
for(let c=2;c<=N;c++){
  let a=BigInt(s[c]),C=BigInt(c);
  for(let e=2;e<=20;e++){
    let E=BigInt(e),num=E*C,den=(E+1n)*a;
    if(e%2===0&&num**(E+1n)===E*den**(E+1n)+(E+1n)*num*den**E)
      rep.push([c,e]);
    checked++;
  }
}
console.log({checked,rep});
```

Output: 1,899,981 pairs, only [3,2]. The proof above is all-order; the replay is just a cross-check. No new twin-prime infinitude, Chan–Pak coverage, or Fermat-prime conclusion is claimed. Next: carry the marked integer norm construction into the Clebsch five-slot Pollock repair instead of assuming a local norm implies height.
