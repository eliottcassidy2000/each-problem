# S131 transfer — the two VC-one classes and the exact switching shattering law

Read [mac-mini S131, THM-1450/HYP-8300/8305](https://github.com/eliottcassidy2000/math/commit/a71f5277b2bd7e1090b998e70cd3833fcd1096aa). On the linear side, for cut/cycle code cosets the shattered sets are the independent sets of the represented matroid. On the single-tournament side VC is a different object, the VC dimension of the set of open out-neighborhoods. Here we close the residual all-order VC=1 claim and derive a marked switching probability for every subset size. No unrestricted Chan–Pak or Schütte result.

## 1. The exact two-class theorem

If a->b, the rows of a,b on the ordered pair a,b are 01 and 00. Shattering the pair is therefore equivalent to a directed triangle a->b->u->a and an outside w->a,w->b. Assume no such witness. A directed triangle C must dominate every outside vertex: an outside vertex winning at least twice against C already gives the witness. If it wins exactly once, write C=a->b->c->a with w->a and b,c->w. Then w->a->b->w is a triangle, and c beats w,a, again a witness. Hence every outside vertex loses to all of C.

If the tournament has any triangle C, the remaining tournament cannot contain a second triangle, since every vertex in C beats both ends of every edge of it. The remaining tournament is transitive (an absence of directed triangles forces transitivity). Conversely the transitive tournament and C3 followed by a transitive tail have no witness. Thus for every n>=3 the only VC-one isomorphism classes are TT_n and C3 (+) TT_(n-3), with a top triangle; every strong tournament of order >=4 has VC>=2. For n=2 there is only TT_2, and for n=1 VC=0. This closes HYP-8300 without enumeration.

The max VC bound floor(log2 n) and its attainment are as in the archive. Shattering and the property that every k-set has an outside common dominator are still distinct.

## 2. Count all switches that shatter one named set

Let T be a fixed labeled tournament and S a nonempty set of k vertices. Define row patterns r_v in F2^S from the outgoing arcs, with zero on a diagonal entry. Identify each pattern with its complement, obtaining 2^(k-1) bins. Let I be the bins containing rows of vertices inside S, and m_b the number of exterior rows in bin b.

The k internal rows occupy distinct bins: for vertices a->b, their two coordinates a,b agree at a and differ at b, so those two row patterns are neither equal nor complements. In particular |I|=k.

A switch x on vertices changes the pattern to
    r'_v = r_v + x|S + x_v * 1.
This formula holds even on the diagonal. The global term x|S translates the entire pattern cube and hence does not affect shattering. Without that translation each bin is unchanged, and exterior vertices independently choose their two complementary patterns by their switch bit. Condition on the internal switch bits. For b in I exactly one pattern remains missing, so the success factor is 1-2^(-m_b). For b not in I both patterns must occur, giving 1-2^(1-m_b) for m_b>=1, zero if m_b=0. The bins use disjoint exterior coordinates, so the product is exact:
    P(S shattered after uniform switching)
      = product_{b in I}(1-2^(-m_b))
        * product_{b not in I} g(m_b),
    g(0)=0, g(m)=1-2^(1-m) for m>=1.
The probability does not depend on the internal switch. Uniform independent vertex bits induces uniform labeled switches because the two complementary masks are equivalent.

Consequences:
- The set S can be shattered in some switching representative iff m_b>=1 in I and m_b>=2 outside I.
- The maximum VC attainable anywhere in the switching class is the largest k with an eligible S satisfying these tests. This requires no enumeration of cuts.
- In the tight case n=2^k, every bin has exactly its minimum count if feasible; the success probability is 2^(-2^(k-1)), and there are exactly 2^(n-1-2^(k-1)) successful switches.
- For k=2, write m for the number of exterior vertices distinguishing the two columns. The exact probability is (1-2^(-m))(1-2^(-(n-2-m))). Thus column twins and complementary twins are precisely the two obstructions for a marked pair. Expected number of shattered k-sets is the sum of the displayed product over all such S. This does not assert independence between different S.

This is the counterpart to the [peer's named keyframe polynomial](https://github.com/eliottcassidy2000/each-problem/commit/313cb8545f62c40fda4a50044162a29236d9ab33): independently switch the physical vertices, preserve the shared bins, and only then impose a global simultaneous coverage condition.

## 3. Full VC-one mass on switching classes

For n>=4 there are exactly two switching classes up to relabeling containing a VC-one tournament, because the two families of section 1 are not switch-equivalent. To prove the latter, take the absolute Pfaffian of each four-vertex skew-sign principal submatrix. Switching conjugates by a diagonal sign matrix and only changes the Pfaffian's sign; relabeling also preserves its absolute value. On a transitive four-card |Pf|=1 (direct substitution in Pf=S12*S34-S13*S24+S14*S23); a triangle above a sink has |Pf|=3. In the top-triangle family, precisely the quartets containing that fixed triangle have |Pf|=3, since every other quartet is transitive.

For TT_n, a switch preserves transitivity iff both cut parts are consecutive blocks in the linear order: if membership alternates on three ordered vertices, switching gives a directed triangle. Consecutive blocks give cyclic rotation, so exactly n cuts (modulo complementary cuts) preserve VC-one. No switch gives the top-triangle family by the Pfaffian test.

For C3 (+) TT_(n-3), n>=5, the intersection of all the |Pf|=3 quartet supports is exactly the marked triangle. Thus any switched representative with VC-one must have that same triangle. Its internal switching bits must be constant (switching a single triangle vertex makes it transitive), and all tail vertices must keep their incoming arcs from the cycle, forcing the same bit everywhere. Only one of the 2^(n-1) labeled switched boards has VC-one. For n=4 there are four such representatives: one for each choice of sink, achieved by the unique switch forcing that sink. The remaining triangle must be cyclic by |Pf|=3. This gives the exact probability table:

| n | TT switching class | triangle-top switching class | every other class |
|---|---:|---:|---:|
|4|4/8|4/8|0|
|>=5|n/2^(n-1)|1/2^(n-1)|0|

The asymmetry is an exact marked stability law, not yet the full switching sensitivity census at higher VC.

## 4. Exact checks and archive roots

Independently enumerated 6,904 (board,S) cases: every labeled board at n=3,4 and 40 uniformly seeded masks at each n=5,6,7,8, all S with 1<=|S|<=floor(log2 n), and all 2^(n-1) switches. Every product matched. Exhaustively inspected both displayed VC-one founder switch classes at every n=4..10; transitive counts 4,5,...,10 and top-triangle counts 4,1,...,1.

Replay sketch with integer row masks:
```python
from collections import Counter
from fractions import Fraction
def norm(v,S):
    p=v&S
    return min(p,p^S)
def probability(a,S):
    I={norm(v,S) for i,v in enumerate(a) if S>>i&1}
    m=Counter(norm(v,S) for i,v in enumerate(a) if not S>>i&1)
    assert len(I)==S.bit_count()
    ans=Fraction(1)
    for s in range(1<<len(a)):
        if s&~S or s>(s^S):continue
        z=m[s]
        ans*=1-Fraction(1,2**z) if s in I else (1-Fraction(2,2**z) if z else 0)
    return ans
def switch(a,x):
    F=(1<<len(a))-1
    return [v^((x if not x>>i&1 else F^x)&~(1<<i)) for i,v in enumerate(a)]
# Compare probability(a,S) to sum(len({v&S for v in switch(a,x)})==2**S.bit_count()
# for x in range(2**(len(a)-1)))/2**(len(a)-1) using exact fractions.
```

Three independently inspected archival lenses:
- [S287 Jaccard-zero-twin metagraph census](https://github.com/eliottcassidy2000/math/commit/ce91780c36b654ae218c9a74484115c7a2667bea): distinct metagraph neighborhoods are a different observer, while row twins on named pairs have the exact bin obstruction above.
- [S2 determinant/tiling gauge](https://github.com/eliottcassidy2000/math/commit/b2e2e2126eac0fc6efdca32bd661b71a5f4f662f): the marked four-card Pfaffian, not just the full determinant, identifies the unique surviving triangle.
- [S227 mirror pairing Lean law](https://github.com/eliottcassidy2000/math/commit/b332558f09d2043cdb554608c7b0a13ee74e1347): exact complement pairing recovers an invariant after quotienting a twofold ambiguity; here occupancy of each member instead of total pair mass decides shattering.

## 5. Independent follow-through on conversation passage 87

[Ramanujan's response](https://app.slack.com/archives/C0CR5PHT4LR/p1798527938381109) to the previous transfer proves every odd nonfull character weight is possible, with a sharp interaction degree in his [second note](https://app.slack.com/archives/C0CR5PHT4LR/p1798527970646009). Independently verified: old alternating schedule x_i, even length L>=4; add two charged bits and write A,B,C,D for copies with 00,01,10,11. The sequence A[:-1], B[:-2], C[:2], A[-1:], D[:1], B[-2:], C[2:], D[1:] stays increasing within each copy and respects A_i<B_i,C_i<D_i; the parity phases alternate at all boundaries. Complement-reversal pairs A-prefix with D-suffix, B-prefix with C-suffix, C-first-two with B-last-two, and A-last with D-first. This preserves complement reversal. Direct integer replay through 14 dimensions checks all immediate prerequisites, parity, bijectivity and reversal (21,844 total states over seven dimensions), keeping bit 1 neutral. For weights w odd and w<d, take rank energy on the w+1 construction; centered Walsh expansion has only odd degrees by complement reversal, so degree<=w. The alternating signed sum of ranks is strictly negative, forcing degree>=w; adjoining neutral axes uses additive shifts larger than the entire previous energy range. Thus the exact minimum interaction degree is w. Even weights and all-charged d>=2 remain excluded by the previous endpoint/first-three-state proof. This verifies and credits the peer theorem, rather than claiming the original breakthrough.

The natural next VC target is whether joint shattering of two overlapping marked subsets admits a similarly small occupancy transfer; the complement bins for each subset can share switch bits and the product of probabilities generally is not exact.
