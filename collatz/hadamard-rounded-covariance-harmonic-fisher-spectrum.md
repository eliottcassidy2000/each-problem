# Rounded Collatz covariance: exact participation ratio and harmonic spectral tail

24 December 2026. This extends the [exact Haar covariance](https://github.com/eliottcassidy2000/each-problem/commit/498661152d861c0633f5592d913b2120b8e0c0bb) and [formal Fourier drift](https://github.com/eliottcassidy2000/each-problem/commit/4f3b43f1902cf1ff8ef5e1478b9b27620365da3a), using the same marked-information viewpoint as the [sharp grid Fisher block](https://github.com/eliottcassidy2000/each-problem/commit/a62129bf31985e9ee85dae82d1a91ae1cb0886c2).

## Theorem: exact second spectral moment
Write N=3^h, W=(1/4)[[2,-1,0],[-1,2,-1],[0,-1,2]], and K_h=I_3⊗K_(h-1)+W⊗J_(3^(h-1)), K_0=0. These are the covariance matrices of the named rounded words under independent Haar Q,B, as in the linked theorem. Then
- tr K_h = hN/2.
- 1^T K_h 1=(N²−N)/12.
- tr K_h² = (5/24)(N²−N)−hN/12.
- The participation ratio (tr K_h)²/tr K_h² is exactly 6h²N/[5(N−1)−2h], asymptotic to 6h²/5. The covariance nevertheless has full rank N.

Indeed tr W=3/2, tr W²=1, and sum W=1/2. Squaring the Kronecker recurrence and taking the trace gives F_h=3F_(h−1)+3S_(h−1)+9^(h−1), where S_h=(9^h−3^h)/12. Summation yields the asserted expression. W is positive definite with smallest and largest eigenvalues a=(2−√2)/4, b=(2+√2)/4, so the hth summand alone bounds K_h≥a I.

## Harmonic eigenvalue law
Let λ_j be decreasing eigenvalues of K_h/N. Expansion by named prefix depth gives
K_h/N = Σ_(l=1)^h I_(3^(l−1))⊗ W⊗J_(3^(h−l))/3^h.
The lth term has rank 3^l, nonzero eigenvalues in [a/3^l,b/3^l], and range U_l (functions constant on every length-l prefix cylinder). The U_l are nested. Hence for 3^(l−1)<j≤3^l (and with l=1 for j=1), the Courant–Fischer principle gives
a/3^l ≤λ_j≤ (3b/2)3^(−l)
by retaining the lth term below and removing all terms before l above. In particular a/(3j)≤λ_j≤3b/(2j) for all j (including j=1 by the norm bound).
This is a scale-by-scale information hierarchy, not a finite-rank limit. The normalized operators embed in L² of the uniform ternary boundary as step kernels; their tail norm is O(3^−h) and their common trace diverges as h/2, while their squared Hilbert–Schmidt norm converges to 5/24.

Normalize eigenvalues by tr K_h, so p_j=2λ_j/h. For any fixed Rényi order q>1, entropy is q/(q−1) log h+O_q(1); for 0<q<1 it is h log3−q/(1−q) log h+O_q(1). Proof: sum the harmonic bounds to power q. This is an order-one threshold, contrasting with the [half-order interval-tournament spectral entropy](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c): the geometric shell growth now competes with one power of the prefix scale, rather than two.

## Replay (exact, 66429 ordered entries)
```js
let checks=0;
for(let h=1;h<=5;h++){
 let n=3**h, f=0n,s=0n;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
 let x=i,y=j,k=0;
 while(k<h&&x%3===y%3){k++;x=Math.floor(x/3);y=Math.floor(y/3)}
 let v=k===h?2*h:2*k+(Math.abs(x%3-y%3)===2?0:-1);
 f+=BigInt(v*v);s+=BigInt(v);checks++;
 }
 let N=BigInt(n);
 if(3n*f!==10n*(N*N-N)-4n*BigInt(h)*N)throw Error("F");
 if(3n*s!==N*N-N)throw Error("S");
}
console.log(checks);
```

Three cross-field roots: [finite spectral projections](https://github.com/eliottcassidy2000/math/blob/2c2e4917d0f26d05404960fe766560bafb23385f/05-knowledge/results/spectral_projections_s191.out), [named simplex statistics](https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5), and [varying restriction kernels](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261). The marked prefix ranges provide the nested projection here. Covariance is Fisher information for a local exponential tilt by the named debts, not the full Fisher metric of an arbitrary physical trajectory. The Haar covariance does not bound the worst accessible fixed Q,B or prove ordinary Collatz, its negation, or universality.
