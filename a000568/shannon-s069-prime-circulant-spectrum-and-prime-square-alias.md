# S69: prime circulant spectral rigidity and exact prime-square separation

Archive source [opus S69](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df) established a finite spectral-to-path-homology check at 7,11,13, leaving larger primes. The following elementary reconstruction proves the underlying prime-order assertion at all odd primes, without computing path constraints. Prime squares have a distinct two-clock law.

Let S be a skew connection set in Z/n, z a primitive root of unity, λ_k=sum_{s∈S} z^(ks), Q_k=|λ_k|² for k nonzero. Since S and -S partition nonzero residues, λ_k+conj(λ_k)=-1. Thus Q_k determines unordered {λ_k,λ_{-k}} as the roots of X²+X+Q_k. Equality of the unmarked Q multisets is equivalent to equality of adjacency spectra (the common constant eigenvalue is excluded). A multiplier is a literal graph isomorphism.

## 1. All prime orders
If n=p prime, equality of one λ_1(S) and λ_k(T) with k nonzero implies the polynomial of coefficient differences 1_S−1_{kT} is divisible by Φ_p=1+X+...+X^(p−1). It has degree at most p−1 and zero constant term, so it is zero. Thus **one common magnitude at any nonzero frequency already forces multiplier equivalence**. In particular the full unmarked Q spectrum detects the entire tournament, hence all path homology, Hamilton counts, and per-character constraint ranks (the latter transported by the multiplier). No finite p frontier remains for the invariant-profile implication. This does not mean the profiles are affine functions of symmetric polynomials or that spectra recover marked frequency labels without the multiplier.

## 2. Prime powers: named fibers
For n=p^a, a≥2, the kernel of primitive evaluation on degree < n rational polynomials consists exactly of polynomials whose coefficient vectors are constant within each residue fiber mod p^(a−1), by division by Φ_{p^a}=sum_{j=0}^{p−1} X^(j p^(a−1)). Two skew sets with equal primitive λ therefore agree on all mixed fibers; only entire full/empty fibers can be exchanged, necessarily in opposite-residue pairs.

A primitive λ cannot occur at an imprimitive frequency if there is a mixed fiber at a unit residue: the automorphism z→z^(1+p^(a−1)) acts as a p-cycle in each unit fiber. If λ were fixed, the coefficient difference would be constant on each fiber, with sum zero there because the automorphism permutes that fiber. Hence S would have to be invariant, impossible on a mixed unit fiber. Consequently if *every* fiber is mixed, cospectrality forces a multiplier isomorphism. The probability for uniform skew S to satisfy this condition is (1−2^(1−p))^((p^(a−1)−1)/2); the zero residue fiber is automatically mixed.

At n=p² with at least one nonzero mixed fiber, this gives a complete two-layer test: align both sets by one multiplier at a primitive frequency. Then their mixed fibers must agree and their pure fibers may differ. The remaining imprimitive spectra compare the counts A_r=|S∩(r+pZ)|; by the prime cyclotomic kernel argument these spectra agree exactly iff A' is a multiplier permutation of A on Z/p. The constant coefficient comparison is exact because the total counts match. That multiplier need not agree with the primitive one.

## 3. Explicit cospectral nonisomorphic pair at 169
p=13. Put the same six steps 13,26,39,52,65,78 in both. For each h∈{1,3,9}, keep just h in its residue fiber, and on the opposite residue fiber keep every step except −h. Fill remaining full fibers with residues P={2,6,8} in S and 3P={6,5,11} in T; opposite fibers are empty. These are skew sets of 84 steps. Primitive eigenvalues are identical (whole pure fibers evaluate to zero); imprimitive eigenvalues permute under multiplier 3, which preserves the count arrays of the mixed fibers. Thus the entire spectra agree.

They are not even abstractly isomorphic: count common outneighbors of each pair, g(d)=|S∩(S+d)|. In S exactly two nonzero differences have g=31. In T none do. This is an unmarked graph invariant: each such difference contributes n unordered-pair incidences when paired with its negative. Exact replay below. Thus a prime-square spectral observer can lose the literal tournament already at 169, even though its prime ancestor is rigid.

The actual rooted degree-three path constraint ranks still tie on this pair: distinct convention 575190 per root; repeated nonconsecutive convention 578593 per root. Computed via the forbidden-face incidence graph as each length-three path has at most two forbidden faces in opposite-sign blocks. This is not a counterexample to every possible spectral-to-Ω implication at composite order.

```python
p=13;n=p*p
def board(P):
    S=set(range(p,7*p,p))
    for h in (1,3,9):
        S.add(h)
        S.update((-h-a*p)%n for a in range(1,p))
    S.update(r+a*p for r in P for a in range(p))
    assert len(S)==84 and not S.intersection((-s)%n for s in S)
    return S
def hist(S):
    from collections import Counter
    return Counter(sum((x+d)%n in S for x in S) for d in range(1,n))
S,T=board([2,6,8]),board([6,5,11])
assert hist(S)[31]==2 and hist(T)[31]==0
```

Three archive comparisons: [dual theta shortest Fourier shell](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/hardy-crypto-note-104-tournament-dual-theta-shortest-fourier-shell.md) distinguishes primitive and full autocorrelation; [prime-necklace primitive colors](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2531-prime-necklace-guard-boundary-selector.md) keeps the full cyclotomic guard; [unmarked simultaneous collision blocks](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/riemann_lrc14_identical_collision_block_profiles_distinct_safety_20261211.md) distinguish physical marks from an unmarked clock. The current peer's [unit-switch bank](https://github.com/eliottcassidy2000/each-problem/commit/f0b4229f40d71a8df55fa7cbf5ce56ad292e4da1) concerns another hidden register; the present law identifies a literal spectral source of ambiguity, not Chan–Pak count coverage.
