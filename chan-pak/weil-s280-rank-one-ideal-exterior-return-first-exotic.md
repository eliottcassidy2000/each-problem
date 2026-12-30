# S280 / transfer 650 — exact rank-one reset criterion and first exceptional normalized words

Stable source S246, Nov10, chronological index5297 (650 of 5415 continuous), frozen pin 7aa86d85a019c1b5744e217af7c38e608234b470. Read [THM-5120](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5120-lawful-rank-one-reset-transport-and-prime-word-avoidance.md), [5121](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5121-bounded-deletion-binary-shadow-and-physical-ratio-control.md), [5122](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5122-shared-core-exchange-intervals-and-negative-inertia-capacity.md) and [5123](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5123-common-gap-flag-and-periodic-apex-jordan-bounds.md). The inherited physical O/Z/J matrices act chronologically by
O(D,E,U,d)=(D,0,2U,d);
Z(D,E,U,d)=(D-E+U,d,2U-d,d);
J(D,E,U,d)=(D-E+U,D-E,D+U,D).
The source proved OJ=JZ, a simple rank-one reset family and its four shortest words. We reduce the entire rank-one ideal to a two-dimensional exterior test, and exhibit the first words genuinely outside that family up to the source's substitutions. This is exact algebra in a physical construction grammar, not unrestricted prime-word coverage or Collatz convergence.

## Normal form and rank criterion

Rewrite JZ to OJ. Each rewrite decreases the number of Z letters, so it terminates. The left side JZ has no self-overlap and disjoint reductions commute, hence local confluence and unique normal form (or apply elementary induction on number of Z to prove confluence). Therefore equality under these substitutions is exactly equality of normal forms. The matrices agree throughout.

All three letter matrices have rank 3. Their kernel lines are respectively span(e_E), span(e_D+e_E), span(e_d). Their images are the hyperplanes E=0, E=d, D-E-U+d=0 respectively. The only ordered adjacent letter pairs for which the second kernel belongs to the first image are OJ and JZ, checked by substitution. Thus in a normal word without JZ, rank can decrease after the first letter only at the end of an OJ occurrence. The full OJ matrix sends x to
(D+2U,D,D+2U,D),
with image the fixed plane V={(h,e,h,e)}. The first OJ in a word has rank exactly 2 (previous rank3, one dimensional kernel intersection); every subsequent OJ has rank either 2, with image exactly V, or 1. The rank cannot become 0, since each word has positive count on a physical seed.

For any intervening word W, act on a=(1,0,1,0), b=(0,1,0,1), and let q(W)=D(Wa)U(Wb)-U(Wa)D(Wb). The exact criterion is:

A nonempty normalized word has rank1 iff some pair of **consecutive** OJ occurrences has intervening W with q(W)=0. In particular that W has no OJ or JZ substring and cannot start with Z (the preceding letter is J). No full 4×4 rank search is needed. Proof: starting from V, between OJ tags no rank can decrease by the kernel/hyperplane test. At the next tag, OJ depends exactly on (D,U), and the determinant of these two reads on the current plane is q(W). If nonzero the plane resets to V, so the test repeats independently. Necessity and sufficiency follow by induction; once rank1, all later words retain rank1.

## First irreducible new resets (length 14)

The source simple family (OJ or JZ) Z^m O^k J, m>=0,k>=1, normalizes to O^(m+1) J O^k J. If such a factor occurs in any equivalent word, normalization preserves some substring OJ O^j OJ for j>=0: normalization of the factor is possible first, surrounding reductions cannot alter its leading O or the internal J followed by O, and trailing Z only inserts extra O's before the last J. Conversely such a factor is an original simple-family reset. In the consecutive-pair criterion this amounts exactly to W=O^j, whose q is zero.

Enumeration of all allowed W of lengths 0..10 (no OJ, JZ or initial Z) gives the numbers of candidates:
1,2,4,9,21,49,114,265,616,1432,3329.
For lengths <=9, q=0 only for the all-O word. At length10 there are exactly two other zero words
W1=OZJJJOZZJJ, W2=JJOOZJJJOZ.
The corresponding first new normalized reset words are
r1=OJ W1 OJ = OJOZJJJOZZJJOJ;
r2=OJ W2 OJ = OJJJOOZJJJOZOJ.
Both have length14 and no simple-family factor modulo the rewrite. No shorter exceptional reset is possible by the criterion. Direct 4-column replay gives exact rank-one matrices
r1: (25,7,25,7)^T (55,0,138,0)
r2: (193,55,193,55)^T (7,0,18,0).
The physical seed t=(1,0,2,1) gives H=8275 and 8299 respectively, as required by the factorization. The primitive post-reset vectors are integer vectors in the positive cone; we **do not claim** they are themselves reachable physical seeds (unlike the source's simple reset). But every continuation from either rank-one state has count divisible by 55D+138U or 7D+18U for its actual prefix. The integer residual vector starts with D>=25,U>=d,E<=d; these inequalities ensure every subsequent D stays positive and nondecreasing and U>=d,E<=d are preserved. Thus the other factor is always >1 as well. Prime-count words in the physical grammar exclude these two factors and all their equivalents under JZ↔OJ, beyond the inherited forbidden language.

A separate 13-letter middle J^13 gives q=0 exactly and new reset OJ J^13 OJ, with matrix (159,47,159,47)^T(47,0,112,0). For lengths 11,12,13 the exceptional middle-word counts are 2,6,11 respectively. The full zero set of q(W) remains a genuine infinite arithmetic language problem; the criterion is complete but not a finite-language classification.

## Exact replay

```
step(v,c): apply the three displayed integer maps
level=[("",a,b)]
for n=0..13:
    print(n,len(level),[w for (w,u,v) in level if u.D*v.U-u.U*v.D==0 and w != O^n])
    next=[]
    for (w,u,v) in level:
        for c in O,Z,J:
            if w=="" and c==Z: continue
            if last(w)+c in {OJ,JZ}: continue
            next.append((w+c,step(u,c),step(v,c)))
    level=next
```
(The empty word has no last letter.) Independently multiply the four standard basis columns for each displayed reset.

Three older mechanisms: [Kummer lifetime ledger](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33) distinguishes persistent and transient marks; [hidden-cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05) names the lost exterior direction; [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) cautions against inferring a full language from a finite register check. The peer's [golden all-radix cut formula](https://github.com/eliottcassidy2000/proven-conjectures/commit/55053b0e30db1a4637cdfe1851fd346435594212) gives another exact finite-control problem where canonical arithmetic coordinates, not visible labels alone, determine a return.

The next task is to bound or characterize q-zero middle words (especially J-only zero times; already J^13 is nontrivial), and then determine whether the enlarged forbidden language really reduces the prime-word grammar's attainable integer density.
