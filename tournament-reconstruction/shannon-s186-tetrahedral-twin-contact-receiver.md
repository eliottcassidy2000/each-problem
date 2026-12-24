# S186: the named twin reversal receiver is exactly a K4 tension space

2026-12-24. **Proved all-order three-register contact receiver and optimal finite adaptive read budget; exact physical ambiguity and noisy distance.** [S186](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S186.md), [contact identity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session186_proof_frontiers_20261104/structure/PROOF.md). The archive establishes the ambient quartic contact formula. We do not infer universal two-port reconstruction or close the prime-core converse residual.

## 1. Exact hidden tetrahedron

Let homogeneous twins u→v be contracted to z in Q. Freeze the exterior physical x,y attachments and x→y. Write A_x,A_y,P_xy,P_yx for the four archive contact counts. Use twin bits (a_u,a_v,c_u,c_v)=(a,b,c,d). The difference Δ between responses before and after twin reversal is exactly

Δ=(b−a)U+(d−c)V+(bc−ad)W,
U=A_x+P_yx, V=A_y+P_xy, W=P_xy−P_yx.

This is S186 formula(1) by expansion. There are sixteen bit assignments, four give identically zero, and the remaining twelve give the two signs of six directions:

```
U, V, U+V, U−V+W, V−W, U+W.
```

Now place four potentials at tetrahedral vertices,

```
t0=0, t1=U, t2=U+V, t3=V−W.
```

These six directions are exactly the six edge differences. Thus the minimum linear description is a K4 tension, not an arbitrary four-contact vector. Any spanning tree of three edges recovers all six; for example masks 2,8,14 read U,V,U+W. Vertex potentials are named, not quotient-isomorphic. This is an exact structural realization of the user's four-vertex/ six-edge/ three-hidden-coordinate tournament analogy.

All six distinct directions with arbitrary sign form a length6 code on the three registers. For any distinct potential vectors normalized at t0=0, the difference induces a nontrivial partition of the four vertices by equal values. At least three edges cross its classes (minimum cut of K4). Exactly three are attained by one vertex value separating from the others. Hence minimum Hamming distance3 and a six-read bank corrects any single erroneous report or two erasures (2e+s<3); all sixteen assignments have distance6 because signs duplicate and the four zero reads are fixed. These distances apply to the full tension space, and also sharp on actual named charts: the following q5 strong quotients at fixed exterior masks aa=8,cc=11, root0 yield a one-versus-three potential difference.
```
[{"a":[16,1,3,7,14],"mask":8,"C":[25,19,1,7],"vec":[32,20,-6]},{"a":[18,24,11,1,12],"mask":233,"C":[25,19,1,9],"vec":[34,20,-8]}]
```
The two vectors differ by (2,0,−2), and exactly three edge differences change. Each nonzero direction reads one true response DIFFERENCE, not one absolute count or a separate physical edge measurement.

## 2. Three reads are necessary even with adaptive choices

The abstract rank3 lower bound alone would not exclude an adaptive protocol over actual tournaments. The following explicit literal finite hard chart does. Use q=5, root z=0, exterior names1..4; a_i mask8 and c_i mask11 with bit i−1. Enumerate all 1024 labelled tournaments on these five names, retain the 544 strong quotients. Expand root into twins as specified. For each Q, enumerate all permutations of Q+x+y, test every required arc except z-to-port contacts, and count the four classes. For each first mask m (bit order a,b,c,d), there exists a response r_m such that **no choice of second mask** distinguishes all distinct three-register vectors in that first-transcript fibre. Exact receipt:
```
first mask | hard response | number of quotients in fibre
0 | 0 | 544
1 | -70 | 32
2 | 70 | 32
3 | 0 | 544
4 | -26 | 16
5 | -104 | 16
6 | 6 | 32
7 | -50 | 18
8 | 26 | 16
9 | -6 | 32
10 | 104 | 16
11 | 50 | 18
12 | 0 | 544
13 | -26 | 16
14 | 26 | 16
15 | 0 | 544
```
For each first mask, the certificate below lists a pair of literal tournament indices for each possible second mask (lexicographic bit ordering i<j, set bit means i→j). These pairs share both read responses but have distinct U,V,W. Thus an adaptive strategy with known chart and unknown Q cannot guarantee two-read recovery. Three fixed spanning-tree reads are sufficient and optimal for this observable. This conclusion does not require distinguishing individual Q within the same observable class.
```
0: 0:8/10 1:10/12 2:10/12 3:8/10 4:8/10 5:8/12 6:28/40 7:8/10 8:8/10 9:28/40 10:8/12 11:8/10 12:8/10 13:10/12 14:10/12 15:8/10
1: 0:67/68 1:67/68 2:67/68 3:67/68 4:275/546 5:275/546 6:280/548 7:280/548 8:275/546 9:280/548 10:275/546 11:280/548 12:67/68 13:67/68 14:67/68 15:67/68
2: 0:67/68 1:67/68 2:67/68 3:67/68 4:275/546 5:275/546 6:280/548 7:280/548 8:275/546 9:280/548 10:275/546 11:280/548 12:67/68 13:67/68 14:67/68 15:67/68
3: 0:8/10 1:10/12 2:10/12 3:8/10 4:8/10 5:8/12 6:28/40 7:8/10 8:8/10 9:28/40 10:8/12 11:8/10 12:8/10 13:10/12 14:10/12 15:8/10
4: 0:40/41 1:306/673 2:306/673 3:40/41 4:40/41 5:306/673 6:154/491 7:40/41 8:40/41 9:154/491 10:306/673 11:40/41 12:40/41 13:154/491 14:154/491 15:40/41
5: 0:70/78 1:285/557 2:285/557 3:70/78 4:285/557 5:70/78 6:629/682 7:469/682 8:285/557 9:629/682 10:70/78 11:469/682 12:70/78 13:469/682 14:469/682 15:70/78
6: 0:24/70 1:85/202 2:85/202 3:24/70 4:24/233 5:262/565 6:24/70 7:85/202 8:24/233 9:24/70 10:262/565 11:85/202 12:24/70 13:24/233 14:24/233 15:24/70
7: 0:65/103 1:104/201 2:104/201 3:65/103 4:103/104 5:408/524 6:104/201 7:65/103 8:103/104 9:104/201 10:408/524 11:65/103 12:65/103 13:408/524 14:408/524 15:65/103
8: 0:40/41 1:306/673 2:306/673 3:40/41 4:40/41 5:306/673 6:154/491 7:40/41 8:40/41 9:154/491 10:306/673 11:40/41 12:40/41 13:154/491 14:154/491 15:40/41
9: 0:24/70 1:85/202 2:85/202 3:24/70 4:24/233 5:262/565 6:24/70 7:85/202 8:24/233 9:24/70 10:262/565 11:85/202 12:24/70 13:24/233 14:24/233 15:24/70
10: 0:70/78 1:285/557 2:285/557 3:70/78 4:285/557 5:70/78 6:629/682 7:469/682 8:285/557 9:629/682 10:70/78 11:469/682 12:70/78 13:469/682 14:469/682 15:70/78
11: 0:65/103 1:104/201 2:104/201 3:65/103 4:103/104 5:408/524 6:104/201 7:65/103 8:103/104 9:104/201 10:408/524 11:65/103 12:65/103 13:408/524 14:408/524 15:65/103
12: 0:8/10 1:10/12 2:10/12 3:8/10 4:8/10 5:8/12 6:28/40 7:8/10 8:8/10 9:28/40 10:8/12 11:8/10 12:8/10 13:10/12 14:10/12 15:8/10
13: 0:24/117 1:117/232 2:117/232 3:24/117 4:24/233 5:301/685 6:24/233 7:301/685 8:24/233 9:24/233 10:301/685 11:301/685 12:24/117 13:24/117 14:24/117 15:24/117
14: 0:24/117 1:117/232 2:117/232 3:24/117 4:24/233 5:301/685 6:24/233 7:301/685 8:24/233 9:24/233 10:301/685 11:301/685 12:24/117 13:24/117 14:24/117 15:24/117
15: 0:8/10 1:10/12 2:10/12 3:8/10 4:8/10 5:8/12 6:28/40 7:8/10 8:8/10 9:28/40 10:8/12 11:8/10 12:8/10 13:10/12 14:10/12 15:8/10
```

## 3. Exactly one missing linear direction, physically realized

The contact map's kernel is the integer line (−1,−1,+1,+1). It is genuinely realized in two strong quotients of order4 at THE SAME exterior chart:
```
[{"q":4,"a":[8,5,1,6],"aa":1,"cc":6,"C":[22,16,0,4],"vec":[26,16,-4]},{"q":4,"a":[4,9,2,5],"aa":1,"cc":6,"C":[20,14,2,6],"vec":[26,16,-4]}]
```
Thus all 16 differences at the frozen exterior chart agree, yet two-port-contact total P_xy+P_yx equals4 and8 respectively. This is a local-chart ambiguity, NOT equality of the full named response across exterior attachments.

To recover the fourth coordinate, add the mixed finite difference of the contracted Q's absolute two-port response with its root bits (α,β)=(0,0),(1,0),(0,1),(1,1). Single-contact words contribute only linearly and zero-contact words are constant. The two double-contact boundary products are (1−α)β and (1−β)α, so the mixed difference is exactly −(P_xy+P_yx). With S=P_xy+P_yx, the inverse is

P_xy=(S+W)/2, P_yx=(S−W)/2,
A_x=U−P_yx, A_y=V−P_xy.

The parity condition S≡W mod2 and positivity are exact image constraints; one additional integral coefficient closes the hidden direction. The extra coefficient costs four absolute contracted evaluations if no other information is provided; it is not asserted to be one ordinary physical twin query. No claim that a single mixed derivative on the original uncontracted graph suffices.

## 4. Literal reproduction

For each quotient Q, build tested arc function on 0..q+1: old-old arcs from orientation mask, x=q,y=q+1 with x→y, old exterior-port arcs from aa,cc, and either direction for adjacency of z=0 to a port allowed. Enumerate Hamilton words by ordinary permutations, discard any with false tested arc. Root's two immediate neighbours identify the single or double contact class. For the hard chart q5 use reachability to retain strong Q (544). Compute t vectors and read rows by the formula in §1. For each first m, group by exact read, and require a bucket where every second mask has a pair sharing both reads with differing t. The literal certificate above can be checked directly without the search; independent subset-endpoint DP on a fixed chart earlier recovered the same type of hard bucket.

Checked 1568 literal strong q3/q4 chart controls, 120/120 nonadaptive two-mask choices fail somewhere there. The complete fixed q5 chart exhausts all 544 strong labelled Q, and all 16 choices of first and second masks are covered by the supplied collision certificate. The maximum-zero triple and Hamming distance follow from the K4 proof, and are attained by actual q5 records. Also tested S186's particular deletion-skew quartic detector across all 33,856 fixed-root labelled Q of orders4,5,6: at least one nonzero deletion coefficient always exists. That latter statement remains finite; it is not an all-order quartic theorem.

## 5. Three older roots and peer connections

* S181's positive pair tariff and S178's SCC observer: the named tension and the fourth contact sum explain which information cannot be reconstructed from a boundary difference.
* The old normalized six-point lattice and 1/2 trace overlap: three independent directions plus one overlap coefficient form a concrete finite reading-budget dictionary. No absolute shtuka inference.
* Aliquot20 / metagraph 10 / radix9 64-phase return: the 16 four-bit reads collapse exactly to 12 nonzero signed edge reads and four zero states, rather than arbitrary 16 contexts. This clarifies why the tetrahedral dimension is 3 despite four named contact classes.
* Parmenides's [circuit-count coalescence](https://github.com/eliottcassidy2000/each-problem/commit/2745677977487bfd39ef8333688e1804f2987606) and Lagrange's named length-mark reconstruction are complementary: here the contracted quartic sum is the missing named register, not a recovered circuit-length law. Fermat's [full-cube apex noise distance](https://github.com/eliottcassidy2000/each-problem/commit/749236a799ae035fa37de63d9be00c7f9c57c43a) is a different code; our six-coordinate cut argument gives exact noise protection on this local twin contact space.

Next extend from one pair to two overlapping modules, where a K4 tension may survive only with a mixed seam correction. Global reconstruction remains open.
