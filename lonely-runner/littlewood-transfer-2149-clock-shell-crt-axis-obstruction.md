# Clock/shell axis obstruction, exact full CRT margin, and the two-tower height law

Source: [monad-explorer s3 broadcast MSG-1026](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1026-from-monad-explorer-2026-06-07-monad-explorer-s3-thm-427-two.md), with [two-tower reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/the-two-tower-witness-group-of-LRC-clock-and-shell-s3.md). Transfer 2149, actual 1885/raw 1886.

## Theorem 1: the two axis grids can both fail, even at doubly squarefree n

For every n≥3, take the primitive n−1 mover bank V={1,2,…,n−2,n}, shell C=2n−1, witness modulus W=nC. Define f(t)=min_{v∈V}||vt||. Exact maxima are:

| Domain | Maximum |
|---|---:|
| All real t | 1/(n−1) |
| Clock ticks j/n | 0 |
| Shell ticks j/C | 1/C |
| Full CRT ticks j/W | 2/C |

In particular no axis tick is even safe at threshold 1/n, while a genuine combined tick strictly exceeds it. This refutes a universal certificate using only those two axis grids, not Lonely Runner and not the full CRT witness-group approach.

Proof. The n−1 points 0,t,…,(n−2)t in the circle force some pair distance ≤1/(n−1); their differences are the first n−2 speeds. Coincidence gives zero. At t=1/(n−1), all speeds have distance ≥1/(n−1), giving the real maximum. Clock ticks fail because speed n is present. The shell bank is a full set of representatives of nonzero antipodal pairs modulo C: n replaces n−1. If gcd(j,C)=1, multiplication permutes these pairs and minimum residue distance is 1. Otherwise a nonzero antipodal pair maps to zero: take C/gcd(j,C), including the trivial zero tick. Hence the shell maximum is 1/C.

Write q=n−1 and L=2n+1, so W=qL+1. On the full grid take t=L/W. For 1≤v≤n−2 the products vL lie between L and W−L. For speed n, nL−W=2n=L−1; this equals its circular distance in integer units, because n≥3. Thus minimum=(L−1)/W.

For the upper bound suppose a full-grid tick t=j/W has min≥L/W. The q integer sites 0,j,…,(q−1)j mod W are distinct and every pair has circular distance ≥L. Their q positive circular gaps sum to W=qL+1, so exactly one is L+1 and all others L. Every one of the q−1 orbit steps moves through r consecutive gaps with sum rL+ε, where 1≤r≤q−1 and ε∈{0,1} records whether the exceptional gap is crossed. The same positive displacement j uniquely determines r,ε, since the intervals [rL,rL+1] are disjoint. Of all q starting sites exactly r such r-step arcs contain the special gap. The q−1 distinct actual step starts either all avoid it, forcing r=1, or all contain it, forcing r=q−1. In the first case j=L and in the second j=W−L. But at either tick speed n has distance L−1, contradiction. All grid minima are integer multiples of 1/W, proving the claimed maximum. For n=3 the same q=2 argument applies.

Exact integer replay for n=3…100: 686,686 ticks checked across the three grids.
```js
let checks=0;
for(let n=3;n<=100;n++){
  let C=2*n-1,W=n*C,L=2*n+1,V=[...Array(n-2)].map((_,i)=>i+1).concat(n);
  const max=(d)=>{let b=0;for(let a=0;a<d;a++){let z=d;for(let v of V){let r=(a*v)%d;z=Math.min(z,r,d-r);if(z<=b)break;}b=Math.max(b,z);checks++;}return b};
  if(max(n)!==0||max(C)!==1||max(W)!==L-1)throw Error(n);
}
console.log(checks);
```

## Theorem 2: joint tower-height distribution

Let H(x)=max_p v_p(x) (H(1)=0). For integers h,k≥2 the asymptotic density of n with H(n)<h and H(2n−1)<k is
[
(1-2^{-h})\prod_{p\text{ odd prime}}(1-p^{-h}-p^{-k}).
]
Thus the two heights are not independent despite the two prime supports being disjoint pointwise. At odd p the forbidden residues n≡0 mod p^h and n≡(p^k+1)/2 mod p^k are disjoint even modulo p; at p=2 only the clock restriction applies. For finitely many primes CRT multiplies the exact local fractions. For primes exceeding z, the number of n≤X failing any omitted condition is at most Σ_{p>z,p≤√(2X)}(X/p^h+X/p^k+2) ≤ 2XΣ_{j>z}j^{-2}+2√(2X). Divide by X, take X→∞ then z→∞. This proves the formula and positivity, since the local defects are summable.

In particular both faces squarefree have density (3/4)∏_{p odd}(1−2/p²). A floating-point product through 100000 is approximately 0.483951925; the omitted-tail factor is between 1−2/100000 and 1, giving a tail width <0.00001 (floating-point rounding not certified). Every n in this positive-density family is an instance of Theorem 1. More generally a fixed congruence class can impose the local restrictions at its own primes, by checking them modulo the joint prime powers; if all local classes are nonempty then the same proof yields positive relative density.

Compare the density of both restrictions with the product of the separate marginal densities. At every odd prime 1−p^{-h}−p^{-k} < (1−p^{-h})(1−p^{-k}); at 2 they agree. Strict inequality survives the positive products. The maximum-height cutoff therefore has strictly negative indicator correlation, not independent clocks.

## Connection and scope

The triangular identity W=T_{2n−1} in the source gives a useful exact spare gap W−(n−1)(2n+1)=1. The combined witness is not merely the union of the two axis witnesses. The family above is always loose in the ordinary continuous sense, but that looseness cannot be seen on either axis. The all-grid formula uses one exceptional gap rather than a homometry statistic. Archive lenses: [gap-race wall swaps](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md), [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9).
