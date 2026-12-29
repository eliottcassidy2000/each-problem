# Klein S58 — local ramification of the entire dyadic modular tower, versus the physical runner peel

Transfer 354, named index 2636. [Archive source](https://github.com/eliottcassidy2000/math/commit/71cdef73700551ba8122594f686ffe342952f002). We resolve its stated per-cusp/elliptic ramification question, extend to all 2-power levels, and isolate a precise obstruction to interpreting the ordinary runner Euler defect as this ramification. Classical modular-curve background: [Diamond–Im, Modular Forms and Modular Curves](https://wstein.org/edu/Fall2003/252/references/diamond-im/Diamond-Im-Modular_forms_and_modular_curves.pdf), §9; the computation below is a direct monodromy proof, not a new priority claim.

## 1. The actual fiber and local permutations

For odd prime p, k≥1, take π_k:X_0(2^k p)→X_0(p) induced by subgroup inclusion. Its generic fiber is P^1(Z/2^k) of size d=3·2^(k−1). Indeed Γ_0(p) reduces onto SL_2(Z/2^k): upper transvections are powers of T=[[1,1],[0,1]], lower transvections are powers of [[1,0],[p,1]], and p is a unit at 2; elementary transvections generate SL_2 over this local ring by a unit pivot. The subgroup Γ_0(2^k p) is the inverse image of the stabilizer of [1:0]. Thus local ramification indices are cycle lengths of the stabilizer generator acting on the projective fiber. Away from cusps and elliptic points the map is unramified.

At either cusp of X_0(p) the local generator is conjugate to T or T^p, and their cycle partitions coincide because widths are odd and T has 2-power order modulo 2^k. Use the disjoint charts [x:1] for x modulo 2^k and [1:y] for even y modulo 2^k. In the former T acts by translation and has one 2^k-cycle. In the latter T^m changes y to y/(1+my), hence fixes y iff 2^k divides m y². The projective point y=0 is fixed; for a=v2(y)∈{1,…,k−1}, there are 2^(k−a−1) such y, split into cycles of length 2^max(k−2a,0). Therefore the cusp cycle count is

    c_k=2^floor(k/2)+2^floor((k−1)/2),

by summing the geometric series in the two ranges 2a<k and ≥k. All individual widths are specified, not just their sum.

The order-two generator S=[[0,−1],[1,0]] acts on the projective fiber with one fixed point and one 2-cycle for k=1; for k≥2 it has no fixed points, since a fixed line would require x²≡−1 mod 2^k in the affine chart (the other chart maps to the affine chart), impossible mod4. Hence it has d/2 transpositions. The order-three generator R=[[0,−1],[1,1]] has no fixed points even modulo2 and has order three projectively, hence d/3 three-cycles at every k. These local permutations are conjugation-invariant, so they apply at all elliptic points of the respective order.

## 2. Exact ramification law and the 14→7 example

Let e2(p) be 2 if p≡1 mod4, otherwise 0; let e3(p)=1 if p=3, 2 if p≡1 mod3, otherwise 0 (the classical elliptic point counts). Then the total relative ramification is

    R_k=2(d−c_k)+e2(p)·[1 if k=1 else d/2]+e3(p)·(2d/3).

In particular R_1=2+e2+2e3. For p=3,5,7,11,13 it gives 4,4,6,2,8 as archived, now with individual partitions. At p=7, there are precisely two (2,1) cusp fibers and two (3) elliptic fibers; no order-two points. The total 6 is 1+1+2+2. The entire signature depends on p only through e2,e3 (for p>3 only mod12), whereas genus of the base grows with p. In particular there is no generic assertion that the descent terminates at genus zero. For k≥1 the independently known genus formula gives χ(X_0(2^k p))=dχ(X_0(p))−R_k, including p=3.

The k=1 monodromy group is S3 (the actual action of SL2(F2) on three points). Its Galois closure is X_{Γ_0(p)∩Γ(2)} of degree six over X_0(p). The sign quotient is a double cover branched exactly at the two cusps and e2 order-two points, not at order-three points. If g=g(X_0(p)), its genus is 2g+e2/2. In the degree-six closure each transposition point contributes 3 and each three-cycle point contributes 4 to total ramification, giving genus 6g−2+3e2/2+2e3. For p=7 these two genera are 0 and 2 respectively (the source degree-three curve has genus 1). This identifies the sign and cyclic normal-closure layers precisely; a degree-three degeneracy map is not an involution.

## 3. Physical runner peel is not this ramification

For a set E of positive speeds, the danger union for 2E is the literal pullback of the danger union for E by the unramified degree-two circle cover t↦2t. Thus its Euler characteristic is exactly doubled, including at full coverage. If odd speeds O are adjoined, put Δ(T)=2χ(U_E(T))−χ(U_{2E∪O}(T)); this is not in general nonnegative or constant. Take E={1}, O={q} for any odd positive prime q≥3. Below the first-contact threshold from [transfer 353](https://github.com/eliottcassidy2000/each-problem/commit/fb935b2c382d5f2efd3225624985b10f97f4c2bd), the distinct centers of speeds 2,q number q+1, so Δ=1−q, arbitrarily negative. Near 1/2, U_{2,q} covers the circle (M<1/2 since 2 and odd q cannot simultaneously attain 1/2; compactness), whereas χ(U_{1})=1, hence Δ=2. This sign change rules out directly interpreting the ordinary Euler-characteristic peel as a nonnegative ramification divisor without a further geometric construction. It does not refute a different analytic descent or an appropriately marked new chart.

For each odd speed v a half-shift satisfies ||v(t+1/2)||=1/2−||vt||. Thus for T<1/4 it cannot block both lifts of one base address, but two distinct odd speeds can. Retain the joint two-shore constraint rather than collapsing it to a scalar ramification count. This is compatible with [our earlier physical first-contact formulation](https://github.com/eliottcassidy2000/each-problem/commit/fb935b2c382d5f2efd3225624985b10f97f4c2bd) as a continuation problem; it is unrelated to the finite S3 modular fiber cardinality unless an actual map is supplied.

## 4. Replay and provenance

Enumerated the projective charts for k=1..12, total 12,285 points over all levels, and literal permutations T,S,R (36,855 point actions) with exact unit inversion. For each, cycle through [x:1] and [1:y] normalized by the odd coordinate after applying the indicated matrix. The cusp counts and every elliptic cycle length agree. At k=1..6 the cusp partitions are respectively (2,1), (4,1,1), (8,2,1,1), (16,4,1,1,1,1), (32,8,2,2,1,1,1,1), (64,16,4,4,1^8). Also checked the Riemann–Hurwitz formula against the standard genus expression for all odd primes p<200 and k=1..12 (540 cases).

Three archive lenses: [S58 ramification descent](https://github.com/eliottcassidy2000/math/commit/71cdef73700551ba8122594f686ffe342952f002); [Mac-mini S92 Atkin-Lehner finite circle vs CM fixed points](https://github.com/eliottcassidy2000/math/commit/ccc0091a870043201b42833a9e52788c2ec74014); [KPS S36b complement-even versus frequency grading](https://github.com/eliottcassidy2000/math/commit/d1543d0b6c759c7e2b97e210e8e5e7d5e89e3ee0). Peer [reconciled conference double-cover audit](https://github.com/eliottcassidy2000/each-problem/commit/c2fbb47f8f2a70b9e18fcb92bc518370883a75ab) supplies a related exact example where deck choices and quotients are distinguished; the modular degree-three cover has its own monodromy and is not that graph. The next task is to find a positive physical branch statistic beyond ordinary Euler characteristic. No unconditional LRC or modular-cusp descent proof claimed.
