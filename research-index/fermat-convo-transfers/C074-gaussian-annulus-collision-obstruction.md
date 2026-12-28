# C074 — Uniform primitive Gaussian annulus law and a growing collision obstruction

Read receipt: complete conversation chunk C074, UTF-16 interval [738031,749983) of the 1,147,554-code-unit source, FNV d581282c. It covers the proposed eighth-wedge / Burnside prime selector for Legendre, the 32 diagonal-to-complementary transition, 1+11+13 splitting of the first 25 primes, proper-prime-power contamination and collision penalty, and proposed marked dihedral, three-to-five and quintic analogies. The mathematical extension here addresses the circle-shell and multiplicity mechanism; no psychological, philosophical, quintic-solvability, Moore, Collatz, or Legendre equivalence is inferred from numerical analogies. The odd/even tournament parity detector is a separate source theorem.

## Main theorem (unconditional, uniform in every large integer shell)

For n≥2 write I_n=(n²,(n+1)²). For odd m in I_n let w_m count integer points 0<y<x with x²+y²=m, and v_m the subset primitive gcd(x,y)=1. Put V_n=Σ_m v_m. Then
1. V_n=(2n+1)/(2π)+O(n^(6/7)).
2. For a modulus Q=2 times a squarefree product of odd primes, Q≤n^(1/20), a uniformly sampled primitive odd-norm point in this annulus has prime-divisibility marks at the split primes p|Q which, up to total-variation O(n^(−8/105)), agree with independent Bernoulli(2/(p+1)) marks. Inert prime hits are impossible. The sampling is of lattice points (or eighth-wedge orbit occurrences for the mark law), not uniformly of distinct norms.
3. The primitive norm collision penalty proposed in the source necessarily fails, on EVERY sufficiently large shell, in the strong form
   Σ_m v_m(2−w_m) ≤ −c n log log n for some absolute c>0 and all sufficiently large n.
   Also #{m∈I_n odd : v_m>0}=O(n/√(log log n)).
This supplies a quantitative obstruction to an unfiltered Gaussian collision lower bound for split primes. It does not prove a prime is or is not present in any given square shell.

## Proof of uniform geometric census

Classical circle estimate G(R)=πR²+O(1+R^(2/3)), uniformly also for arbitrary translated centers. For clarity, the translated version follows by the usual Poisson smoothing proof: convolve a disk with a smooth radial probability bump of radius ε; disks of radii R±ε sandwich the sharp count, open or closed. The nonzero Fourier terms are bounded by O(R^(1/2)|m|^(−3/2)(1+ε|m|)^(−A)) via the disk Bessel transform and its stationary-phase bound; summation is O(R^(1/2)ε^(−1/2)). A translation changes only a unit-modulus phase. Choose ε=R^(−1/3), balancing O(Rε). R≤1 has bounded count. The classical Voronoi/Sierpiński/van der Corput estimate and sector context are discussed in the primary research article [Around the Gauss circle problem, JLMS 2024](https://doi.org/10.1112/jlms.12977); the argument above suffices for the uniform shifted application. Consequently the number of all points in any residue class (a,b) mod Q in the strict shell between radii n/d and (n+1)/d equals
π(2n+1)/(d²Q²)+O(1+(n/(dQ))^(2/3)).
The strict boundary is handled by the same sandwich, not by assuming a smooth staircase.

For admissible class c mod Q (opposite coordinate parity and not (0,0) mod any odd prime dividing Q), impose primitivity by Möbius inversion. Any d with gcd(d,Q)>1 cannot divide both coordinates. For d coprime Q, multiplication by d is invertible on the residue class, so the above formula applies. Truncate d at D=floor(n^(4/7)). The total absolute error over ALL admissible classes from small d is O(Q²D + n^(2/3) Q^(4/3) D^(1/3)). For large d the total absolute tail over all classes, not separately per class, is O(n²/D²): put the point equal to d z. Each nonzero integral z of length at most (n+1)/D has at most one integer d in (n/|z|,(n+1)/|z|), an interval of length ≤1, and |μ|≤1. The main-term tail summed over classes is O(n/D). It follows that the L1 count error relative to the law assigning every admissible class the same mass
π(2n+1)/Q² · ∏_{p∤Q}(1−p^(−2))
is O(Q²D+n^(2/3)Q^(4/3)D^(1/3)+n²/D²+n/D). This is O(n^(97/105)) for Q≤n^(1/20) (6/7+1/15=97/105). At Q=2 the error is O(n^(6/7)). There are two opposite-parity classes mod2; the total primitive odd-norm vector count is π(2n+1)·(1/2)·∏_{p odd}(1−p^(−2))=4(2n+1)/π. All such vectors in strict shell n≥2 are full orbits of eight: axis primitive norm1 is outside and odd norm precludes diagonal. Divide by eight, giving (1).

Admissible class count is 2∏_{p odd|Q}(p²−1). The aggregate main term is always 4(2n+1)/π. Thus normalizing the L1 error by the actual O(n) mass gives TV O(n^(−8/105)). By the CRT, in the ideal distribution the mod-p pair is uniform off (0,0), independently at each p. The zero norm x²+y²=0 over a split prime lies on two distinct lines with p−1 nonzero points each, so the hit probability is 2/(p+1). At inert primes there is no nonzero zero-norm point. These norm marks are invariant under the eight symmetries, so the same law holds on uniformly sampled marked primitive wedge points. This proves (2), including the growing-modulus regime.

## Collision consequence

For odd m with v_m>0, unique factorization in the Gaussian integers gives v_m=2^(ω(m)−1): every ordinary prime dividing m is split, each power goes entirely into one conjugate factor, and global conjugation halves the choices. Consequently w_m≥v_m≥2^(K−1), where K counts hits in any selected finite set of split primes.

Take P all split primes ≤z with z=c0 log n for sufficiently small absolute c0>0; let Q=2∏_{p∈P}p. Chebyshev's elementary bound θ(z)=O(z) ensures Q≤n^(1/20); choose c0 even smaller, say ensure 2^|P|≤n^(1/100) by crude |P|≤z. Then the TV error times 2^|P| tends to zero, so both expectations of 2^K and 2^(−K) differ from their independent products by o(1). The products are
E 2^K = ∏_{p≤z, p≡1(4)}(1+2/(p+1)) ≍ log z,
E 2^(−K) = ∏_{p≤z, p≡1(4)}(1−1/(p+1)) ≍ (log z)^(−1/2).
Only the elementary Mertens sum for split primes is required. Brief derivation: for s>1, log ζ(s)+log L(s,χ4)=2Σ_{split p}p^(−s)+O(1) as s→1 (higher prime powers absolutely bounded; L(1,χ4)>0 from the alternating arctan series). Set s=1+1/log z. Chebyshev partial summation bounds the tail p>z by O(1), and the difference between p^(−1) and p^(−s) for p≤z by (1/log z)Σ_{p≤z} log p/p=O(1). Hence Σ_split,p≤z 1/p=0.5 log log z+O(1), and logarithms of the products above give the stated orders.

For the marked primitive orbit law E_n, E_n v = Σ v_m²/V_n ≥ (1/2)E_n 2^K ≫ log z. Therefore
Σ v_m(2−w_m) ≤ 2V_n−Σ v_m² = V_n(2−E_n v) ≤ −c n log log n.
Likewise each distinct primitive norm is counted by Σ_occurrences 1/v_m, so its count is V_n E_n(1/v) ≤ 2V_n E_n 2^(−K)=O(n/√log z). Both bounds hold along every integer n→∞, not merely in natural density or average. The bounds need no conjecture about primes in short intervals. The proof is deliberately about weighted occurrences: a primitive norm code with many prime factors carries many distinct Gaussian orbits. No claim about the actual number of primes in I_n follows.

## Exact arithmetic parity sidecar

On odd m>1, v_m mod2 is the indicator of a pure power of a split prime (not just prime). With the source even-Burnside rule I(m)=1[U_(2m) odd], this gives a disjoint sum P_powers(m)=(v_m mod2)+I(m), the indicator that m is any odd prime power. No count magnitude is required for the split side. Thus if A(X)=Σ_{1<m≤X odd}P_powers(m), Möbius inversion over exponents gives exact π_odd(X)=Σ_{k≥1} μ(k) A(X^(1/k)); finite because odd prime≥3; on an adjacent-square strict shell omit all even exponents. This is an exact parity/height filter, not an analytic estimate for the sum. Separately the source weighted Gaussian log derivative already includes the even powers of inert primes, so its extra correction B(m) is only for odd inert exponents; the square-shell hypothesis is essential to the displayed simplification.

## Numerical check (not the proof)

Scan all integer x from1 to n+1, the strict shell gives a contiguous y band; require 0<y<x, x+y odd. Set m=x²+y² and accumulate total and gcd-one orbit counts. Row outputs:
```json
[{"n":10,"primitive_orbits":3,"ratio":0.3,"distinct":3,"collision_lower":3,"collision_per_n":0.3,"mass_weighted_v":1},{"n":100,"primitive_orbits":27,"ratio":0.27,"distinct":19,"collision_lower":9,"collision_per_n":0.09,"mass_weighted_v":1.5925925925925926},{"n":1000,"primitive_orbits":328,"ratio":0.328,"distinct":176,"collision_lower":-280,"collision_per_n":-0.28,"mass_weighted_v":2.6219512195121952},{"n":10000,"primitive_orbits":3183,"ratio":0.3183,"distinct":1487,"collision_lower":-4397,"collision_per_n":-0.4397,"mass_weighted_v":3.143889412503927},{"n":100000,"primitive_orbits":31661,"ratio":0.31661,"distinct":13296,"collision_lower":-64063,"collision_per_n":-0.64063,"mass_weighted_v":3.7246770474716526},{"n":1000000,"primitive_orbits":317859,"ratio":0.317859,"distinct":122142,"collision_lower":-859927,"collision_per_n":-0.859927,"mass_weighted_v":4.35699791416949}]
```
At n=10, 100 the collision lower bound remains positive; at n=1,000,000 it is −859,927 while primitive mass317,859. The asymptotic argument proves a uniform worsening; this finite cross-section is only a check.

## Transfer routes and next target

The peer [wheel adjacency law](https://github.com/eliottcassidy2000/each-problem/commit/35a550ad391798d05a736f25e12a83475e88cf32) proves finite CRT survivor models admit arbitrary admissible patterns. Here a growing CRT bank actually controls an annulus, but the surviving prime-mass indicator is concentrated on exceptional low-multiplicity points. Likewise the [one-apex exact cut bank](https://github.com/eliottcassidy2000/each-problem/commit/abf2e2d09b82835418c836facb93f948297cd190) gives finite admissibility without full Chan–Pak. The new positive target is a genuinely height-sensitive sieve on the low-ω Gaussian orbits, or precisely controlled inert parity mass. The gap is analogous to the peer's [reviewed unbounded spatial-neighbor obstruction for Collatz](https://github.com/eliottcassidy2000/proven-conjectures/commit/42bf47304484584e13a6540d5f4887818c6907bc): retaining a large ambient population is not the same as retaining even one desired marked witness.