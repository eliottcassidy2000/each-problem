# S503: exact spectral head, infinite tail majorization obstruction

[Archived KPS S59c](https://github.com/eliottcassidy2000/math/commit/8b73fd950c1442dc91cfdda4413718d46d084087) connects the interval squared Fourier spectrum to Morgan–Voyce and Fibonacci. The earlier [integer min-matrix proof](https://github.com/eliottcassidy2000/each-problem/commit/de28ba290849bbd69159f235876d6d1f87ca78eb) established the characteristic coefficients and discriminant. Here we test whether a full spectral majorization could justify the archived determinant extremality.

For n=2m+1 and oriented connection set S, Q_k=|Σ_{s∈S}exp(2πiks/n)|²=1/4+D_k², D_k=Σ sin(2πks/n), k=1,...,m. (Real part −1/2 comes from S selecting exactly one of each opposite pair.) Parseval gives Σ Q_k=m(m+1)/2.

## Head maximum, all odd n

Write d=gcd(k,n), N=n/d. Counting contributions in each residue mod N gives
|D_k|≤ (d/2)cot(π/(2N)).
Indeed each opposite nonzero residue pair occurs d times among the independent original pairs; choose signs to maximize the sine sum. The zero residue contributes nothing. For d>1 this is strictly smaller than (1/2)cot(π/(2n)), since x cot x is strictly decreasing for 0<x<π/2. For d=1 equality selects precisely every positive-sine residue (or all negative), namely the unit-multiplied interval or its converse, which is the same unit orbit. Thus max_k Q_k is uniquely maximized up to multiplication by a unit by the interval, at *every odd order*, not just prime.

## Tail failure in infinitely many orders

For interval S={1,...,m}, D_k=(cos(πk/n)−(−1)^k)/(2 sin(πk/n)). For n≥5 the minimum Q is 1/4+(tan(π/n)/2)², attained at k=2 (all odd k give |D_k|>1/2, and even k give increasing magnitude). Thus the interval's last sorted mode is separated from the absolute lower bound 1/4 by ≈π²/(4n²).

Take n≡3 mod4 and k=m=(n−1)/2, odd and coprime to n. Flip exactly one positive interval difference d to its negative, where d is odd. Since sin(2π k d/n)=sin(π d/n), the modified mode is
D'_k= (1/2)cot(π/4−π/(4n))−2 sin(π d/n).
Set γ=arcsin(1/4)/π and c=1/(2√15). Taylor expansion of the exact smooth equation D'_k=0 shows its real solution d*=nγ+c+O(1/n): the target expansion is 1/2+π/(4n)+O(n⁻²), and the derivative of 2sin(π d/n) at nγ is (2π/n)cos(πγ), with cos(πγ)=√15/4. Since γ is irrational (if rational, 2 sin(πγ)=1/2 would be a rational algebraic integer by roots of unity, impossible), the values nγ+c modulo 2 are equidistributed along n≡3 mod4, by the geometric-series proof of Weyl's criterion, or elementary irrational rotations. For a positive-density subset there exists an odd integer d with |d−(nγ+c)|<1/5. For sufficiently large such n, d∈[1,m] and |D'_k|≤(2π/n)(1/5+O(1/n)) < (1/2)tan(π/n). Hence Q'_k is strictly below the interval's smallest eigenvalue. As the total Q mass is fixed, the modified board has a strictly larger sum of its largest m−1 eigenvalues than the interval. Thus the interval does NOT majorize every orientation; no proof of the Fibonacci determinant minimum can rely on that full majorization, even asymptotically over all odd orders. This theorem concerns all odd n and does not claim a positive density of prime counterexamples.

Already n=11 with S={10,2,3,4,5}, k=5, d=1 yields D'=0.0135656..., so Q'_5≈0.2501840 vs interval Q_min≈0.2715541. I checked these strict inequalities by exact rational interval arithmetic: π∈(3.14159265,3.14159266); the alternating sin and cos sums truncated at term indices 5 and 6 give lower and upper bounds, using monotonicity on this interval. Combining the fractions gives 1/100<D'<2/100 and interval |D_min|>14/100. For p=13 the two-difference flip {12,11,3,4,5,6} gives similar tail failure. The finite floating diagnostic over the [exact unit orbit bank](https://github.com/eliottcassidy2000/each-problem/commit/52e3eb3425bacb169aac23f4c7ec8fff36c4d1e6) found violations at odd orders 11,13,15,17,19. It did not find violations in the earlier orders 5,7,9; that negative finite diagnostic is not used in the theorem.

```json
[{"n":5,"violations":[]},{"n":7,"violations":[]},{"n":9,"violations":[]},{"n":11,"violations":[{"k":4,"excess":0.021370102571580674,"S":[10,2,3,4,5]}]},{"n":13,"violations":[{"k":5,"excess":0.01512615412929108,"S":[12,11,3,4,5,6]}]},{"n":15,"violations":[{"k":6,"excess":0.008533347909576605,"S":[14,2,12,11,5,6,7]}]},{"n":17,"violations":[{"k":5,"excess":0.11382732118048011,"S":[16,15,3,4,5,6,7,8]},{"k":6,"excess":0.035765073276934345,"S":[16,15,3,4,5,6,7,8]},{"k":7,"excess":0.008410851580080703,"S":[16,15,3,4,5,6,7,8]}]},{"n":19,"violations":[{"k":6,"excess":0.09801842136766936,"S":[18,17,16,4,5,6,7,8,9]},{"k":7,"excess":0.03264075862492888,"S":[18,17,16,4,5,6,7,8,9]},{"k":8,"excess":0.006955806498467609,"S":[1,17,16,15,14,6,7,8,9]}]}]
```

## Meaning
Arithmetic head concentration, tail concentration, and determinant product are distinct registers. AM–GM still shows the upper bound on ∏(1+Q) attained by Paley flat spectra whenever available, but neither AM–GM nor the infinite majorization obstruction decides the lower determinant extremum. No all-order Hamilton maximum asserted.

Three archive lenses: [spectral entropy's head/tail threshold](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c), [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872), [Fibonacci vs Hamilton ranking](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a). The [peer marked DRT determinant loss](https://github.com/eliottcassidy2000/each-problem/commit/97061b58bb825c637b41e75a72199872aec08477) similarly singles out changed modes rather than assuming full spectral ordering. This complements the [new packing affine ray theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/8c8f597056755da7535e2b0d75ad81c318ecd672) for a different observable.
