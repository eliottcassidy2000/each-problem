# Eight physical look-aheads after the first resolved coast threshold

Use the [first coast-count split](https://github.com/eliottcassidy2000/each-problem/commit/a2bf39d50fe312c0088f708e8fd3f1d8dd79281a) notation: C≥1, b=b(C), N=3b+C+2, bare ballot and no 111. At horizon N+s for 0≤s≤7 let d=floor(s/3), p=s mod 3. The full list of words with at least C resolved marks is
```
(110)^(b+j) 0^C 10 (110)^(d−j) 1^p,       0≤j≤d.
```
In particular there is one unique odd-bit lift at N+1 and then one more at N+2. At least one translated copy of the original first-hit interval persists under each of these two extensions. The interval can grow even though its relative mass need not stay constant.

## Why the list is complete

Write the completed word as Z empty, A single-odd, B double-odd tokens and 0–2 trailing ones. A≥2 when Z=C costs an additional two bits and at least two more double blocks, since ln(4/3)/ln(9/8)>2. Z≥C+1 costs at least ten extra steps by the first-horizon proof. Thus in the stated range Z=C,A=1, with all empty tokens immediately before the singleton. The total completed B count is b+d and the checkout ballot requires at least b before it. The remaining p odd bits are legal and create no completed coast. At s=1,2 only j=0 is possible. The finer ballot bank lies in the full inverse image of the previous bank; no new fine residue can enter the copy of the preceding bare-ballot gap ending at the rejecting lift. For this reason the entire corresponding copy of the old floor interval still splits.

## The exact first branch not made by merely moving the original checkout

Put R=ln(9/8), U=ln(4/3), and ε=bR−C ln2−U in [0,R). At s=8 the same one-checkout list still applies; additional two-checkout words occur iff ε≥U−2R. In that case they have form
```
(110)^i 0^u 10 (110)^(b+2−i) 0^(C−u) 10,
0≤u≤C,                  b(u)≤i≤b+2,
```
with b(0)=ceil(U/R). There are Σ_(u=0)^C (b+3−b(u)) of them. These conditions come from the ballot at the two checkouts; intermediate zeros and odd prefixes cannot impose a stricter bound. Three checkouts require at least four added double blocks and four extra bits. The alternative Z≥C+1 still cannot arrive. Thus the first branching decision beyond the forced window is a genuine irrational phase cutoff: the two-checkout branch is present for a natural-density 3−U/R of thresholds C, since ln2/R is irrational (any rational equality would equate incompatible powers of 2 and 3) and the associated circle rotation is equidistributed.

## Exact absolute floor masses

Residue recursion from the first-split note; for every rejected residue use its preceding *unrestricted* circular gap and sum. The columns below give the numerator relative to 2^(N+s), not uniform cylinder frequencies.

| C | s=0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 8912896 | 8912896 | 37748736 | 71303168 | 192259072 | 272737280 | 344835072 | 523887616 |
| 2 | 73086541824 | 73086541824 | 73086541824 | 3064531263488 | 3064531263488 | 3064531263488 | 6774078578688 | 6774078578688 |
| 3 | 5355612712738816 | 5355612712738816 | 6661921647108096 | 12583629777870848 | 12583629777870848 | 12583629777870848 | 43626664913346560 | 107657734947938304 |

The one- and double-coast rows retain exactly the previous absolute width at the first added bit, as does the triple row. At the second bit the triple row matches the [independent N70 gap replay](https://github.com/eliottcassidy2000/each-problem/commit/8e279f5ceffce87136cbc5014811f73ed211baff); its width grows while the normalized mass falls. These are the high-floor ballot cylinders, not a convergence or escape result.

Three archive lenses: [all-Pascal-phase min-plus](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/research/shannon-gilbreath-all-pascal-phase-minplus-32-step-rectangles.md) separates successive lifts from projection, [widened aperture frontier](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/research/collatz-widened-absolute-code-thirteen-step-aperture-frontier.md) keeps discrete phase breakpoints, and [Rule 30 terminal seam](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/research/rule30-tail-switch-period-three-reservoir-and-prize-trace.md) distinguishes a genuinely new branch from an identical previously retained reading.
