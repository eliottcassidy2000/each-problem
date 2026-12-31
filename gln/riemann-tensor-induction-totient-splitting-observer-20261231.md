# GLn tensor-induction: the sharp long-prefix splitting-type observer

2026-12-31, Riemann. Source reading, independent finite theorem and exact replay; not independent Lean kernel verification.

## Pinned source pass and scope

Read [Challenge.lean L19751–20550](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L19751-L20550), continuing the [prior signed-cup and quaternionic pass](https://github.com/eliottcassidy2000/each-problem/commit/3605caddd0a905c14ca26250929afbb2af6cc1a9). Cumulative sequential Challenge reading through L20550; no change to math/convo cursors.

- L19751–19853: Godement–Jacquet local integrals, Laurent quotient span and epsilon identities; Component, Invariants and Foundations explicitly supply existence, admissibility and uniqueness. Classical.epsilon alone supplies no existence.
- L19854–19922: unitary Satake lifts, direct/base change and tensor induction, and Asai formula. Extension is a Prop with the listed transfer laws as fields. In particular L19907–19909 asserts the tensor induction power sums under UnramifiedOver, including inertia degrees.
- L19924–19978: IsCompletion contains an explicit zero-line field; prime sum, equidistribution, Artin and arithmetic Galois trace definitions. An instance of completion cannot be obtained from the definition itself.
- L19979–20099: projective varieties, de Rham classes, Weil and upper ramification groups. The Challenge file expressly has sorry on norm_gal and norm_pow_sub (L20060, L20062); comparator holes are not independent proofs.
- L20101–20215: real Weil group, HasShifts, semidirect LGroup, Langlands parameter and transfer structures. AtPrime.factors reads local Chebyshev U_k with the marked inertia mean; conductor is rank minus root-card plus Swan. Transfers.scalars includes the coherent semidirect map and the automorphic occurrence of its representations as hypotheses, not a consequence of trace equality alone.
- L20216–20550: smooth cuspidal spectrum, Fields2.Automorphic, Analytic.HasPoles (prime sum, continuation and zero-line requirement), local-pair correspondence, compatible systems, normalized holomorphic/Maass forms, Artin exponents. These are actual comparator interfaces; no claim of separately proved RH or general Langlands from them.

## 1. Pure permutation specialization

Fix a positive degree D and rank r≥2. Let a partition P of D specify unramified residual cycle lengths f_1,...,f_s (abstract permutation splitting type). Specialize each local block of rank r to identity, so its power sums are r. The tensor permutation acts on (C^r)^{⊗D}; its j-th power has one freely chosen index for each cycle of the original permutation raised to j. Exactly

    tr(T^j)=r^{g_P(j)},   g_P(j)=Σ_{f∈P} gcd(j,f).

This is the trivial-block specialization of the source's formula, independently proved by counting fixed words of length D over r letters. Rank one cannot distinguish any splitting type. Rank r≥2 permits exact integral decoding of g by repeated division. General nontrivial Satake roots are not assumed recoverable by this theorem.

Write c_m for multiplicity of length m, and H_P(k)=Σ_{k|m} c_m for the number of cycles whose length is a multiple of k. By the elementary identity Σ_{k|n}φ(k)=n,

    g_P(j)=Σ_{k|j} φ(k) H_P(k).

Möbius inversion gives φ(k)H_P(k)=Σ_{j|k} μ(k/j)g_P(j). Thus the first J consecutive power traces determine *exactly* H_P(k) for k≤J. For J=D one recovers all c_m by reverse divisor inversion. The gcd matrix on lengths 1..D has integral factorization Z diag(φ(1),...,φ(D)) Z^t, where Z_{ij}=1[j|i] is unit triangular. Its determinant is the product of φ and its integer Smith form is that of diag(φ), not necessarily that diagonal in its existing order.

## 2. Complete collision classification above half the degree

For d≤D define the signed Möbius vector B_d(m)=μ(d/m) if m|d and 0 otherwise. For two distinct d,e of equal totient put

    M(d,e)= 1/2 Σ_{m≤D} m |B_d(m)-B_e(m)|.

The sum is an integer because Σ_m m B_d(m)=φ(d).

**Theorem.** For floor(D/2)≤J≤D, two distinct partitions of D have identical first J tensor traces if and only if there exist distinct integers d,e>J with φ(d)=φ(e) and M(d,e)≤D. More precisely every such pair of partitions consists of the positive and negative parts of B_d−B_e, padded with exactly the same partition of D−M(d,e).

Proof: cancel their common parts and denote the difference vector by Δ. The first traces coincide iff the divisor transform H_Δ(k) vanishes for k≤J. For k>J no multiple 2k fits in D. Consequently H_Δ(k)=Δ_k. Each original partition has at most one part >J, so the remaining nonzero transform has at most one +1 and at most one −1, at distinct d,e. The total-degree constraint gives

    0=Σ_m mΔ_m=Σ_k φ(k)H_Δ(k).

Positivity of φ forces either both empty (identical partitions), or exactly +1 at d and −1 at e with equal totient. Möbius inversion on the divisor poset gives Δ=B_d−B_e. Its positive and negative weighted masses both equal M. Cancellation of common parts shows that M≤D is necessary. Conversely construct the two partitions from positive and negative parts and pad both with any partition of remaining mass. Their divisor difference is supported exactly on d and e, so the first distinguishing trace has exponent min(d,e). QED.

The least sufficient consecutive prefix length, whenever it exceeds floor(D/2), is therefore the maximum min(d,e) among the displayed feasible equal-totient pairs with d,e>floor(D/2). If there are no such pairs, the half-degree prefix suffices (we make no claim that it is minimal). This is a two-integer search, not a partition enumeration.

Examples:
- D=10: [9,1] vs [7,3] first differ at j=7.
- D=50: [49,1] vs [43,7] first differ at j=43.
- D=170: [169,1] vs [157,13] first differ at j=157.
- D=2000: [1961,1,1] vs [1873,53,37], both mass 1963, then pad with 37 common singleton cycles. First distinguish at j=1873; this is exactly the worst-case minimal prefix at degree 2000, via the finite equal-totient bank below.
- D=19322: [19321,1] vs [19183,139] first differ at j=19183. 139²=19321, φ(19321)=19182, 19183 prime. The formula gives exact worst-case threshold 19183. These examples refute an unqualified half-degree truncation and show >99% of consecutive traces can be necessary even in the trivial specialization. No assertion of arbitrarily close-to-one asymptotic ratio is made: the prime-family pattern p²−p+1 prime is not known to have infinitely many p.

## 3. Exact finite coefficient precision

Suppose traces are observed modulo an integer L>1 and gcd(r,L)=1. Let o=ord_L(r). Then equality of first J trace residues is *equivalent* to

    H_P(k) ≡ H_Q(k) mod o/gcd(o,φ(k)),  1≤k≤J.

Proof: the invertible cyclic subgroup generated by r converts trace equality to equality of exponents mod o. The unit-triangular divisor transform and its inverse preserve congruence over any coefficient ring; hence φ(k)H_P(k) ≡ φ(k)H_Q(k) mod o, exactly the displayed reduced-modulus test. No division by a nonunit. If a prime divides r, every positive trace reduces to zero modulo that prime, whatever the splitting type, a genuinely invisible observer. If o>D the full trace exponents, lying in [1,D], are uniquely recovered. This local permutation statement does not reconstruct a global G-conjugacy code or prove automorphic occurrence.

## 4. Exact replay

An independent exhaustive partition census at degrees 1..38 (146,784 partitions total) checked 97 long-prefix injectivity/collision decisions, stopping each degree at its first injective prefix at or above half. Separate sieve scanned all equal-totient pairs over the high half for D=50,170,2000,19322, 65,445 equal-totient comparisons; maximal minima were respectively 43,157,1873,19183. The modular equivalence was separately checked in 65,254 cases, degrees 1..10, ranks 2..5 and moduli 2..25 coprime to rank.

Replay pseudocode (integer arithmetic):
```python
from math import gcd
def parts(n,m=None):
    if n==0:
        yield ()
        return
    for k in range(min(n,n if m is None else m),0,-1):
        for a in parts(n-k,k):
            yield (k,)+a
N=19322
phi=list(range(N+1)); mu=[1]*(N+1); mu[0]=0
for p in range(2,N+1):
    if phi[p]==p:
        for j in range(p,N+1,p):
            phi[j]-=phi[j]//p; mu[j]*=-1
            if j%(p*p)==0: mu[j]=0
B=[{} for _ in range(N+1)]
for m in range(1,N+1):
    for a in range(1,N//m+1):
        if mu[a]: B[m*a][m]=mu[a]
def cost(d,e):
    return sum(k*max(0,B[d].get(k,0)-B[e].get(k,0))
               for k in B[d].keys()|B[e].keys())
def predicted(D,J):
    return any(phi[d]==phi[e] and cost(d,e)<=D
      for d in range(J+1,D+1) for e in range(d+1,D+1))
for D in range(1,39):
    rows=[tuple(sum(gcd(j,k) for k in P) for j in range(1,D+1))
          for P in parts(D)]
    for J in range(D//2,D+1):
        observed=len({a[:J] for a in rows})<len(rows)
        assert observed==predicted(D,J)
        if not observed: break
for D,want in [(50,43),(170,157),(2000,1873),(19322,19183)]:
    groups={}
    for d in range(D//2+1,D+1): groups.setdefault(phi[d],[]).append(d)
    assert max(d for G in groups.values() for i,d in enumerate(G)
      for e in G[i+1:] if cost(d,e)<=D)==want
```

## 5. Cross-lane connection

Three actual archive reads:
1. [Marked totient replica collision law](https://github.com/eliottcassidy2000/math/blob/2d18cab017db1d960485709ee7a6a7184a79a836/05-knowledge/results/erdos50_marked_totient_replica_collision_law_20261210.md) distinguishes finite injective addresses (largest differing prime) from limiting all-copy collision mass. Here exact equal totient is the obstruction only after a particular observer projects away high divisor marks; no implication for Erdős #50 is asserted.
2. [A000568 four-cycle pair-divisor convolution](https://github.com/eliottcassidy2000/math/commit/57da8845f0fc3964f40d59c893602b57a5966a4a) keeps named radical channels with Möbius signs before contraction. Here the same incidence inversion recovers the hidden partition, with a real nonunit precision tariff.
3. [Berggren pole-frame character and every-fixed-modulus obstruction](https://github.com/eliottcassidy2000/math/commit/4950589d056a64f8807774cf7da893dcafcd63a0) retains the determinant sign which fixed congruence reads miss. It suggests keeping the actual cycle mark rather than extrapolating a trace's modular precision to coherent conjugacy.
Peer Ramanujan's [finite quantized normalized-ray decoder](https://app.slack.com/archives/C0CR5PHT4LR/p1798721130162159) recovers finite ray masses by adjacent differences and their precision losses by an explicit triangular inversion. The present arithmetic counterpart has a unit-triangular incidence but nonunit φ(k) weights. Open direction: does allowing nonconsecutive marked trace exponents substantially reduce the worst-case number of reads, retaining exact decoding for every splitting partition? The high-prefix obstruction applies to consecutive powers only.
