# S5948 — exact degenerate mixed-trace fibers and their missing unit digits

Source [level-11 marked elliptic/tournament comparison](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/absolute_shtuka_tournament_elliptic_marks_20261209/README.md) gives 13 relative GL₂ classes and 26 oriented SL₂ classes at 13, using one mixed trace and one square-class bit. This is the regular chart (both offdiagonal entries are units). We classify the entire degenerate prime-power fiber at a distinct-eigenvalue split first operator. Extra digits emerge precisely when both offdiagonals are nonunits, and one higher trace read can repair them.

Related [S5938 punctured Smith precision](https://github.com/eliottcassidy2000/each-problem/commit/0bf0dd2ae1e98537c70d8018eba4de9db11176df), [S5940 joint marked Frobenius](https://github.com/eliottcassidy2000/each-problem/commit/79b2c916cd79c8b6c914a08bce58c9e787888831), [S5942 signed quadratic seam](https://github.com/eliottcassidy2000/each-problem/commit/4b3026bad9ab3283767bc86575f9abfbe707c883). Peer [Weil's mixed Hasse precision](https://github.com/eliottcassidy2000/each-problem/commit/39c149cde7515517d967e0cc75c357a7212b95b4) and [Parmenides's named seam rank](https://github.com/eliottcassidy2000/each-problem/commit/666b7842d037181c3a18cbe9398eb9efe1507b9c) inform the exact missing-direction question.

## 1. Complete classification over R=Z/p^k for odd p

Let A=diag(λ,μ) with λ−μ a unit in R, and fix tr B=T, det B=Q. Write B=[[t,b],[c,T−t]], so
```
bc=D=t(T−t)−Q,
tr AB=μT+(λ−μ)t.
```
The mixed trace recovers t exactly. The ordered distinct eigenvalues of A mean its centralizer is the diagonal torus. For GL₂ conjugacy it scales (b,c) by (u,u^(-1)) for any unit u. For SL₂ it scales by a square unit.

Define i=v_p(b), j=v_p(c) truncated to k, i=k exactly for b=0. If both are nonzero, write b=p^i β,c=p^j γ with β,γ units determined modulo p^(k−i),p^(k−j). The full simultaneous GL₂ classification on the fixed t fiber is
```
(i,j, η = βγ mod p^(k−max(i,j))).
```
The product η is an actual marked unit residue, defined independent of lifts. If b or c=0, retain only the two valuations, with no η.

Proof: valuations and η are invariant under reciprocal scaling. Normalize b to p^i by a unit scaling. Its stabilizer consists of units 1 modulo p^(k−i). These act on the remaining normalized c=p^j βγ and change exactly its higher digits beyond precision min(k−i,k−j). This proves necessity and sufficiency, including when i<j. With a zero entry, scaling the other to its valuation power is enough. In the SL₂ bank, as long as at least one entry nonzero the stabilizer of the pair consists of units congruent to1 modulo p, hence squares by Hensel. Every nonzero GL₂ orbit therefore splits into exactly two SL₂ orbits, distinguished by the square class of the unit part of either named nonzero entry (choose the first nonzero one). The all-zero pair has one orbit. In fact **every word trace** in A,B at this precision depends only on t,D and the fixed scalar polynomials: expand the trace of the matrix product into closed two-state walks. Each walk has the same number of 1→2 and 2→1 transitions, so its off-diagonal contribution is (bc)^j; diagonal factors depend on t,T,λ,μ. If inverse words are used for units A,B, the two-by-two adjugate identities express inverse letters by scalars and A,B. Thus even all word traces cannot distinguish the different η tags at fixed t,D, let alone the SL₂ square bit.

## 2. Exact fiber counts at every prime power

If D≠0 mod p^k has valuation d<k, then i+j=d and η must agree with D/p^d modulo p^(k−d). Its full precision k−max(i,j) is larger by min(i,j), so **for fixed i,j there are exactly p^min(i,j) distinct GL₂ classes**. Summing gives
```
C_GL(d)=Σ_(i=0)^d p^min(i,d−i),     C_SL(d)=2C_GL(d).
```
The regular case d=0 is exactly one GL₂ class, two oriented SL₂ classes, as in the historical mod-13 note.

If D=0 mod p^k, i+j≥k. For nonzero b,c their marked unit η is unrestricted, giving φ(p^(k−max(i,j))) classes per valuation pair. Count ordered pairs with max=m<k as 4m−2k+1, and add the 2k+1 cases with at least one zero entry. Hence
```
C_GL(0-product)=2k+1+Σ_(m=ceil(k/2))^(k−1) (4m−2k+1) φ(p^(k−m)),
C_SL(0-product)=2 C_GL(0-product)−1.
```
The modulo symbol D=0 is distinguished from a nonzero D of valuation d=0. These formulas hold even when B itself is not invertible, though the monodromy application usually has Q a unit.

## 3. How to read the missing digits without adding a new physical matrix word

Assume now both characteristic polynomials are fixed over Z_p, A has distinct eigenvalues reducing separately, and B's characteristic discriminant is a unit (split or nonsplit). If i,j<k, measuring b,c modulo p^k specifies their product modulo p^(k+min(i,j)), since changing b or c by p^k cannot affect a lower product digit. Thus the refined product η can be recovered from **the same mixed trace at min(i,j) extra p-adic digits**, together with the valuations at the original depth. For any integral lift that retains the original characteristic polynomials this statement follows from t(T−t)−Q=bc. When D is nonunit and B discriminant a unit, T−2t is a unit, so the t-equation is Hensel-solvable for any compatible lifted b,c: no extra digits have been invented by an impossible matrix. If D is a unit there are no extra digits needed. With both b,c nonzero, and min(i,j)>0, the last extra digit is actually necessary in the worst case: vary the last free digit of η (p≥3, even at unit precision1 there is more than one value). The refined product and hence the GL₂ class changes, while the determinant constraint and a one-digit-short mixed trace remain the same; Hensel gives actual lifts. For zero entries there is no additional η at the original depth.

Examples on the very same level-11 characteristic polynomials:

* At p=13 the A-polynomial is distinct split and B remains irreducible. All D(t) units; there are exactly 13^k GL₂ and 2·13^k SL₂ relative classes at every depth, with one mixed trace and one square bit.
* At p=5 the A-polynomial x²+2x+2 is distinct split, and B-polynomial x²+x+3 is also distinct split. At k=3, t=8, D=−75≡50 mod125 has valuation2. The complete fiber has **7 GL₂ and 14 SL₂ classes**. Five of the GL₂ classes occur with i=j=1: b=5,c=10+25j, j=0,...,4, B diagonal (8,−9) mod125. Their normalized products η=2+5j mod25 are distinct although all traces agree (including all word traces when comparing within a fixed GL₂ class; the mixed trace and both characteristic polynomials agree across all five). A lift of t modulo625 distinguishes them: t=8+125e, e≡2(j+1) mod5 from derivative −17. This is a one-further-digit receiver; the one old oriented bit alone cannot replace it. These are feasible relative matrix frames with the cited polynomials, not a claim that every pair is realized by actual elliptic Frobenius choices.

## 4. Exact replay

Enumerated all b,c modulo p^k for p=3,5,7,13, k=1,2,3 with p^k≤400. Marked every actual orbit under all unit scalings and square scalings, checked that each invariant tuple appeared on exactly one orbit, and compared all counts for every product D to the formulas:
```
165923 raw pairs, 775 product fibers,
1049 GL₂ orbits, 2087 SL₂ orbits.
```
All pass. For reproducibility: iterate over each pair not yet seen, mark (ub,u^(-1)c) for all units (or their squares), compute its key (i,j,η) plus squareclass where needed, and count in the product bucket. Division of each nonzero entry by its exact valuation power gives the unit part before the final residue reduction. The proof is independent of the finite control.

The actual singular carry in a common relative Frobenius frame is now an explicit two-valuation plus shared unit register; for the split regular B it can be paid by a deeper observation of the same trace, rather than demanding a new physical operation. This is a finite and integral reconstruction theorem, not an absolute-shtuka realization or proof of a global height inequality.
