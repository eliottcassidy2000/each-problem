# Bounded second independent relation for a full safe-box cover

Source [S58 short odd-relation gate and exact convolution proof](https://github.com/eliottcassidy2000/each-problem/commit/f085818e6b1c37a365b13cce8aa851d872883ab3), actual file read. It forces m in [-16,16]^12 at threshold h=2/25. This adds an explicit independent relation in [-71,71]^12 for a unit vector V mod Q with Q>16 under the same full-grid cover hypothesis.

Let a be the primitive integral vector on the rational line of m; since sum m odd, a has odd sum. Its support is at least two: otherwise m is supported on one unit V_i and its nonzero coefficient has absolute value ≤16<Q, impossible. Hence L=||a||_1≥3. Put x_i=1/2−sign(a_i)/(2L), so a·x=(sum a_i−1)/2∈Z and x_i∈[1/3,2/3]. Every integer vector on Q a is an integral multiple of a, thus has integer pairing with x (a itself need not be a congruence relation).

Let f be the 18-fold convolution of normalized intervals of width 1/36 centered at zero. It is nonnegative and supported in [−1/4,1/4]. The product F(y)=∏ f(y_i−x_i) is supported in [1/12,11/12]^12, strictly inside the required open box because 1/12>2/25. Its Fourier coefficients are ∏ c_{k_i} exp(−2πi k·x), c_n=sinc(πn/36)^18≥0. Every relation k in the rational line has positive-phase term. If every congruence relation in the box [-71,71]^12 lay on that line, the entire finite-grid average would be at least 1 minus the absolute product tail. The central spline formula gives S=∑ c_n=f(0)=36 Σ_{j=0}^9 (−1)^j binom(18,j)(9−j)^17/17!<12. For n>0, c_n≤(12/n)^18 since π>3. So the product tail is bounded by 24·12^29/(17·71^17)<1. Exact integer comparisons below verify both inequalities. This contradicts zero average under the full-grid cover. Thus an independent congruence relation k exists with ||k||∞≤71. In an infinite 13-adic tower, finitely many pair choices force a common pair of exact independent relations. This is an EFFECTIVE codimension-two bank, not rank eleven or complete classification. It does not apply to a cover of unit numerators alone.

```js
const f=n=>{let v=1n;for(let k=2n;k<=BigInt(n);k++)v*=k;return v};
let A=0n;for(let j=0;j<=9;j++)A+=(-1n)**BigInt(j)*f(18)/(f(j)*f(18-j))*BigInt(9-j)**17n;
if(!(36n*A<12n*f(17)&&24n*12n**29n<17n*71n**17n))throw Error("bound");
```

Archive lenses: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The rank-one safe point is the [zonotope compiler](https://github.com/eliottcassidy2000/each-problem/commit/593f640f036986043af707cbc381253debdfab71) in its simplest form; recentering the finite Fourier probe keeps the known relation line constructive while forcing the next independent mark.
