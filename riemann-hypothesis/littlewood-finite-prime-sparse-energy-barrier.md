# Finite prime-factor recursion does not remove the square-root sampling barrier

Continuation of [the sharp sparse RH edit criterion](https://github.com/eliottcassidy2000/each-problem/commit/745a3a3512fbca609961833a39c4ba13af0a2bdf). The first lower bound was for arbitrary bounded-step tapes. Here we preserve exact squarefree support and every signed Euler-factor recursion at any prescribed finite bank of named primes. Even with this arithmetic information the observation exponent 1/2 is sharp. This does not alter μ or make any assertion of a fake sequence satisfying all prime constraints.

Fix a finite set P of primes, Q=∏_(p∈P)p. Consider integer tapes f with |f(n)|=μ(n)^2 for all n, f(1)=1, and f(pn)=−f(n) whenever p∈P,p∤n. If p²|n, the squarefree support already forces zero. These are exact familiar constraints, not an independence model.

Every squarefree n uniquely writes n=d a with d|Q, (a,Q)=1 and a squarefree. Thus an arbitrary sign sequence g on the positive squarefree Q-coprime core determines exactly such a tape by f(n)=μ(d)g(a), and f(n)=0 on nonsquarefree n.

## One globally bounded admissible tape

Choose g_0(a) alternating +1,−1,+1,−1 in increasing order of its core addresses. This has cumulative absolute value ≤1 (and starts at 1). The corresponding
```
S_0(x)=Σ_(n≤x) f_0(n)
      =Σ_(d|Q) μ(d) Σ_(a≤x/d, a squarefree, gcd(a,Q)=1) g_0(a)
```
has |S_0(x)|≤2^|P| for all x. Thus it passes every RH-sized energy test, including all ordinary squarefree support and prime duplications in P.

## A second, query-indistinguishable tape

Take any deterministic adaptive scheme issuing q interval-sum (or absolute interval-sum) queries at integer endpoints ≤2N. Run it on f_0 and retain the queried endpoints in [N,2N], plus N and 2N. There are at most 2q+1 gaps. For each gap separately, list the free core addresses a in (N,2N] between its consecutive endpoints. If there are k, replace their alternating signs by all their + signs first followed by all their − signs, preserving the exact numbers of each. Outside these core addresses keep g_1=g_0. The resulting f_1 still has exact squarefree support, f_1(1)=1 and the same Euler recursion for every p∈P.

For a modified core a>N, every copy da with d|Q,d>1 lies above 2N. Thus on the entire observed range [0,2N] the only changes are the reordered free core signs; at every queried endpoint the cumulative change vanishes. In particular f_0 and f_1 give literally the same answers to every adaptive query (including signed interval sums, a stronger read than edit distances).

On the k free core dates in a gap, the sorted signs have a triangular height profile with at most one unit imbalance at the end. Subtracting the alternating baseline leaves a difference height of magnitude min(j,k−j)−O(1) or larger after the jth free address. Hence the sum of squared differences over its free dates is ≥c k³−C k with absolute constants. The squarefree Q-coprime addresses have positive density
```
δ_P= (1/ζ(2))∏_(p∈P) p/(p+1),
```
by the squarefree product and the local p-coprime probability, or by inclusion-exclusion on squares. Therefore their number K in (N,2N] is δ_P N+o(N). If k_i counts the free addresses in each of the at most 2q+1 gaps, convexity gives
```
Σ_(n≤2N)|S_1(n)−S_0(n)|² ≥ c K³/(2q+1)²−C K.
```
Since S_0 is uniformly bounded, S_1's energy itself is ≥ half this quantity minus O_P(N). Consequently any q≤N^(1/2−η) with fixed η>0 leaves two indistinguishable admissible tapes, one globally bounded and the other with energy Ω_P(N^(2+2η)) at this window. The constant depends on the fixed bank P. These are finite-window indistinguishability witnesses; no claim is made of a single escaping tape against all adaptive budgets at once.

This strengthens the sparse energy lower bound to a literal arithmetic side condition. An actual proof must use a growing/unbounded prime recursion, relations between distinct unmeasured prime-free core signs, or other arithmetic information. It is not licensed to view the true Möbius tape as arbitrary. Full multiplicativity together with f(p)=−1 at every prime and exact squarefree support determines μ itself, which is far beyond this relaxation. No contradiction to RH or proof of RH follows.

Archive anchors: [Möbius tournament edit-fractal](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/riemann_tournament_edit_fractal_20261130/README.md), [actual squarefree Möbius circuit and dyadic recursion](https://github.com/eliottcassidy2000/math/commit/56ff9c08132d44645792a1cb6d4333eaf0564675), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The peer's [finite-primary credit obstruction](https://github.com/eliottcassidy2000/each-problem/commit/b63e4fdbf3b1de3fc23ba2fbc122d2956b74798b) in Collatz likewise identifies a finite arithmetic observer that fails on a larger physical family. Here the obstruction is an exact free-core sign construction, not a Collatz analogy alone.
