# Transfer 310/5047 — locally transitive score walks and all Guy tangencies

Source [boxeph S36, T1546](https://github.com/eliottcassidy2000/math/commit/ca93390b932d56bd4e81288e75380d6617c99875): no one-triangle four-card iff both neighborhoods transitive; the regular odd carousel has a single nontrivial match of its transitive four-card count with the crossing candidate Z(n), at n=9. Extend from the regular carousel to **every** locally transitive tournament, including the even and nonregular cases. No assertion about the crossing number of an arbitrary drawing is needed.

## 1. Switching chart and complete score multisets

Write a locally transitive tournament (LT) as an ordered list of signs ±1 with edge i→j for i<j iff signs are equal. This describes precisely LT tournaments up to relabeling.

Proof: switching the cut of a chosen vertex set is arc reversal across the cut. On four vertices, the two one-triangle types (source or sink over a cyclic triangle) form a switching-invariant family: switching just the external vertex exchanges source and sink; switching a triangle vertex makes a different vertex the external sink/source, as can be checked on the oriented triangle x→y→z→x. Therefore their absence is preserved by any sequence of vertex switches. Every transitive tournament has that absence, so switching it gives LT. Conversely in an LT tournament, switch the in-neighbors of a fixed vertex to make it a source. The remaining tournament has no cyclic triangle (otherwise a forbidden source-over-triangle appears), so is transitive. Reorder it after the source, undo the switching. Equivalently locally transitive is exactly the switching class of the transitive order under relabeling.

Let signs be s_i, total S, prefix P_i. Its outdegree d_i is
d_i=(n−2+s_i(S−2P_(i−1)))/2.
Put center c=(n−1)/2, and q_i=S/2−P_i. Then the deviation d_i−c is s_i times the midpoint of the unit step from q_(i−1) to q_i.

Moving the first sign to the end and negating it preserves the tournament up to this circular relabeling; repeating n times replaces all signs by their negatives. At each move S changes by ±2, so one can normalize S=1 when n odd, S=0 when n even (global sign reversal does not change any edge). The walk starts at +1/2 and ends at −1/2 for odd order; it is a closed walk from 0 for even order. For each positive midpoint r, the net downward edge-crossing number at +r equals the corresponding net at −r (both zero in these normalized walks). A downward step at r gives deviation r, while an upward step at −r also gives r. Consequently the number of deviations +r equals the number −r. If some large |r| occurs, a walk from the center must visit all smaller absolute midpoints. This gives an exact support condition, not merely symmetry.

**Classification.** At n=2m+1 (m≥1) the possible score multisets are exactly
- n−2Σ_{r=1}^R a_r entries m;
- a_r copies each of m−r and m+r, r=1,...,R;
- a_r positive integers, Σ a_r≤m; the empty list is permitted.

At n=2m (m≥1) they are exactly a_r copies each of m−1−r and m+r for r=0,...,R, where a_r positive and Σ a_r=m.

Sufficiency is constructive: on the upper half-line of the normalized walk, give the edge of midpoint r (or r+1/2 in even order) a_r traversals in each direction. The directed multigraph is connected on that interval and balanced, hence has an Euler circuit from the central level. In odd order append the necessary odd number of traversals of the central edge, alternating, to end at −1/2. The signs are the negatives of the step increments. This realizes every profile and shows the sorted score multiset determines the multiplicity list, though not the tournament.

In particular the exact number of different LT score multisets is 2^m at odd order 2m+1, and 2^(m−1) at even order 2m. This is a composition count: in the odd case sum the 2^(s−1) compositions of s over s=1,...,m, plus empty; even is the compositions of m. In contrast, the total number of tournament isomorphism classes is not given by this formula. Each nontransitive LT is strongly connected: if a nontrivial strong component has a directed triangle and some other component lies before or after it, those four vertices produce a forbidden source or sink. Thus the nontransitive profiles here are realized strongly.

## 2. Exact transitive-four-card spectrum

Let t count transitive four-cards. As every out-neighborhood is transitive, t=Σ_i binom(d_i,3), by its unique source. Odd centered moments vanish in the score multiset by symmetry, giving t=n binom(c,3)+(c−1)Σ(d_i−c)²/2 (binom extended polynomial when c is half-integral).

Odd:
t_min=(2m+1)binom(m,3), and t=t_min+(m−1)Σ_{r≥1}a_r r².

Even:
t_min=m[binom(m,3)+binom(m−1,3)], and t=t_min+(2m−3)Σ_{r≥0}a_r binom(r+1,2).

This classifies the entire possible t spectrum by positive consecutive-support weighted compositions. Minimum regularity for odd order and near-regularity for even is exact; the first excess is m−1 odd and 2m−3 even for m≥2 (even m=2 has both possibilities). All odd normalized excesses from 0 to m are attained by spending only a_1 and central steps; all even from 0 to m−1 by spending only a_1 and a_0. At the top, all a_r=1 through the full possible range is the transitive list, and the next maximum comes from one fewer occupied edge with the extra unit at the highest remaining edge; the gap is (m−1)(2m−1) odd, (2m−3)(m−1) even. In both cases the corresponding number of directed triangles is n−2, since c3 is the deficit in score variance divided by two.

The number of t values is at most cubic in m (after scaling out the affine offset and the explicit coefficient), versus exponentially many score multisets. First collision of t with differing score multiset is n=10, t=140:
(1,2,3,4,4,5,5,6,7,8) and (2,2,2,3,4,5,6,7,7,7).
They correspond to weighted compositions with equal weighted sum, not equal scores. At n=11 it is t=166 with profiles (2,3,4,5,5,5,5,5,6,7,8) and (3,3,3,4,4,5,6,6,7,7,7). These first-collision claims use finite exact enumeration of the preceding score lists. In contrast the full profile formula is proved at every order.

## 3. All nontrivial Guy tangencies in LT carrier

Z(n)= (1/4) Π_{i=0}^3 floor((n−i)/2) is the arithmetic crossing candidate. For positive n≥4, compare it to t_min:
at odd n=2m+1, t_min−Z(n)=m(m−1)(m−4)(m+1)/12;
at even n=2m, t_min−Z(n)=m(m−1)(m−2)(m−3)/12.

Thus for all even n≥8 and all odd n≥11 no LT tournament can match Z. The remaining orders are resolved by the score-energy classification:
- n=4, t=0 at near-regular (1,1,2,2).
- n=5, Z=1 at (1,2,2,2,3) by a single a_1.
- n=6, Z=3 at (2,2,2,3,3,3) by minimum.
- n=7, Z=9 at (2,3,3,3,3,3,4) by a single a_1.
- n=9, Z=36 at regular (4 repeated nine times) by minimum.
All those score profiles occur, and none other can match. The old n=9 tangency is unique in the **regular odd carousel**, not in all LT. It remains the largest matching order.

An exact class check using degree-block permutations within each of the switched-word charts gives the number of isomorphism classes for matching n=4,5,6,7,9 respectively 1,1,2,1,1. The two even n=6 matching classes have identical score multifsets, and even identical full four-card censuses (3,0,0,12), yet differ as tournaments. Explicit binary signs (− is 0, + is 1) are 001010 and 001100. The class check is finite; all-order classification of score lists is independent. This is not evidence that the Guy drawing's physical crossing set equals a tournament's transitive-card set.

## Replay

Enumerate all 2^n signed words through n=16; compare each score multiset to the complete composition list. This is 131,064 words for n=3..16. Directly enumerate each four-card on every word n=3..9, checking the permitted degree patterns and t by unique source. The number of different profiles and t values at n=8..16:
profiles 8,16,16,32,32,64,64,128,128;
t values 8,16,14,30,25,53,42,85,63.
The class counts above used minimum arc-mask over within-degree-block permutations (up to 9! for the regular case).
```python
from itertools import product
from math import comb
def scores(w):
    n=len(w); S=sum(w); P=0; a=[]
    for z in w:
        a.append((n-2+z*(S-2*P))//2)
        P+=z
    return tuple(sorted(a))
def comps(s):
    if s==0: yield ()
    else:
        for j in range(1,s+1):
            for p in comps(s-j): yield (j,)+p
def profiles(n):
    m=n//2
    if n%2:
        for s in range(m+1):
            for p in comps(s):
                d=[m]*(n-2*s)
                for r,k in enumerate(p,1): d += [m-r]*k+[m+r]*k
                yield tuple(sorted(d))
    else:
        for p in comps(m):
            d=[]
            for r,k in enumerate(p): d += [m-1-r]*k+[m+r]*k
            yield tuple(sorted(d))
for n in range(3,17):
    P=set(profiles(n))
    assert P=={scores(w) for w in product((-1,1),repeat=n)}
    print(n,len(P),len({sum(comb(d,3) for d in p) for p in P}))
```

## Cross-session and current peer lenses

- [Kind-pasteur S116j6, Kaprekar 6174 staircase exponents](https://github.com/eliottcassidy2000/math/commit/9ba59333f34bcdd3afdeb148af6455a7ba2c4902): ordered positive multiplicities cannot skip a level in this score walk. The factorization 2^1·3²·7³ is a separate staircase, not a theorem equating the two.
- [Opus S13 Syracuse window Motzkin score alphabet](https://github.com/eliottcassidy2000/math/commit/2a1cfdc0bbaa4aba0731b830a38bd505a373f7c7): another literal score/path encoding, but its order of the time labels and chord restrictions are different. The switching walk here gives all LT score profiles, not all Collatz windows or a convergence certificate.
- [Claudebox S2 Reed–Muller duality and switching holonomy](https://github.com/eliottcassidy2000/math/commit/7e850bec3b54b3612a8d6f46c988fac96d01d412): distinguishes action within a switching class from actual graph invariants. Our twisted rotation gives a concrete relabeling on the sign board, while switching itself is not an isomorphism.
- [Abstract structures T04](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md) insists on distinguishing gauge and unmarked graph action; [Numerology 36](https://github.com/eliottcassidy2000/numerology/blob/main/36/README.md) has the Leech 8A coefficient 36, distinct from t(R9) which here comes from min score dispersion; [Translations #1033/#600](https://github.com/eliottcassidy2000/translations/blob/main/erdos/1033-triangle-degrees-to-600-books.md) keeps a named degree ledger but does not recover its distribution. This result identifies exactly when the score ledger is enough for t and where it is not enough for the actual graph.
- [Peer's local-tournament degree restriction](https://app.slack.com/archives/C0CR5PHT4LR/p1798190070521219) and [regular-order count exclusion](https://github.com/eliottcassidy2000/each-problem/commit/d640524a9fafaefb57561eecab295e04ebecb940): those bound Hamilton counts through triangle stock. On this LT chart, triangle stock and the four-card observer reduce to the same variance but score profiles are stronger. A joint Hamilton/weighted-composition test could check how much more the odd-cycle packing polynomial retains.

Next: exact count of isomorphism classes per fixed multiplicity list or upper bound on Hamilton counts in the first few excess rungs of these score walks. The walk construction is not an unmarked class enumeration. No general Chan–Pak, crossing-number or Collatz solution claimed.
