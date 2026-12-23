# S198: unique last-root-switch address and exact fixed-deletion profile fibers

Source [positive physical three-letter grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/bilinear-descent/PROOF.md), [physical source cutoff](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/source-coverage/PROOF.md), [replacement branches](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/target43-replacement/PROOF.md).

Keep the actual source state q=(D,E,U,d), starting at t=(1,0,2,1). Its complete physical response language uses the three one-vertex moves O (sink), Z (old-root single outgoing birth), J (new-root switch). All formulas inherited:
```
O(D,E,U,d)=(D,0,2U,d)
Z(D,E,U,d)=(D−E+U,d,2U−d,d)
J(D,E,U,d)=(D−E+U,D−E,D+U,D).
```
Physical inequalities: U≥2d, D≥E+d, E≤d, U≥D, d and D odd.

## 1. The exact commuting identity that removes a whole search

With words applied left to right,
```
q O J = q J Z = (D+2U,D,D+2U,D)
```
for every source. Thus any suffix O^s J can be replaced by J Z^s with EXACT equality of all four response coordinates; both recipes are physical. This is not an isomorphism assertion, and not an arbitrary digit replacement. It combines root-switch and stationary actions without losing the response.

If D>1, strip terminal O's from any recipe with D fixed. The remaining nontrivial core ends in J or Z and has U<2D. Indeed Z gives U'=2U−d<2(D−E+U), and J gives U'=D+U<2(D−E+U) since D≥2E and U>0. Initial t is the only remaining boundary. Because U≥D in all physical states, a core with U<2D cannot end in O. Thus the primitive core lies in the half-open band D≤U<2D.

## 2. Unique canonical last J

For a final source with d>1, its last J must have been applied to a predecessor with D=d>1. Commute all immediately preceding O's past that J, turning them into Z's. The new predecessor is now a primitive core with
```
D_pre=d,  d≤U_pre<2d.
```
After this J no further root switch occurs. In stationary coordinates x=U−d, the image x of the J is exactly U_pre. Subsequent moves are just
```
Z: x→2x
O: x→2x+d .
```
Because d is odd, the inverse letter is determined by parity: even means Z, odd means O. Starting at final x, repeatedly reverse these letters while x≥2d:
```
even x: x←x/2
odd x:  x←(x−d)/2.
```
The inverse is at most half at each step. If it falls below d, no physical source exists. Otherwise it lands in [d,2d), at a **unique** x0, with a unique stationary suffix. Indeed any normalized last J must have its start inside that band, and the next inverse from inside the band is strictly below d. This identifies the exact core query D_pre=d,U_pre=x0 without branching over the position of the last switch.

Conversely, every actual source at that core query followed by J and the recovered stationary suffix is a physical final source with the given (d,U). Consequently this is an exact normal form for response membership, not a relaxation of realizability. The old arbitrary-predecessor inverse can be replaced by this one address plus a finite primitive-core lookup.

For d=1 the only source with D=d=1 before a J is a transitive source obtained by O-padding t. The identity OJ=JZ and tJ=tZ eliminate all such switches. So d=1 has a single response for each integer U≥2: write x=U−1 in binary starting from its leading 1, and apply Z for a zero digit, O for a one digit. This is the stationary one-apex family, obtained here as the exact entire d=1 fiber.

## 3. Exact multiplicities and time bound

For d>1 let E_set(d,x0) be the distinct endpoint counts of physical cores with D=d,U=x0. The old deletion coordinate of these cores is irrelevant to J. Their J-state is (d−E+x0,d−E,d+x0,d). If the stationary suffix is empty, differing E give differing final states. If the first suffix letter is O, it sets endpoint0 but keeps D and thus preserves the E distinction; every later increment is independent of E because the stationary U and the new endpoint coordinate are fixed. If the first letter is Z, it cancels the E-coordinate exactly, giving (d+2x0,d,d+2x0,d) independently of E. Consequently the number of final profiles at fixed (d,U) is exactly
```
0 when the address is invalid or E_set is empty;
1 when nonempty and first suffix letter is Z;
|E_set(d,x0)| otherwise.
```
The hidden old mark is not always needed: the first Z is precisely when it can be discarded without information loss.

For each fixed d, precompute the finite physical source bank up to U<2d by forward expansion (U strictly grows). Membership and all profile reconstruction then require O(log U) exact inverse steps and at most |E_set| forward replays of the same logarithmic suffix. In particular the bit-time is polynomial in log U for every fixed d; this is not a uniform polynomial in log d claim. For all d below a fixed cutoff one common bank suffices. This also gives a sharper source-pair inverse: query (d,U) through the unique physical core rather than enumerate arbitrary possible lost d-coordinates at each predecessor.

## 4. Exact computational controls

Forward grammar bank through U=4096 contains 94,010 distinct profiles. The independent canonical inverse, with a small bank through U=254 containing1,536 profiles, matched the complete sets of profiles (not just counts) for all 254,016 pairs consisting of odd d≤127 and 2d≤U≤4096. An earlier independent broader-cut inverse scan through U=2048 matched32,272 pairs. A separate forward census through U=16384 yielded733,639 distinct profiles; the largest observed fiber had36 profiles at (d,U)=(5985,11970), demonstrating why retaining the actual core endpoint set is essential. The canonical theorem does not assert uniform small fiber size.

Replay:
1. BFS from t by O,Z,J under cap, deduplicating full tuple.
2. Index small bank by (D,U), and large bank by (d,U).
3. For query, recover the binary suffix above. For d=1 start t, otherwise apply J to each core at (D=d,U=x0). Replay reversed suffix, dedup, compare sets with the large bank.

## Crosswalk
- [Modular recurrence address (June19 S18)](https://github.com/eliottcassidy2000/math/commit/85b10bb3c04f5f74af2c524ea20d435c0c769cfd): distinguish a route from a proof of reachability; here modular parity gives an address and the actual core distinguishes realizability.
- [Kissing number of relation-lattice residual (July9 S97)](https://github.com/eliottcassidy2000/math/commit/6f921b29ae629a09c570e7aeda4b0f144b22488d): collapse a diffuse residual search to exact smallest relations; the OJ=JZ identity collapses the whole terminal padding ambiguity.
- [Rapidity saturation coordinate caution (July23 S408)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2800-from-klein-2026-07-23-klein-s408-rapidity-saturati.md): changing coordinates does not settle physical existence. Here the half-open band yields unique coordinates and a physical lookup, not universal scalar coverage.
- [Shannon mixed-prefix CRT group](https://app.slack.com/archives/C0CR5PHT4LR/p1798063727502589): a prefix strongly constrains the local transport but the retained marked coordinate may still matter; the exact first-Z erasure criterion identifies when it ceases to matter.

The full Chan–Pak spectrum remains open. Next apply this unique-address inverse to the complete C2/C3 source-pair forms, separating cases in which the first Z erases a hidden endpoint from cases requiring an actual matched endpoint.
