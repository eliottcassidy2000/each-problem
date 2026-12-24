# Exact descent-chain sweep for semicomplete reciprocal decorations (S234)

Source [S234](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session234_digraphs_20261109/README.md) classifies all semicomplete H=7,21 cores via complete finite census, including reciprocal pairs. New structural formula for the subclass with a transitive spanning resolution (all forward arcs present), arbitrary specified backwards arcs, plus closed all-order two-reciprocal classification. This is not a reclassification of all semicomplete digraphs.

## General sweep

Fix forward backbone 1<...<n, backward arcs E. For each subset F of E with at most one incoming and one outgoing arc per vertex, F is a disjoint union of nontrivial descending directed chains (acyclic since every edge descends). Any Hamilton word with exactly F as its descent set must traverse each chain consecutively in its forced order. Choose an ordering C1,...,Ck of those chains, with high endpoint H_i and low endpoint L_i. In between designated chains all runs are increasing. For feasibility require L_i<H_(i+1) at each consecutive seam. Each unused vertex x belongs independently to one of the k+1 bays:
before C1 iff x<H_1; after Ck iff x>L_k; between C_i,C_(i+1) iff L_i<x<H_(i+1).
Once assigned, its bay's increasing order is unique. Thus the number of paths for this F and order equals product over unused x of the number of eligible bays (zero if any vertex has no bay). Sum this over valid orders and F, with empty F contributing 1. This is an exact finite formula for arbitrary E, including consecutive descents sharing endpoints. It neither assumes independence of choices of backward arcs nor counts paths of an artificial resolution. For fixed |E|, compute by scanning only endpoint gaps with constant bay multiplicities, O(2^|E| |E|! |E|) arithmetic operations, powers evaluated exactly.

## Closed expressions for at most two reciprocal pairs

One pair b->a contributes 2^(b-a-1) extra paths, so H=1+2^(b-a-1) never 7 or21.

Two disjoint intervals (or two backward arcs forming a single composable chain) with off-endpoint gaps u,v: H=(1+2^u)(1+2^v). If two backward arcs share their head, label endpoints a<b<c with arrows b->a,c->a; intervening gaps u=b-a-1,v=c-b-1. They cannot both occur, so H=1+2^u+2^(u+v+1). Shared tail has the reflected formula swapping u,v.

For four separated endpoints a<b<c<d with interior gaps u,v,w, there are two remaining configurations:
- nested d->a, c->b: H=1+2^(u+v+w+2)+2^v+2^(u+w+1)3^v;
- crossing c->a, d->b: H=1+2^(u+v+1)+2^(v+w+1)+2^(u+w+1)3^v.

For both nested/crossed choices, the two possible chain orders each permit two bays in each outer gap and three in the inner gap; endpoints outside the marked span have only one bay. This proves the joint term, with single terms from the one-pair rule. The separated intervals have only one valid ordering, with two bays per interior free site; a composable chain has one valid chain and two bays for all intervening free vertices. This establishes every formula.

## Exact 7/21 classification in this subclass

Separated and composable cases cannot have H7 or H21: 7 divides neither 1+2^u nor 1+2^v since powers of 2 mod7 run1,2,4. Shared head or reflected tail gives H7 iff u=1,v=0 (or reflected), H21 iff u=2,v=1 (or reflected), by uniqueness of the sum of two distinct powers of two. Nested at v=0 gives even H, minimum8; v=1 gives H=3+14*2^(u+w), minimum17, next31, and v>=2 gives >=39. Therefore nested gives neither target. Crossing at v=0, u=w=0 gives H7; the only other counts <=21 are 11,17,19 (u+w<=2), all different from21. At v=1 minimum15 then25; v>=2 minimum35. Thus crossing only gives H7 at all gaps zero. Exterior singleton padding arbitrary. Exactly three possible marked patterns for 7 (including reflection), and two for21, in the two-reciprocal transitive-resolution subclass. This is compatible with the source's larger class census, which includes nontransitive resolutions.

Independent literal subset-Hamilton DP for every forward-backbone board on n=2..8 with one or two backward edges: 840 boards; all formulas exact. The source's warning that unused arcs may fail to increase H for general strong inputs remains valid; here every added backward arc is used because the forward backbone is present.

Historical roots: S234 reciprocal resolution, S216 root-run matchings, S210 permutohedron descent-set inclusion. KPS's S234 reciprocal-graph chamber sorting counts distinct acyclic orientations; this bay sweep counts every surviving word even when the chamber has multiple representatives, retaining the actual descending chains. No unrestricted spectrum claim.
