# S4: a rank-seven affine anti-covering repair, not a free-parameter induction

Transfer 589/5399; logical index 2871, mac-mini:2026-07-02:S4. Actual [THM-603 source diff](https://github.com/eliottcassidy2000/math/commit/36af1c1e5f40d1cc3826493eee7964c7b5e2540f) read (statement and proof, specification v2 and small packs). It reduces the number of free parameters j to j-k after freezing a rank-k lattice and then uses the subcritical union bound 1-2r(j-k). The number of original danger constraints does NOT reduce. The previous S3 hostile physical packet established that point directly. Here is a positive replacement for a large actual rank range, with a uniform affine bound rather than a conjectural base-table entry.

## Theorem

Let 13 nonzero integer characters on a connected torus have rational rank at least seven. Let each danger event be an arbitrary phase translate of an arc of length p=1/7 under its character. Then the common safe Haar mass is at least

    F = (1/196)(6/7)^5.

This holds unconditionally for unshifted characters, including repeated ones; for arbitrary phases it holds if every parallel class has at most six members, or if a seven-member parallel class has seven distinct absolute frequencies in its primitive direction. In particular **13 pairwise distinct up to sign characters** satisfy the affine result. A rank-seven example with seven copies of the same direction shifted by j/7 and six independent spectators really has zero safe mass. Thus a purely rank-only shifted theorem cannot include arbitrary repetitions.

### Independent base and charge

Choose r independent characters b_1,...,b_r; their joint phase is uniform on T^r by surjectivity. Write S for the event that they are all safe; mu(S)=(1-p)^r. Every other character c has a nonzero coefficient in the rational basis representation. Holding the other r-1 basis phases fixed, c is uniform: the restriction to the connected kernel has nonzero character. Equivalently the map (c, all b except that one) is surjective. Therefore

    mu(D_c intersect S) <= p(1-p)^(r-1).

After all 13-r charges the safe mass is >= (1-p)^(r-1)[1-(14-r)p]. For r>=8 this exceeds F; the lower bound is increasing through r=13 (direct ratio or elementary comparison). For r=7 it is exactly zero, so a strictly improved *one* charge suffices.

### A mixed dependent character supplies a uniform gain

Suppose an extra c has at least two nonzero basis coefficients, at i,j. Fix all other basis phases. Each connected component of this fiber is a two-dimensional torus up to an irrelevant constant phase (one can quotient out any kernel annihilated by all characters); the three restricted characters b_i,b_j,c are pairwise nonparallel. They have the exact pair masses p^2. The uniform triple bound proved in [S117](https://github.com/eliottcassidy2000/each-problem/commit/cae09abecad0de92297b0929218cb9d1c1245fe1) is mu(D_i D_j D_c)<=3p^2/4. To recall its proof, write primitive q c=u b_i+v b_j. If q>=2 the conditional q equispaced lifts allow at most ceil(q/7)/q<=1/2; if q=1 and max(|u|,|v|)>=2 use the sweep ratio ceil(m/7)/m<=1/2; if q=1 and |u|=|v|=1 use the convolution of two uniform length-p arcs, whose maximum length-p mass is 3/4 by the triangular density. These estimates hold on each connected fiber component and with every phase. Inclusion-exclusion inside that fiber gives

    mu(D_c intersect S) <= (1-p)^(r-2) (p-2p^2+3p^2/4).

The saved charge is p^2(1-p)^(r-2)/4, exactly F at r=7. No higher-order independence is assumed.

### Entirely parallel extras

If all extras are along chosen basis lines, independently parameterize their primitive directions; the joint Haar law factors by surjectivity. The mass is the product of the safe masses of the seven one-dimensional groups. With all group sizes m_i<=6, sum m_i=13, product >= (1-6p)(1-2p)(1-p)^5 > F. The product minimum follows by moving one unit from a smaller non-singleton group to the largest non-full group; (1-mp)(1-np) decreases under that transfer for m>=n. If a group has seven members then the other six are singletons.

A seven-member unshifted group has a uniform positive overlap credit: select two multiples a,b normalized by gcd and arranged 1<=a<=b. For b<=6 the central danger intervals intersect in length p/b>=1/42. For b>=7 even with arbitrary shifts, condition on the b-phase in its danger arc: the a-phase visits b uniform lifts, at least floor(b/7) of which lie in its arc (endpoint null sets). Hence pair overlap >=p floor(b/7)/b >=1/91. The union bound for seven events has zero base, but this overlap leaves at least 1/91 of the circle safe. Multiplication by (6/7)^6 exceeds F.

For seven distinct absolute frequencies there must exist a pair whose reduced larger frequency b>=7, so the same argument works with arbitrary translations. Here is the entire tiny exact rational certificate of this last fact. If all reduced pair ratios have numerator and denominator <=6, divide by the smallest frequency. The possible ratios are 1,2,3,4,5,6,3/2,5/2,4/3,5/3,5/4,6/5. Checking the 2048 subsets containing 1 under the same pair restriction gives maximum size six, with only two maximizing subsets: {1,2,3,4,5,6} and {1,2,3,6,3/2,6/5}. Replay:
```python
from fractions import Fraction
from itertools import combinations
R=sorted({Fraction(a,b) for a in range(1,7) for b in range(1,a+1)})
def legal(S):
    return all(max((a/b).numerator,(a/b).denominator)<=6
               for a,b in combinations(S,2))
hits=[(Fraction(1),)+S for k in range(len(R)) for S in combinations(R[1:],k)
      if legal((Fraction(1),)+S)]
m=max(map(len,hits))
assert m==6
assert len([S for S in hits if len(S)==m])==2
```
Independent integer ratio-mask enumeration gave both maximal-size sets above, with 2048 subsets. This is the only finite test in the proof.

## Scope and cross-links

The original chart still has 13 danger events after rank reduction; a Haar bound must separately be transported to a physical short time window with valid error. Rank <=6 remains outside this theorem. It proves no unrestricted lonely runner statement and is not a Lean build.

- [Affine twin/Goldbach wheel equivalence](https://github.com/eliottcassidy2000/math/commit/43a93fe74d3ace490f6269fb8c4e08a91801ed6d): after an affine permutation the local forbidden residues coalesce at a marked divisor. Here the exact restriction of a dependent character to a kernel is the phase lift register, not merely a rank count.
- [Frobenius Gram rank vs integral gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249): a direct-sum rank does not pay a common-quotient loss. We preserve all 13 original constraints, with an explicit charge for each.
- [Sharp zero-loss tournament flip census](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95): exact retention of named old paths, not only a count, determines equality. The extremal zero union bound needs a literal seven-fold covering group.
- Peer bridge: [Littlewood shifted Goldbach wheel flag recovery](https://github.com/eliottcassidy2000/proven-conjectures/commit/2a7338bddcff6e84be3dfc957d358f198969b651) separates prime-period modes rather than assuming a scalar survivor count remembers the divisors. Our fiber charges similarly preserve all inequalities after changing basis; no reduction of their number follows from a rank statement.
