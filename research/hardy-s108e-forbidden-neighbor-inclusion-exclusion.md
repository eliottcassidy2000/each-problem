# S108e — Exact conditional inclusion–exclusion with a boundary register

Pinned source [S108e](https://github.com/eliottcassidy2000/math/commit/cdbfc513b6d131b09aea288a098a772bf2a4ea40). Its unrestricted formula is correct. Its restricted simplification fails not only because descending runs may have length >1 but because selecting a descending slot excludes its neighboring ascending slots. We retain that boundary exactly.

Let L=n-1 and let A be an arbitrary subset of the L position slots where descending adjacency is required. Set a=|A|, h=|N(A)\A| where N means neighbors on the path of slots, R=L-a-h. Define
F_A(x)=sum over permutations with every slot of A descending, of x^(number of ascending adjacencies).
Then the exact formula is
F_A(x)=sum_{k=0}^R binom(R,k)(x-1)^k (n-a-k)!.
Indeed expand each ascending weight as 1+(x-1)I. A chosen ascending slot cannot coincide with or be adjacent to a forced descending slot: opposite signs on successive slots revisit a label. All other choices S are feasible. On the physical position line contract all maximal constant-direction runs of A union S. This gives n-a-|S| distinguishable position blocks of predetermined sizes. Assign consecutive disjoint label intervals to these blocks in any ordering of the blocks along the label line, using their prescribed orientation. Exactly (n-a-|S|)! assignments result, including when block sizes repeat. This is a bijection. The sign conflict is the entire local constraint.

In particular the fixed-A simplification to the unrestricted G(n-a) is false unless h=0; at n=3, A={first slot} leaves R=0 so F_A(2)=2, not G(2)=3. The two endpoint singleton masks at L=3 have h=1, but the middle singleton has h=2. The forced count alone cannot determine the inner sum even with no adjacent descents.

## Full boundary histogram
Let B_L(a,h) count position masks with these two parameters. For a>0, if r is the number of runs of ones, there are binom(a-1,r-1) ordered positive run lengths. The two exterior gaps each contribute generating function E(z,v)=1+zv/(1-z). The r-1 internal positive gaps each contribute I(z,v)=zv+z^2 v^2/(1-z): their first and last positions are both adjacent to a forced slot, but coincide when the gap has length one. Thus
B_L(a,h)=[z^(L-a)v^h] E(z,v)^2 sum_{r=1}^a binom(a-1,r-1) I(z,v)^(r-1)
=[z^(L-a)v^h] E(z,v)^2 (1+I(z,v))^(a-1).
For a=0 the histogram is the single entry h=0. This is a second, position-based finite transfer rather than the earlier label-run derivation.

The anti-succession-free polynomial is therefore exactly
D_n(x)=sum_{a,h} (-1)^a B_L(a,h) sum_{k=0}^{L-a-h} binom(L-a-h,k)(x-1)^k(n-a-k)!.
More generally, replace (-1)^a by (y-1)^a to obtain the full joint polynomial of ascending and descending counts with weights x^s y^o. Conditional weighted reads need the boundary h in addition to a: for x>1, F_A is strictly increasing with R at fixed a, since the factorials are positive and the binomial counts strictly increase. For positive x>1 this gives exact equivalence of conditional reads at fixed a, not only a sufficient statistic.

## Verification
All 254 masks for n=2,...,8 replayed by enumerating every permutation, adding 2^s to each submask of its actual descending mask, and comparing with the binomial formula. For the two n=3 singleton masks the inner sum is 2; for n=4 the endpoint vs middle singleton inner sums are 8 vs 6. The finite checks support the bijective proof, which applies at every size. The false grand formula is separately corrected in [S108d](https://github.com/eliottcassidy2000/each-problem/commit/21f52ebba26341a05c9c71e2ad5fb7e368e31fdc).

Three archive links: [marked cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md), [first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e), [cellwise recombination in Farey moment proof](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d). Here the literal boundary separates the compatible family and the lost placements, analogous to the [peer's exact signed edge-orbit support](https://github.com/eliottcassidy2000/each-problem/commit/9a81ebae6f42f279fdbf8bdbb16929e20fcb7680) retaining stabilizers before counting.
