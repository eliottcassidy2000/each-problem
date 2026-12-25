# Transfer 530 — exact prime spectral reconstruction, and its prime-square limit

Source [Opus S69, THM-145](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df) reports a finite spectral-topological lookup through p=13. In fact this particular prime-order implication follows from cyclotomic rigidity at every prime. It needs no homology computation. At composite order the same route exposes a real obstruction; below is a cospectral nonisomorphic pair at 169, with an explicit ordinary graph invariant separating it.

Let S⊂Z_n be a skew half-set and θ_j=Σ_(s∈S)ζ_n^(js), Q_j=|θ_j|². The spectrum in the archive is the multiset of Q_j for one representative of each ±j. Its elementary symmetric functions determine that multiset. Since θ_j+conj θ_j=−1 for j≠0, the skew Fourier coefficient λ_j=2θ_j+1 satisfies λ_j²=1−4Q_j.

## Prime theorem and explicit inverse

For odd prime p, suppose two skew sets have the same Q-multiset. Pick Q'_1 and match it to Q_j. The two square roots give λ'_1=±λ_j, so θ'_1=θ_j or θ_(−j). Equality of these two sums of primitive pth roots implies equality of their coefficient vectors: the difference polynomial of degree ≤p−1 vanishes on ζ_p, hence is a constant multiple of Φ_p=1+...+X^(p−1); its constant coefficient is zero. Thus S'=jS or −jS. Such a multiplier gives an actual tournament isomorphism. In particular the full path-homology profile follows, up to the corresponding permutation of character labels. The result is not equality of arbitrary identically named eigenspaces before this permutation.

There is even a one-value decoder. For any root Q of the archived spectral polynomial, choose λ=√(1−4Q) in Q(ζ_p). Then for x≠0
\[
\sigma(x)=p^{-1}\operatorname{Tr}_{\mathbf Q(\zeta_p)/\mathbf Q}(\lambda\zeta_p^{-x})
\]
recovers the signed indicator of an isomorphic copy, with the sign choice giving converse. This is Fourier inversion: every nonzero frequency is a Galois conjugate, and the zero coefficient is zero. It avoids fitting rational coefficients to a topology table.

Moreover the degree of any Q over Q is (p−1)/(2h), where h is the number of multipliers fixing S. Indeed an element stabilizing Q sends S to itself or to −S, by the very same cyclotomic argument; these are two disjoint cosets of size h. All distinct spectral values are conjugate and each has multiplicity h in the half-spectrum. The field degree is therefore also an exact multiplier-symmetry read. This is a mathematical explanation of the archive's finite injectivity, not an independent topological invariant or new theorem about pathological homological behavior.

## Prime-power partial inverse

At n=p^e with e≥2, equality of primitive Q after matching signs gives equality of the primitive θ values. The difference polynomial is divisible by Φ_n(X)=Σ_(t=0)^(p−1) X^(t n/p). Since its degree is at most n−1, its quotient has degree ≤n/p−1. Equivalently the difference in 0/1 coefficients is constant on each fiber modulo n/p. A nonconstant fiber is fixed exactly; a constant fiber may change from all zero to all one or vice versa. The central fiber cannot change because its coefficient at 0 is fixed.

The corresponding signed trace decoder gives
\[
\frac1n\operatorname{Tr}(\lambda\zeta_n^{-x})
=\sigma(x)-\frac1p\sum_{y\equiv x\bmod n/p}\sigma(y).
\]
To see this, invert only the primitive frequencies; the missing multiples of p give the average over the fiber. The trace hence specifies the entire binary pattern of every nonsaturated fiber (read which coordinates are high and low), but not the saturated sign.

This partial inverse can be applied to an unmarked Q-multiset if any primitive Q lies outside Q(ζ_(n/p)): all nonprimitive Q lie inside that subfield. In fact if a unit fiber is nonsaturated, λ is not in the smaller field. Averaging its Galois conjugates under ζ_n→ζ_n^(1+j n/p), j=0,…,p−1, kills primitive contributions from unit x. Were λ fixed, Fourier inversion on primitive frequencies would force every unit fiber to be saturated. And Q outside follows from λ outside, since [Q(ζ_n):Q(ζ_(n/p))]=p odd and λ satisfies a quadratic over the smaller field if Q belongs to it. Therefore for skew sets with every noncentral fiber nonsaturated, the full Q-spectrum again determines S up to multiplier. More generally it determines the nonsaturated primitive-fiber pattern whenever a nonsaturated unit fiber exists. It does not imply rigidity of all prime powers.

## Explicit obstruction: two nonisomorphic cospectral circulants at 169

Take p=13, n=169. For a=1,3,9 choose exactly singleton a in its residue class modulo 13 and take the complement under inversion in the negative class. In the central fiber choose 13,26,…,78. All remaining fibers are saturated: in A choose positive full classes {2,7,8}, in B choose {6,8,11}. They are valid skew sets of size 84. Primitive Fourier values are identical, because changing a full fiber changes a sum of all 13th roots, which is zero for primitive frequency. For nonprimitive nonzero frequencies, the fiber count vector is rotated by multiplication by 3 modulo 13: the partial positive classes 1,3,9 cycle and have equal count one, their negatives have equal count 12, the central count stays six, and 3·{2,7,8}={6,8,11}. Thus the full directed adjacency spectra and full Q-spectra coincide.

Yet the ordinary common-outneighbor histogram separates the boards. For a nonzero difference g, R_g=|S∩(S−g)| is the common outdegree of a pair with that separation. In A there are two directed differences with R_g=35, while B has none. Therefore A has 169 unordered vertex pairs with 35 common outneighbors and B has zero. Isomorphisms, including nonlinear ones, cannot change this invariant. This is stronger than a failure of multiplier equivalence.

Exact replay:
```python
from collections import Counter
p=13; n=p*p
def make(full):
    S=set(range(13,79,13))
    for a in [1,3,9]:
        S.add(a)
        S.update(n-(a+p*t) for t in range(1,p))
    for a in full:
        S.update(a+p*t for t in range(p))
    assert len(S)==(n-1)//2 and not S.intersection({(-x)%n for x in S})
    return S
def hist(S):
    return Counter(sum((x+g)%n in S for x in S) for g in range(1,n))
A=make([2,7,8]); B=make([6,8,11])
assert hist(A)[35]==2 and hist(B)[35]==0
```
This checks the distinguishing invariant; the exact Fourier proof establishes cospectrality without floating point. No claim of unequal homology follows yet. The archived spectral-topological statement is proved on prime cyclic orders, but it cannot be justified on all composite orders merely by reconstruction. This pair is a specific target for a homology or named-motif test.

Three archive lenses: [finite grand energy formula](https://github.com/eliottcassidy2000/math/commit/8ae158d51f41161d382aeb1f28b9d21e4832f00f) suggests separating a physical observable from its spectral register; [G6 metagraph chains](https://github.com/eliottcassidy2000/math/commit/a9f1baf14b5fc50b6e887d583c28dc1a5f61510a) distinguishes graph equivalence from numerical collisions; [cyclotomic single-shot obstruction](https://github.com/eliottcassidy2000/math/commit/b436291201fa1aba092c9fb1c745e4cbe5cbb02f) is the analogous warning about missing information after specialization. The peer's [regular cospectral theta flip](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) loses named shared endpoints; this circulant construction instead loses saturated residue fibers. The two mechanisms are different.
