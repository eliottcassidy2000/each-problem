# Safe interval measure and the exact unit-shell character defect

Source [kind-pasteur June 13 S1, THM-497](https://github.com/eliottcassidy2000/math/commit/f6a1bc16fbb6bc49222beb25337e4f60ec59b873): dilated danger bands, band-zero divisibility and the failure of a uniform independent-dilation estimate. A different exact register is available once the physical safe intervals have been constructed. It keeps the common endpoint conductor rather than inserting an iid deficit.

Let V be any finite bank of positive integer speeds, h=1/k with integer k≥3 (in particular k=14). Let U={t∈(0,1): ||v t||>h for every v∈V}. It is a finite union of disjoint open intervals (a_i,b_i), whose endpoints lie strictly between 0 and 1 and have a common denominator D=k lcm(V). Empty U is allowed. Write μ=Σ(b_i−a_i), J=#components.

## Exact periodic remainder for all grid points

For integer r define

  G(r)=Σ_i (ceil(r b_i)−floor(r a_i)−1), E(r)=G(r)−rμ.

For positive r, G(r) counts strictly safe grid points t=j/r; for negative r the expression defines its signed extension, not a grid count. Since D a_i,D b_i are integers, E(r+D)=E(r) exactly. Also |E(r)|≤J, and for r coprime to D neither r a_i nor r b_i is integral, so E(−r)=−E(r). The latter follows term by term using floor(−x)=−ceil(x); at such r, ceil(x)=floor(x)+1. At r=±1 the interval endpoints are strictly between zero and one, hence G(1)=G(−1)=0 and E(1)=−μ, E(−1)=μ.

For a physical denominator q, let W(q)=#{1≤a<q:gcd(a,q)=1, a/q∈U}. Inclusion-exclusion on common divisors gives the exact formula

  W(q)=φ(q)μ+Σ_(d|q) μ_Mob(d) E(q/d),

with μ_Mob the Möbius function. Here q/d is an actual grid denominator. Thus |W(q)−φ(q)μ|≤2^ω(q) J, without any uniform independent-dilation premise. This estimate is meaningful only if the physical μ and J are controlled: it cannot by itself prove universal strict LRC, because μ can be zero.

## Named conductor phases and Dirichlet register

When gcd(q,D)=1, expand E on the finite group (Z/D)^* in multiplicative characters:

  E(r)=Σ_χ e_χ χ(r).

The oddness under r→−r makes e_χ=0 for every even character χ (including the principal). Therefore exactly

  W(q)=φ(q)μ+Σ_(χ odd) e_χ χ(q) ∏_(p|q)(1−χ(p)^(-1)).

The Möbius summation factors only once per distinct prime; the q evaluation retains full prime-power exponents. The Fourier coefficients are determined by the marked interval endpoints, not by the measure alone. This is a finite Dirichlet-register identity, not a Dirichlet GRH estimate.

Two concrete consequences:

* If q is coprime to D and has a prime factor ≡1 mod D, then W(q)=φ(q)μ EXACTLY, no error term, regardless of its other prime factors or exponents. All odd-character correction terms contain a zero factor.
* If every prime factor p of q is congruent to ±1 mod D, let ε(p) be that sign, extended multiplicatively. Then

  W(q)=φ(q)μ−μ ε(q) ∏_(p|q)(1−ε(p)).

  This follows directly from E(1)=−μ, E(−1)=μ. In particular at p≡−1 mod D, W(p)=(p+1)μ; at p≡1, W(p)=(p−1)μ. Composite q with any positive-sign prime has exact measure sampling; if all signs negative the error is ±2^ω(q)μ. The actual gcd(q,D)=1 hypothesis matters.

## Exact examples / replay

For a single speed 1 and h=1/14, D=14, U=(1/14,13/14), μ=6/7. Primes 13,29 have W=12,24 respectively. At q=13², the exact formula gives (156−2)·6/7=132 (enumerating units directly agrees). At q=13·29=377, W=φ(377)·6/7=288. More generally the formulas apply to actual many-runner interval banks on either side of the LRC14 near-core theorem, even when the joint gap structures are highly dependent. They do not approximate their safe measure by (1−2h)^|V|.

The exact periodic remainder is a different kind of recovery than either a scalar band budget or an observer that samples independent residue classes. Structural links: [fixed-fiber-ledger](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/fixed-fiber-ledger), and [residue-tree-precision](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/residue-tree-precision). The conductor records period while exclusion by a prime records the actual character of each boundary defect, so the all-shell universe is not a collection of independent reads.

Independent integer replay: 3,582 literal reduced-grid counts at q=2,…,200, thresholds 1/5,1/7,1/14 and speed banks (1),(1,2),(1,3,4),(2,5),(1,4,7),(3,7,11), compared with the interval-Möbius formula after multiplying by D; zero mismatches. Another 2,678 exact unit-residue comparisons verified E(r)+E(−r)=0. All arithmetic used the common conductor grid and integer midpoint tests.
