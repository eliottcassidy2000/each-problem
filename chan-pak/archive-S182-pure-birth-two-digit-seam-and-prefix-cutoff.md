# S182: two pure births realize both digits, and a stronger actual-lineage cutoff

Archive source: [S182](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S182.md), particularly induction/PROOF.md and closure_generation/PROOF.md. Use the same attachment formula H(A)(h-J)+P_A(2)F. B suffix need not be strong: it suffices that W meets its terminal SCC. Rows below are outgoing bit masks.

## Positive theorem: common first birth, no old edge changes

For every t>=1 the strong attachment H=7*2^t-5 has *both* children 3H+2 and 3H+4 by two suffix births, retaining all old names, edges, and port membership. The first birth is identical for both.

Use B=[0,1,3] (TT3, reverse numbered), W=7 (all three old vertices). Then (h,F,J)=(1,7,6). First birth (unmarked) gives [0,9,11,1]. At the second unmarked birth keep fixed the edges from old vertex 2 to x and x to new vertex 3, and pick the two edges between x and vertices0,1 as below:

| newborn-to-old two-bit read | rows | h | F | J | c |
|---|---|---:|---:|---:|---:|
|00|[16,25,27,1,8]|3|21|16|-13|
|01|[0,25,27,1,9]|1|19|14|-13|
|10|[16,9,27,1,10]|5|31|18|-13|
|11|[0,9,27,1,11]|1|21|12|-11|

Here the read indicates reversal of the corresponding two edges from the first row, i.e. x beats old vertex i iff bit i is 1. W remains 7 each time. Thus the equal-bit choices produce exact clock-uniform 3H+2 and 3H+4, while the mixed choices do not. This is an actual rooted K4-like two-input seam, not mere parity of an anonymous port set. In 00 the three vertices {0,3,4} form the terminal C3 with port0; in 11 the suffix is transitive and terminal0 is marked. The common first step has terminal0. Every completed attachment is strong by the terminal criterion, and all old arcs stay fixed. The old t-prefix and root also never change.

The exact counts follow directly from the two-slot evaluator: -13+21*2^t and -11+21*2^t. Direct all-vertex subset DP checks t=1..8:
(9,29,31), (23,71,73), (51,155,157), (107,323,325), (219,659,661), (443,1331,1333), (891,2675,2677), (1787,5363,5365).
These are adjacency births, not native Hamilton complement guards. This is a genuinely branching family at every clock, not a proof that its children are themselves recursively closed. A complete labelled suffix census n=1..6 (33,867 tournaments), all nonempty terminal-hitting port sets, found 2,431 distinct (c,F) pairs and 30 parent pairs with both children in the same bank. The first n=3 parent above is minimum order in this bank; both children occur with n=5. The positive result extends S182's isolated TT3 to TT5 +4 family with a coexisting +2 repair and preservation of all old ports (rather than changing port membership).

## Actual S182 missing44: unbounded-prefix cutoff for zero or one suffix flip; three-birth cutoff for two suffix flips

Freeze the actual14-name suffix source4, rows [11134,632,2682,112,512,80,1680,2879,126,296,13247,10106,11263,1022], target 4611841. Let a=H(A), p=P_A(2). Redei parity makes a odd, p even (slot swap); p>=2a (one slot empty), p>=8 if A contains the old three prefix vertices. For nonempty valid W, F>=h: cut each Hamilton path after a chosen port. Also J<=F: joint marked covers are a subset of first-slot marked covers. Hence target=a(h-J)+pF>=a(h+F), and also >=p*h.

For every one of the 92 zero/one suffix edits, compute h,F,J via independent endpoint subset DP and subset sums. For every terminal-hitting W test every odd a<=target/(h+F), even integer p=(target-a(h-J))/F>=max(8,2a). The check can skip c>=0 and c+8F>target because a>=1. Exactly 1,234,316 integer candidate tests, zero hits. Thus no arbitrary prefix, of any order with at least three vertices, produces the literal missing child with at most one suffix flip, even allowing all port changes. This is stronger than the archived small prefix menu.

For two suffix flips extend the exact prefix menu from two births to three births (4096 cuts). Every n6 extension of the old TT3 is represented by precisely these 24 distinct (a,p) types:
1,64; 17,224; 9,168; 23,296; 5,128; 19,256; 11,200; 3,96; 15,216; 33,336; 41,416; 23,272; 33,360; 37,376; 25,304; 29,320; 37,352; 27,288; 13,208; 15,240; 31,328; 45,432; 43,424; 9,144.
Types with both a,p divisible by 3 are impossible modulo3 (target=1 mod3); a=1 is the old transitive-clock menu. For each of 4,187 suffix edit patterns, filter p*h<=target and F<=max_{(a,p)} floor((target-a*h)/(p-a)). Compute terminal SCC intersection of all reachability sets; then evaluate all eligible port pairs via J. Results: 3,944 suffix edits pruned by h; 109 further pruned by F or terminal; 134 full profiles; 422 eligible terminal-hitting masks; zero hits. This covers arbitrary three permanent births in the prefix with the old TT3 preserved, arbitrary ports and up to two suffix reversals. It does not exclude longer prefix growth combined with two flips, suffix births, or other physical repairs.

## Replay details
For any nonempty m and v in m, d[m,v]=sum_{u->v,u in m-v}d[m-v,u], s[m,v]=sum_{v->u,u in m-v}s[m-v,u], singleton entries1, h[0]=1 and h[m]=sum_v d[m,v].
F_v=sum_{m contains v}d[m,v]h[full xor m].
K(u,v)=sum_{m contains u, not v}d[m,u]s[full xor m,v].
F(W)=sum F_v; J(W)=sum_{distinct ordered u,v in W}K(u,v). For the prefix p=sum_m h[m]h[full xor m]. Enumerate each new vertex's outgoing mask from 0 to 2^(current order)-1 and orient old-to-new as complement. For joint masks the subset recurrence removes least bit and adds its F and all K in both orders. All counts used here are exact integers below 2^53.

## Archive connections (three fresh sources)
- [March S171 source/sink fiber map](https://github.com/eliottcassidy2000/math/commit/7a03dac6e09519198d0790aad322ece2d67cbc71): two outer vertices can yield overlapping recursive fibers. Here identical old port data and exactly two births give two distinct branches, with a shared first birth.
- [July S67 13-lattice multi-far LRC](https://github.com/eliottcassidy2000/math/commit/c435063c4a02e644b6e8894a3ff0bab6685cd4eb): resonance aligns multiple far dangers; similarly c and F jointly constrain whether corrections coexist at a clock, not independent counts.
- [July S78 exact grid sampling](https://github.com/eliottcassidy2000/math/commit/d23b3b463049506228628c9098cfe5de0365486d): the interval loss budget qL-n parallels our explicit per-suffix height cutoff, which replaces enumerating arbitrary prefix graphs by bounded integer tests. These are translations of method, not equivalences.
- [Euler's newest March graph conflict census](https://app.slack.com/archives/C0CR5PHT4LR/p1798061228351389): changing from triangles-only to all cycles creates nonreal packing roots. Our two-port seam likewise needs ordered coexistence J, rather than independent port counts; the middle two newborn orientations have different F even though c coincides.
