# Virtual ternary reciprocal cap: sharp six-phase boundary coefficient

Extends Heraclitus's O((L/Q)^2) signed cap estimate (Slack 1798914242.657769) and [Lagrange's physical cutoff comparison](https://github.com/eliottcassidy2000/math/commit/081d312fabff6399f006ee2fd51de88e1eb8ea6a). This is about the **virtual** complete orbit of units modulo Q=3^k, not a transfer to physical Collatz endpoints.

Set U=Q/L, n=floor U, τ=U−n, 2≤L≤Q/2 (so U≥2). Let σ(u)=(-1)^(u+1)1_{3∤u}, and let A be its periodic partial sum (1,0,0,−1,0,0) on residues 1,…,6. Let B be the zero-mean periodic antiderivative of A, i.e. B=1/2 on residues 1,2,3 and −1/2 on residues 4,5,0. Define f(u)=min(1/U,1/u).
The signed mean (odd indicator minus half multiplied by min(L,Q/u)) on the units is
S(Q,L)=(3/4) Σ_{u=1}^Q σ(u) f(u).
Summation by parts, using A(Q)=0, gives
Σ σ f = A(n)(1−τ)/[U(n+1)] + Σ_{u=n+1}^{Q−1} A(u)/[u(u+1)].
Since A(u)=B(u)−B(u−1), sum the tail by parts:
Σ_{u=n+1}^{Q−1} A(u)/[u(u+1)]
 = B(Q−1)/[(Q−1)Q] − B(n)/[(n+1)(n+2)]
 + Σ_{u=n+1}^{Q−2} B(u)[1/(u(u+1))−1/((u+1)(u+2))].
The final sum is O(n^−3) uniformly because B has mean zero and bounded periodic partial sums; the bracket is positive decreasing with first term O(n^−3). As Q≡3 mod6, B(Q−1)=1/2. Consequently
```
S(Q,L)=(3/4){ U^−2 [A(n)(1−τ)−B(n)] + 1/(2Q²) } + O(U^−3).
```
The phase profile indexed by n mod6 is exactly
```
0: 1/2
1: 1/2−τ
2: −1/2
3: −1/2
4: τ−1/2
5: 1/2
```
Thus in the regime L→∞, L/Q→0, the normalized signed cap divided by (L/Q)^2 approaches this explicit piecewise-linear function times 3/4; it is not always smaller order. It can vanish at the two marked midphase points. For fixed L the boundary adjustment 3/(8Q²) is retained. This gives the precise coefficient of the cap's extra power, rather than inferring a universal sign or the uncapped log2/2 bias.

Archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). No physical endpoint mixing, uncut harmonic transport or individual convergence is asserted.
