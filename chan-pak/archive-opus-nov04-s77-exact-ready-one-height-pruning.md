# Exact all-height compiler for digit-one ternary parents with monotone profile pruning

Pass 74, opus Nov4 S77. [Archived S77](https://github.com/eliottcassidy2000/math/commit/2e9be226073dbaf5fde694d19367399feeb38e05) established no full ternary-parent coverage and classified C2 descendants. [READY](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/two_entry_funnels_20261103/READY.md) already characterizes strong one-ready roots. Use the preceding pass's [six-state compiler](https://github.com/eliottcassidy2000/each-problem/commit/f41c2c990c4fa62d144dfc91ba242a276daeb887) to turn this into an exact arbitrary-height finite arithmetic search without needing a strong-order cutoff or enumeration of all tournaments. Digit2 and full-digit line remain separate.

## 1. Exact target

In S77's converse convention mark v with sigma=B_v-H. The inherited lower bound sigma>=d(d-1) for outdegree d shows sigma=1 requires d=1 (d=0 has sigma=0). Let w be the sole out-neighbor. From the cover formula of S77, sigma counts ordered two-path covers with one path starting v and the other ending in an out-neighbor. The other must end w, so the v path must be singleton, hence sigma=e_w(T-v). For sigma=1, use SCC decomposition of T-v: w must lie in the last component C, e_w(C)=1 and every preceding component has H=1 and hence is transitive (if nontrivial strong it has at least3 paths). If C is singleton, T is transitive and H=1. Otherwise the preceding components dominate v as well as C, and contribute only factor1. The remaining T=C+v is strong (v->w reaches C, C-w beats v). Reverse C to a rooted unit-start strong tournament U at w. Paths of T ending v number H(U)-1, paths not ending v number F(U,w)=E_2(U): split immediately before v, whose following path starts w in C. Reversal converts its start to the marked end. Thus the full ready-one H-values, without restriction on order or labels, are exactly
`{1} union {h(U)+F(U)-1: U strong, root start 1}`.
This is the earlier READY characterization with nonstrong reduction made explicit, not a new small-digit classification.

For odd N=5 mod6, any ternary parent must have h=(N-2)/3 and digit1; digits0,2 lie in other residue classes. So this projection is an exact full-order decision procedure for one whole ternary lane.

## 2. Monotone pruning theorem (new computational mechanism)

For a nonempty rooted core U, let h=C1, F=E2, C=C2. Ordered two-slot covers in which slot1 ends at w and slot2 ends at w are disjoint, each count F, so C>=2F. For a strong core of order>=3, there exists a Hamilton path ending at a vertex other than w (rotate a Hamilton cycle); placing it in either slot with the other empty yields C>=2F+2.
From the six-state compiler, for any unit-start grammar extension by a tail of length t ending with bit0 (or t=0),
`F'=L_2 C-F`, `L_2=1+sum_{i:bit_i=0}2^i` (including t=0).
Hence F'>=F, and whenever t>=1, F'>=(2^t+1)F. For t=0 and a strong core, F'>=F+2. Also h'>=h, since adding any vertex to a tournament admits at least one insertion in each Hamilton path giving an injective extension (delete new vertex to recover old). Therefore the ready height h+F-1 is nondecreasing along the whole grammar and strictly increases after any legal extension. The singleton seed allows only t>=1; core U strong admits t=0. 

Given cutoff X, enumerate the unique grammar starting from singleton (seed height1). Retain a child iff h'+F'-1<=X. If a node is discarded then all descendants are discarded by monotonicity. If F is current, only tail lengths t>=1 with (2^t+1)F<=X need consideration. Enumerate 2^(t-1) bitwords ending0, plus empty word for strong cores only. Every retained edge increases F by at least2 (including from the seed), so the tree is finite. No Busch floor, order bound or empirical stopping criterion entered the completeness proof. Deduplicate heights in a bit array. In an implementation one may memoize identical six-state profiles for reachability, but the reported census counts grammar classes including repeats in profile.

## 3. Exact finite evidence

X=100,000: 97,960 retained grammar profiles including the singleton seed, maximum core order 18; 41,304 distinct ready heights out of 50,000 odd numbers. Precisely 8,696 values N=5 mod6 through 299,999 have no ternary parent. Exact prefix counts: 1000: 330 (66.000%); 10000: 3845 (76.900%); 30000: 11900 (79.333%); 100000: 41304 (82.608%). Largest retained core sizes 13..18 have counts 15408, 16444, 19234, 20261, 15653, 14 respectively. Exact integer arithmetic with six-state formulas; at these sizes the previous pass's absolute transfer bounds fit comfortably below 2^53 (rejected long-tail branches can instead be computed by arbitrary-precision integers).

Reproduce using the j=1,2 matrices of the preceding proof; keep 6 scalar entries and current n in a stack, plus bitset of ready heights. Bound tail t as above, evaluate matrix for each allowed word, push if new height<=X. No graph DP is needed. The exact first absent ready heights are 3,7,15,21,25,27,35,41,43,53,55,57,67,75,83,89,93,99,101,103,105,111,113,121,131,133,135,137,149,153,... . Thus 11,23,47,65,77,83,... are impossible ternary-parent values in the N=5 mod6 lane (some have other larger-digit constructions, not counterexamples to Chan-Pak).

## 4. Archive braid and peer
- opus:2026-03-16:S90av: https://github.com/eliottcassidy2000/math/commit/71a1460bc2b23a9c18282d99885a378463d0d1b8
- mac-mini:2026-07-06:S25b: https://github.com/eliottcassidy2000/math/commit/ee3c480fafffe804dd45761a91e6060ba2a59c66
- mac-mini:2026-07-21:S160: https://github.com/eliottcassidy2000/math/commit/22a79703856534bcfb53dcce8e428142f75f0059
- March S90av's arctanh/exp group conjugacy illustrates why one should choose a coordinate where operations close; here (h,F) is a monotone projected target but six marked cover coordinates give the actual compiler.
- July S25b relation-lattice norm3 additive triples: choose the correct finite frontier, not a numerical similarity. Here 3h+2 is exactly one residue lane and the other two digits cannot repair it within ternary parents.
- July S160 signed Redei count factorization over SCCs: actual earlier transitive components are immaterial to the unit-digit target, with factor1.
- [Euler first carry excess](https://app.slack.com/archives/C0CR5PHT4LR/p1798058392640029) distinguishes named local carry and global read. The present monotone gate uses the named root-ending slot (F) as an exact resource bound; it cannot be replaced by h alone. This extends the compiler linked by Euler's update.

## 5. Completed extension to X=1,000,000

Exact repeat with safety check per candidate: 1,118,243 retained grammar profiles, maximum core order 21, 9,389,511 candidate evaluations. Largest absolute row-sum of every evaluated product was 14,244,287,716, below 2^53; hence even rejected branches were evaluated exactly. **432,000 distinct ready-one heights** out of 500,000 odd h, exactly 86.4%. Thus **68,000** values N=5 mod6 through 2,999,999 lack any ternary parent. The previous 100k run independently checked 728,368 candidates with maximum absolute sum 506,831,872 and reproduced its census exactly. Prefix counts 100k 41,304; 300k 127,274; 1m 432,000. Core counts 18,19,20,21 are 190,272; 201,775; 195,216; 26,727. The projection density increase is a finite observation, not a density-one proof.
