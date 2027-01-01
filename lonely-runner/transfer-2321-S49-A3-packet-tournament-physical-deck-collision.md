# Transfer 2321 — the opposite-sector tournament is exactly the A3 braid arrangement

## Source and question

Read [codex June20 S49, HYP-2677/T917](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53587-L53616) and the actual four-gauge atlas. It distinguishes the six sector signs as K4 edges from the six vertices with pair-pressure gauges. This transfer proves the complete abstract chamber geometry of the opposite-compensated gauge and identifies an exact physical same-sign collision even after the full five-vertex deletion deck.

Let v=(v1,...,v6) be signed physical sector packets, with a common positive scaling immaterial for the tournaments. Write bar(s)=7−s. For ordered s<t let ε(s,t)=+1 if t−s∈{1,2,3}, else −1. The source's three relevant gauges are
```
cyclic:     ε(s,t)(v_s+v_t)
opposite:   ε(s,t)(v_s+v_t−v_bar(s)−v_bar(t))
absopp:     ε(s,t)(|v_s|+|v_t|−|v_bar(s)|−|v_bar(t)|).
```
A nonnegative observation points forward s→t, negative points backward; equality uses the source's lexicographic tie rule. Mask bits below are lex-ordered pairs s<t, bit1=forward.

## 1. Exact chamber isomorphism D3=A3, not B3

Let d=(d1,d2,d3)=(v1−v6,v2−v5,v3−v4). The six anti-coordinates at the sector vertices are (d1,d2,d3,−d3,−d2,−d1). Thus the three opposite pairs are always ties; every other pair reads one of the six hyperplanes d_i±d_j=0, i<j, not a coordinate plane d_i=0. Define
```
z1=(d1+d2+d3)/2
z2=(d1−d2−d3)/2
z3=(−d1+d2−d3)/2
z4=(−d1−d2+d3)/2.
```
The six z differences are d1±d2, d1±d3, d2±d3 (up to ordering/sign), and Σz=0. This map is invertible on the three-dimensional zero-sum space. Hence the complete opposite-compensated geometry is the D3 root arrangement, isomorphic to the A3 braid arrangement. Coordinate signs and ordered absolute sizes would over-refine it to B3.

Conversely the labeled tournament encodes every comparison including a tie. For a nonopposite pair s<t, its reflected pair bar(t)<bar(s) has the same ε and the opposite compensated observation. A nonzero observation gives one forward and one backward edge; a zero gives two forward edges. Thus each mirrored pair of edges is exactly a ternary comparison. These six comparisons recover the weak order of z. Every weak order is realizable abstractly (choose ordered levels and subtract their mean, then invert the map); no claim that every such order is physically realized by sector packets is needed.

There are exactly 24 labeled generic orientations (one per strict ordering of four coordinates) and exactly 75 labeled orientations allowing ties:
```
24 strict orders + 36 three-level weak orders
+ 14 two-level weak orders + 1 all-equal = 75.
```
Absolute-opposite has the same abstract 75-orientation bound, since it substitutes |v| for v. It too can realize every order abstractly, by taking both members of each opposite pair nonnegative with any prescribed difference.

This gives a genuine four-coordinate geometry behind the three opposite-sector contrasts. The six K4 comparisons are not six independent bits, and the three coordinates are not independently oriented tournament sides.

## 2. Unlabeled classification and observer collisions

Exact enumeration of the 75 weak orders, or equivalently of d in {-3,-2,-1,0,1,2,3}^3, yields 28 genuine tournament isomorphism classes. The 24 generic labeled orientations yield 9 isomorphism classes but only 8 source fingerprints (sorted score multiset, directed triangle count, strong-component sizes, Hamilton path count). Across all 75 there are 23 distinct fingerprints. Thus the fingerprint itself is not a complete invariant.

For reproducibility, generate each labeled orientation using the above formula. For each mask, minimize its 15-bit encoding over all 6! permutations. The complete canonical-mask census for generic orders is
```
mask:count
0:2, 4:1, 19:1, 144:4, 145:4, 177:3, 181:3, 280:4, 408:2.
```
All weak orders give the following 28 canonical masks and label counts (sum75):
```
0:7,4:2,8:2,9:2,12:1,16:2,17:2,18:1,19:2,22:1,24:3,25:1,
28:3,80:2,144:6,145:8,146:1,149:1,152:4,153:2,156:1,176:2,
177:4,181:4,280:4,281:4,282:1,408:2.
```
As an explicit collision, d=(−3,−1,2) gives mask28344 (canonical181), while d=(−1,−2,3) gives mask20402 (canonical177). Both have scores (4,3,3,2,2,1), six directed triangles, one SCC of size six, and 29 Hamilton paths. They are nonisomorphic converses (complement the 15-bit mask and canonicalize).

## 3. Physical same-sign collision even after the entire five-deck

In the preceding D6 family E'={0,1,2,4,8,3m,4m,5m}, apex6m, the actual signed sector vectors at m=8 and 11, in positive common units 1/(164640 m), are
```
m=8:   9632,12600,16520,3584,15344,7056
m=11:   224,19068,11844,6580,14840,9884.
```
Both are ++++++. The compensated anti-coordinates are respectively (2576,−2744,12936), (−9660,4228,5264), producing masks20402 and28344 exactly. Therefore both nonisomorphic generic classes from section 2 occur physically in a single same-sign scale family.

Stronger still, delete each named tournament vertex and canonicalize the induced five-vertex tournament over all 5! permutations. Both full unordered decks (not merely score or path counts) are [5,8,10,10,12,41] in the same lex-min encoding. Their deleted Hamilton path-count multisets are both [3,9,9,9,11,13]. Yet the full tournaments are nonisomorphic, and their actual signed deviations differ:
```
Δ(8)=289/5880,   Δ(11)=223/6468.
```
This does not assert a new tournament reconstruction counterexample in general; it places an explicit converse/deck ambiguity INSIDE the particular physical signed-clock gauge. It is an exact obstruction to using even that entire unmarked induced deck as a scalar Δ detector. The actual signed sector vector, or an equivalent marked register including scale, retains the distinction.

## 4. All-height physical gauge stabilization

The previous transfer gives exact packet numerators f_s(m)=mB_s+c_s(m mod56) with positive common denominator. For cyclic/opposite compensated, every pair observation is affine in m on each residue. For absopp first use the exact finite sign collar, then signs are fixed so its observations are also affine. No nonopposite limiting ties occur in these three families. Consequently one can solve each exact linear inequality for the last discrepant residue representative and take the maximum over all 15 pairs and 56 residues. Structural opposite-pair ties remain exactly lex-oriented.

The following sharp first permanent *labeled mask* heights are therefore rigorous at every later height. The table gives (first height,mask,sorted scores/c3/SCC sizes/HP):
```
           cyclic                         opposite                       absopp
D6     13,32487,333222/8/6/41         129,2811,433221/6/6/37       129,2811,433221/6/6/37
D10   188,24567,443211/4/6/15         379,4019,333222/8/6/41       139,20402,433221/6/6/29
O      15,32487,333222/8/6/41         568,13269,333222/8/6/41      568,13269,333222/8/6/41
```
The preceding heights are genuine exceptions, not just last-tested samples. Their discrepant arcs:
```
D6 cyclic m12: 1,5 and 1,6; opposite/absopp m128: 2,4 and 3,5.
D10 cyclic m187: 2,4; opposite m378: 1,4 and 3,6;
    absopp m138: 1,5 and 2,6.
O cyclic m14: 2,5; opposite/absopp m567: 1,2 and 5,6.
```
In particular the sign word stabilizes much sooner than the compensated actual magnitude chamber. D6 and O have the same eventual cyclic-pair graph but distinct compensated graphs, even within persistent ++++++ alignment. D10 and O have the same eventual compensated fingerprint but distinct labeled masks. The cyclic graph cannot recover the compensated graph on physical packets. Conversely, abstractly adding a common constant to all six packet values leaves the compensated observation unchanged while it can flip the cyclic-pair graph, so the compensated observer cannot in general recover the cyclic observer.

## 5. Scope and independent audit

The A3 weak-order bijection, exact finite orientation census, canonicalization collision and all nine physical gauge stabilization thresholds were independently checked. The atlas counts are abstract chamber capacities, not an exhaustive list of physically realizable sector packets. The same-sign physical deck collision was also independently verified with exact packet integers, canonicalization of both converses, and the complete five-card deck. No tournament quotient replaces the analytic signed Abel bound, no arbitrary-wide cancellation claim follows, and LRC(14) is not proved.
