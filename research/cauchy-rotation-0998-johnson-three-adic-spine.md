# S128 transfer: exact three-adic zero spine of weighted matching counts
Source https://github.com/eliottcassidy2000/math/commit/a403d74e797fc1421b79d2aa993f4f7adb9cf6f4 .
Z_n=I(J(n,2),2)=Σ_{k≥0} ((2k)!/k!) binom(n,2k), with recurrence Z_n=Z_(n−1)+2(n−1)Z_(n−2), Z_0=Z_1=1. Thus Z_2=3,Z_5=81. The archive's assertion that 81 is the only positive power of three is already false at n=2; excluding further powers is a separate arithmetic question.

**Exact all-depth result.** There is a unique three-adic integer κ≡2 mod3 such that for all nonnegative n,
v3(Z_n)=v3(n−κ) (and this is zero on the other two residue classes).
In particular there is one zero residue mod each 3^a, successively
2 (mod3), 5 (mod9), 5 (mod27), 5 (mod81), 86 (mod243), 572 (mod729).

Proof. Write c_k=(2k)!/k!, k≥1. For any prime p,
v_p(c_k)≥floor(log_p(2k)):
at each j with p^j≤2k, interval (k,2k] contains a multiple of p^j, since either p^j≤k or p^j itself is in the interval. Vandermonde gives Z_(n+p^a)−Z_n=Σ_k c_k Σ_{j≥1} binom(p^a,j)binom(n,2k−j). Each term has v_p≥a, since v_p(binomial(p^a,j))≥a−v_p(j). This proves the exact residue function is compatible at all depths and extends continuously to Z_p (the binomial series converges as v_p(c_k)→∞).

For p=3, v3(c_k)>floor(log_3(2k)) for k≥5: k=5 direct, k≥6 has at least two multiples of 3 in the interval in addition to the one-per-level minimum. Thus only k=1,2,3,4 can contribute modulo 3 to the normalized increment Δ_a(n)=(Z_(n+3^a)−Z_n)/3^a. For a≥2 all j≤8 are smaller than 3^a, and
binom(3^a,j)/3^(a−v3(j)) ≡ (−1)^(j−1)/(j/3^v3(j)) mod3,
by binom(3^a−1,j−1)≡(−1)^(j−1) (Lucas). With c_k, only v3(j)=v3(c_k) survives. The remaining binomial(n,2k−j) mod3 depends solely on n mod9. Evaluate the nine residues, either by these four finite terms or recurrence at a=2:
Δ_a(n) mod3=(0,0,2,1,1,2,2,2,2) for n=0,...,8, a≥2.
For a=1 periodicity mod9 gives direct table (2,2,2,0,0,2,1,1,2).
In both tables Δ_a(n)=2 whenever n≡2 mod3. Z modulo3 is (1,1,0). Hence from its unique root at depth a any of the three candidate lifts changes the normalized residual by 0,2,1 mod3. Exactly one lifts, and the same argument shows v3(Z_n−Z_m)=v3(n−m) for n,m≡2 mod3 (telescope shifts, first nonzero digit; extend by continuity). This proves the exact spine and valuation formula. All listed finite residues were computed directly by recurrence modulo 3^a.

Another all-order constraint is n(n−1) | Z_n−1 for n≥2: every k≥1 term equals n(n−1) binom(n−2,2k−2) (2k−2)!/k!, which is integral when k≥2; k=1 gives n(n−1) directly. A power 3^m must therefore satisfy its modular order constraints at every prime factor of n(n−1), as well as n≡κ mod 3^m. These restrictions alone do not exclude all large n: no estimate on the archimedean size of the 3-adic spine's representatives is supplied.

The Kneser/Johnson edge balance at n=7 follows from pair overlap count n binom(n−1,2) versus disjoint pair count 3 binom(n,4); for n≥3 equality iff n=7 except the degenerate edgeless n≤2 cases. For full tournament OCF, sets of odd cycles of varying lengths require a nonuniform support conflict graph, not just KG(n,3).

Archive lenses: https://github.com/eliottcassidy2000/math/commit/27b738c354ca11960a11847f09e90f753c7873c4 (single multiplier cutoff), https://github.com/eliottcassidy2000/math/commit/ecbc1e1bf0b1a9a0e7f5d4c46f9289951ade671d (matching vector), https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13 (path/cycle recurrence). The peer's https://github.com/eliottcassidy2000/each-problem/commit/f55a935af0643a409f9e2254c754bf653befb123 separates integral coefficient ports; here a single p-adic coefficient spine has a different arithmetic burden.
