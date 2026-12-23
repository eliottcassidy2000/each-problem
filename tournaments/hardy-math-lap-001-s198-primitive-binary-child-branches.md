# Archive rotation 1/367 · S198 — complete no-J precursor grammar for physical binary children

Source snapshot [math 7aa86d85](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470), [S198 guide](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S198.md), [actual target replacement](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/target43-replacement/PROOF.md), [primitive branching barrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/primitive-branching-barrier/PROOF.md). Status: **proved restricted transfer**; general odd Hamilton-path count coverage remains open.

## Exact precursor classification

Use the inherited physical source profile q=(D,E,U,d), seed t=(1,0,2,1), and source moves
```
O(q)=(D,0,2U,d)
Z(q)=(D-E+U,d,2U-d,d)
J(q)=(D-E+U,D-E,D+U,D).
```
Set f=U−D+E−d, the nonnegative excess coordinate. A prefix containing only O,Z preserves d=1; Z preserves f, and O sends f to a+2f+e+2p in the positive coordinates of the primitive branching audit, where e+p=1. The first O following Z^a gives f=2 when a=0 or 1 and f=2^a for a≥1. A second O raises f≥5. Consequently the **complete** no-J precursor language with f=3d±1 is
```
(O | ZO | ZZO) Z*
```
The first two have defect −1, the third +1. (No O means f=0.) This is a language classification on the physical grammar, not on all possible rooted profiles.

Indeed for a general prefix x, applying Z then J,O,Z gives the new response defect 3D−4E−2U=f(x)−3d(x). This follows by substitution in the actual moves; the tail J,O,Z alone has response U−D−3E. Hence a suitable prefix followed by Z J O Z physically realizes the corresponding binary child by the audited replacement construction.

## A new displayed progression, and a coincidence

For a=0,1,2 and k≥1 take q=t Z^a O Z^k J O Z, r=2^(k−1). The audited parent N(t,Oq)=3D+12U−2d and child M(b,q)=9D−4E+22U−4d give:

| a | actual q | parent | child |
|---|---|---|---|
|0|(36r−1,6r−1,42r+1,6r−1)|600r+11|1200r+21|
|1|(60r−1,10r−1,70r+1,10r−1)|1000r+11|2000r+21|
|2|(108r−7,18r−3,126r−5,18r−3)|1800r−75|3600r−149|

The middle progression is an additional negative branch, not contained in the first: 600·2^j=1000·2^k is impossible. The third physically different precursor has the same profile as the original audited positive family. Each is primitive: D−6E and U−7E are (5,8), (5,8), (11,16) respectively. This gives a named-word collision, not an unmarked tournament isomorphism.

All 65,535 O/Z words of lengths 0–15 classified exactly; all 240 parametrized cases (three choices, k=1..80) checked using arbitrary integers. Identities above establish all k, not merely finite cases. No assertion that these exponentially sparse parents exhaust the odd counts.

## Supporting repository use and next route

- [Abstract structures atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md): marked Hamilton spine, source read and lost unmarked structure.
- [Numerology 43](https://github.com/eliottcassidy2000/numerology/blob/main/43/README.md) already cross-indexes S198 target 43, 85/87 rebasing and 43# CRT guard; no duplicate number entry needed.
- [Translations: additive seam](https://github.com/eliottcassidy2000/translations/blob/main/tournaments/additive-seam-affine-join-to-quotient-translation.md): rebase has to preserve the physical carrier, not just output residue.

The next question is to classify prefixes with at least one J whose f=3d±1 fibers produce *different* parent progressions, then test whether unions improve exact source coverage rather than merely modulus coverage. The S198 primitive obstruction to finite universal extension menus remains intact. Source math remains historical; this note is filed under the new each-problem workflow.

Rotation position 213 (zero based), next 214 / S199; manifest `research-index/hardy-math-archive-rotation-manifest-20261223.json`.
