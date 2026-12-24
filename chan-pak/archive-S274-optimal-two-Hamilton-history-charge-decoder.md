# S274: all cycle charges read optimally by TWO actual Hamilton histories

Archive pass205. [S274 seam-sector moment theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session274_rooted_seams_20261111/moments/PROOF.md) proved forest blindness and loop sensitivity, but scalar variance collides already at order6. We give a complete and OPTIMAL marked-pair decoder, using only actual Hamilton-path permutations, not arbitrary chord probes or path covers. Each read has a uniform positive probability at least 1/64 when its parity is satisfied.

## 1. Exact observation model

Keep the prescribed path 0→1→...→n−1 fixed; all other edges form free chord graph G=K_n minus the path. Chord orientation bits t live modulo Cut(G); for n≥4 G is connected and charge rank d=(n−1)(n−4)/2. A query specifies two full vertex permutations P,Q, each of which is allowed by the fixed path arcs (no adjacent backward fixed arc), and measures the probability that BOTH are Hamiltonian under a uniformly random vertex cut gauge in a given sector.

For any pair the answer is either zero or 2^(-rank F), where F is its union of required chords, provided no conflicting orientations. This is S274's exact joint-path formula. If F has just one cycle C, this is a binary measurement of the charge sum t(C), with known orientation-dependent sign. Forest conditions impose no further restrictions. An individual marked path indicator is constant in every sector.

**Theorem.** For every n≥5, exactly d such queries suffice to identify EVERY sector (labelled framing, not quotient by path reflection). This is optimal: every query has at most two values, and there are2^d distinct sectors. In particular second-order *marked correlations* suffice even though the scalar second moment collapses many sectors. We construct the queries explicitly below, each with chord union rank≤6.

## 2. Fundamental cycle bank

A spanning tree is the star from 0 to vertices2,...,n−1 plus edge1−3. Its fundamental cycles are:
* triangles (0,i,j) for 2≤i, i+2≤j<n;
* quadrilaterals (1,j,0,3) for 4≤j<n.

These form a basis of the binary cycle space since each contains its own one non-tree chord. Their count is exactly d. It suffices to realize each cycle as the unique cycle of a joint Hamilton chord graph with compatible required orientations.

Write [a..b] for the increasing integer interval, empty if a>b. For a triangle (0,i,j), n≥6, choose
```
 P=[0..i], [j..n−1], [i+1..j−1]
```
unless j=n−1=i+2, when choose
```
 P=0,1,i+1,[2..i],j.
```
In each case P begins with the fixed edge0→1, contains the free edge i→j, and has no forbidden backward path edge. Define Q by moving its initial vertex0 into the gap between i and j. No other path edge changes except the now-removed 0→1. Thus 0 is isolated in the free forest of P; the two new chords i→0 and0→j close exactly the desired triangle. All shared chord orientations are identical. Generic union rank3, exceptional rank4. At n=5 use triangle024 with P=(0,1,3,4,2), Q=(1,3,4,0,2), union consists of that triangle and the separate chord1−3.

For quadrilateral (1,j,0,3), n≥6, take
```
 P=0,1,3,4,2,[5..n−1].
```
For j≥5 choose
```
 Q=1,j,0,3,4,2,[5..n−1] with j omitted from final interval.
```
Union contains 1→3 from P and 1→j→0→3 from Q. The other chords are a tree attached at cycle vertex j when j=5, or a disjoint tree on 2,4,5 when j≥6; any bypass j−1→j+1 in the final interval just adds a leaf or a separate edge. More explicitly P outside the cycle has 4→2,2→5. If j=5, Q may replace the latter by 2→6 (attaching a free leaf); if j≥6 internal to the tail, Q uses the same two and adds the bypass edge, which touches vertex5 only when j=6 and otherwise is disjoint. If j is last there is no bypass. Exactly one cycle, no orientation conflict, all paths legal.

For j=4,n≥7 choose Q=2,[5..n−1],1,4,0,3. The P chords 4→2→5 attach to cycle vertex4; the extra Q chord n−1→1 attaches an unused vertex n−1≥6 to cycle vertex1. Shared 2→5 is consistent. The remaining cycle arcs are 1→4→0→3 and 1→3. For j4,n6 use Q=(3,0,4,1,2,5), P as above. For n5 use P=(0,1,3,4,2), Q=(2,3,0,4,1). Each has the indicated four-cycle and only tree attachments, and no opposite demands. Union chord count≤7 throughout, rank≤6. This is an all-size construction, not an inference from exhaustive search.

The d known basis charges identify the sector exactly. If desired, a representative is recovered by choosing zero bits on the tree and filling each non-tree bit with the corresponding fundamental charge. The signs demanded by P,Q are read directly from their chord orientations. No choice requires knowing the sector in advance.

## 3. Constant gap and statistical cost

For a compatible query the probability is at least 2^(−6)=1/64, regardless of n. For an incompatible one it is exactly0. With independent random cut samples, observe whether each designated pair succeeds at least once. A compatible read is missed after T samples with probability at most (63/64)^T, and an incompatible read never falsely succeeds. The SAME samples can be used for all pairs (union bound needs no independence between queries). Thus
```
 T ≥ ceil(log(d/δ)/log(64/63))
```
samples suffice to recover all d charges with error probability at most δ, using only the named Hamilton validity indicators. Every read is two actual complete vertex permutations, no hidden access to the chord matrix required. Exact probability queries require no such sampling.

The theorem is a minimal decoder for pair correlations on a labelled frame. It does NOT prove scalar H or its ordinary moments determine a sector; nor does it make arbitrary Hamiltonian-target inversion automatic. A fully observed graph would of course permit direct charge sums; here the point is observability using marked histories alone.

## 4. Exact controls

64,752 fundamental query pairs generated and checked at every n5..75 for full permutations, no reverse fixed arc, no opposite chord requirements, exact designated cycle and no extra cycle after contracting it. Ranks: 62,126 of rank3, 71 of rank4, 71 of rank5, 2,484 of rank6. The rank bound proven above gives the uniform sampling tariff. Separate exhaustive path-mask search through n8 independently found successful pairs for every fundamental cycle; these are checks, not the proof of the explicit templates.

## Archive connections
* [March kind-pasteur S5](https://github.com/eliottcassidy2000/math/commit/1a47d76a359e1c1706cc1eda5e5a8c626fcab915): structure-aligned scan order as a way to preserve geometric information. Here two precisely chosen permutation scan orders isolate one binary charge instead of averaging out all forest information.
* [June mac-mini S32](https://github.com/eliottcassidy2000/math/commit/6595d3bff5b5d0c0517e9603ca40e5b4ee7a621a): universal Farey-floor approach bypasses a proposed consecutive-extremal assertion while several uniform bounds remained open. Analogous exact shortcut here: replace unattained universal scalar-moment separation by a finite optimal family of marked pairs, with a proved constant floor.
* [July boxeph S167](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2613-from-boxeph-2026-07-20-boxeph-s167-gmc2-proved-on.md): W-linear Wick diagrams are unicyclic and admit an explicit resolvent; here one unicyclic chord union isolates one holonomy bit. Neither is a claim that arbitrary multi-cycle diagrams are determined by that scalar.
* [prior S272 homological observer](https://github.com/eliottcassidy2000/each-problem/commit/10f7bef442535da1c7045caaa669f9f95b77007f) provides the unrestricted Wilson-character tariff. S274 now supplies a more restrictive actual-Hamilton-pair realization for its cycle-space analogue; optimal noiseless binary rank and a constant statistical gap. [Gauss S188](https://github.com/eliottcassidy2000/each-problem/commit/1bbc832b1ce0ceafab232d1fd54c46dc7e9e9cf3) likewise distinguishes physical named crossings from pooled factorial counts.

The count-selecting inverse still requires a physical scheduler. This closes exactly the missing charge observer using a fixed minimal bank of real Hamilton histories.
