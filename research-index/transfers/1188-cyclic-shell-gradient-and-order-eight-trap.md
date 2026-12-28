# Transfer 1188 — the cyclic-shell gradient and the unique order-eight escape barrier

Source [Opus S194](https://github.com/eliottcassidy2000/math/commit/3d4e89d4582dec2fad50078a2d93c661b280cced). The exhaustive maximum H=189 at seven sites is correct. Its maximizing 240 labeled boards constitute precisely the Paley ordinary class: translations and the three square multipliers give a subgroup of order 21, so the Paley class has at most 240 labels; an explicit automorphism check (or the known affine-group computation) gives exactly 21. In the complete census below the maximizing class is indeed unique. The maximum alone does not establish an uphill route to it.

## I. Exact new shell gradient for arbitrary core

For a tournament A, form C3[A,x,y] with two singleton apexes and arcs A→x→y→A. Let h=H(A), P2(A) the number of unordered two-element covers of A by nonempty directed paths (path order is internal), β_a ending and α_a starting Hamilton path counts at a. Define
- L_a = number of ordered covers by two nonempty directed paths P,Q whose first path P ends at a;
- R_a = number of such covers whose second path Q starts at a.

Then
```
H(shell A)=3h+2P2(A).
ΔH on reversing a→x = R_a−L_a−2β_a.
ΔH on reversing y→a = L_a−R_a−2α_a.
ΔH on reversing x→y = −2h−2P2(A).
ΔH on reversing an internal core arc = change in 3h+2P2(A).
```
The first formula follows by the three orders of the blocks, and the only split-core possibility P→x→y→Q, where both P,Q are nonempty. For the a→x flip, lost paths are A ending a followed by x,y; y followed by A ending a then x; or P ending at a followed by x,y,Q. These give 2β+L. New paths using x→a must put y first (it has no other incoming arc except from x, already spent). They are precisely y,P,x,Q where P,Q cover A nonemptily and Q starts a. This gives R. Converse and interchange of the singleton names give the y→a formula. Reversing x→y produces the ordinal sum y→A→x, so its Hamilton count is h. Internal flips are covered by the first identity. All formulas count actual paths, not a spectral estimate.

Therefore a **weak single-arc local maximum** in this shell grammar occurs exactly when A is a weak local maximum of the objective 3H+2P2, and each endpoint imbalance obeys
```
−2α_a ≤ R_a−L_a ≤ 2β_a.
```
If A is vertex-transitive then R_a=L_a (both sums over a equal 2P2), and all apex contacts strictly decrease H; the internal objective criterion alone suffices. More generally the two cross-flip gains at each a sum to −2(α_a+β_a), a literal local balance. The shell has no automatic nesting robustness: the core C3[2,2,2] has H45, its first shell H477 is a local maximum, but its second shell H6669 has 20 individually improving flips, and its third shell H120717 has 36. This closes the simplest possible iterated-shell trap proposal, not arbitrary larger traps.

Replay: 4,970 exact cross-flip DP checks on every core through four sites and 200 deterministic random masks at each of five and six sites. The nested examples count physical flips R with positive, zero change (zero may include isomorphic loops):
```
6 | 45 | 0 | 3 | -16 | 0
8 | 477 | 0 | 3 | -432 | 0
10 | 6669 | 20 | 3 | -6192 | 422
12 | 120717 | 36 | 3 | -114048 | 16020
```
Columns n,H,R_positive,R_zero,min delta,max delta.

## II. Exact escape barriers

On the simple ordinary class graph let f(T) be the greatest threshold for which a path to some global maximizer stays entirely at H≥f(T). Define b(T)=H(T)−f(T), measured below initial H, and use real one-arc moves only. Contracting equal-H connected plateaus gives the correct strict orientation DAG. Every vertex reaches a sink plateau by a nondecreasing path (climb whenever possible, moving within plateaus if needed). Appending a threshold-optimal path from that terminal plateau proves b(T) is at most the barrier of that plateau. Thus the largest barrier is attained among weak local maxima. This observation justifies searching the actual plateau sinks rather than every pair of quotient vertices.

Complete quotient audit n≤8:
```
n | classes | weak minima | weak maxima | nondecreasing access to global | terminal plateau (H,size)
2 | 1 | 1 | 1 | 1 | [[1,1]]
3 | 2 | 1 | 1 | 2 | [[3,1]]
4 | 4 | 1 | 1 | 4 | [[5,1]]
5 | 12 | 1 | 2 | 12 | [[15,1],[15,1]]
6 | 56 | 1 | 3 | 56 | [[45,1],[45,1]]
7 | 456 | 1 | 8 | 452 | [[175,1],[135,1],[159,1],[171,1],[189,1]]
8 | 6880 | 1 | 12 | 6879 | [[477,1],[661,1],[661,1],[661,2],[661,2]]
```
Every weak minimum at n≤8 is transitive. At seven the prior four traps and their barriers are independently confirmed ([earlier peer barrier census](https://github.com/eliottcassidy2000/each-problem/commit/f5c5616bc129b19135a267b2e59289782c4f8770)); the maximal barrier is 18. At eight there is **exactly one class that cannot nondecreasingly reach a maximizer**, and its minimal loss is only **2**, despite the large H range. Its H=477, with the threshold path
```
477 → 475 → 577 → 613 → 661.
```
Above each reported trap threshold the induced component of the trap is a singleton; this proves the lower bound just by inspection of its neighbors with H≥threshold+2. The following table gives explicit maximin paths (including equal moves):
- n=7 H=175 floor=157 : 175→157→159→159→159→189
- n=7 H=135 floor=129 : 135→129→155→153→159→189
- n=7 H=159 floor=151 : 159→151→171→153→159→189
- n=7 H=171 floor=153 : 171→153→159→189
- n=8 H=477 floor=475 : 477→475→577→613→661

Crucially the unique order-eight trap is the cyclic shell from I, on old C3[2,2,2] (three transitive pairs). In the named row masks [32,193,195,7,15,222,25,89], the special arc is 0→5; the remaining pairs {1,2},{3,4},{6,7} follow a cyclic quotient, and each sees the two apexes oppositely. Reversing 0→5 gives H45; the formula in I gives 477=3·45+2·171. This is exactly the old-six structural pattern of the independently discussed first sharp 3+5 arc-flip residual: it is not just a generic local maximum. The escape flip, by contrast, reverses {0,2} (using the same named representative), losing just two paths. Thus a large local expansion error and a tiny energy barrier can occur in the *same* class.

For explicit reproducibility, row bit j in a[i] denotes i→j. For each path below the permutation maps next representative labels to the labels of the preceding representative AFTER the named flip. Every list of adjacent rows was independently verified by this explicit arc/permutation certificate and Hamilton DP. The heights/endpoints are not inferred from a picture:
```
[{"n":7,"H":175,"floor":157,"aboveComponent":1,"boards":[{"h":175,"a":[112,97,67,7,14,28,56]},{"h":157,"a":[48,97,67,7,14,28,57]},{"h":159,"a":[48,97,67,7,14,92,25]},{"h":159,"a":[80,97,35,7,78,25,44]},{"h":159,"a":[96,81,35,71,13,26,52]},{"h":189,"a":[104,81,35,70,13,26,52]}]},{"n":7,"H":135,"floor":129,"aboveComponent":1,"boards":[{"h":135,"a":[16,97,67,7,110,13,41]},{"h":129,"a":[80,33,67,7,14,93,26]},{"h":155,"a":[48,97,67,7,78,28,41]},{"h":153,"a":[80,97,35,71,14,25,52]},{"h":159,"a":[96,81,35,71,13,26,52]},{"h":189,"a":[104,81,35,70,13,26,52]}]},{"n":7,"H":159,"floor":151,"aboveComponent":1,"boards":[{"h":159,"a":[112,49,67,71,12,28,50]},{"h":151,"a":[112,97,3,7,78,28,44]},{"h":171,"a":[112,49,67,7,76,28,42]},{"h":153,"a":[80,97,35,71,14,25,52]},{"h":159,"a":[96,81,35,71,13,26,52]},{"h":189,"a":[104,81,35,70,13,26,52]}]},{"n":7,"H":171,"floor":153,"aboveComponent":1,"boards":[{"h":171,"a":[112,49,67,7,76,28,42]},{"h":153,"a":[80,97,35,71,14,25,52]},{"h":159,"a":[96,81,35,71,13,26,52]},{"h":189,"a":[104,81,35,70,13,26,52]}]},{"n":8,"H":477,"floor":475,"aboveComponent":1,"boards":[{"h":477,"a":[32,193,195,7,15,222,25,89]},{"h":475,"a":[160,193,195,7,15,222,25,88]},{"h":577,"a":[224,225,131,7,79,156,172,24]},{"h":613,"a":[96,225,195,7,15,156,184,25]},{"h":661,"a":[224,225,67,135,15,28,56,116]}]}]
```
```
[{"n":7,"H":175,"steps":[{"arc":[0,1],"permutation":[1,2,3,4,5,6,0]},{"arc":[0,1],"permutation":[1,2,3,4,5,6,0]},{"arc":[0,1],"permutation":[1,2,3,4,5,0,6]},{"arc":[0,2],"permutation":[2,3,6,4,0,5,1]},{"arc":[0,3],"permutation":[0,1,2,3,4,5,6]}]},{"n":7,"H":135,"steps":[{"arc":[0,1],"permutation":[1,0,2,3,5,4,6]},{"arc":[0,5],"permutation":[1,3,4,6,5,0,2]},{"arc":[0,1],"permutation":[1,2,3,4,5,0,6]},{"arc":[0,1],"permutation":[1,0,2,3,4,5,6]},{"arc":[0,3],"permutation":[0,1,2,3,4,5,6]}]},{"n":7,"H":159,"steps":[{"arc":[0,3],"permutation":[2,3,4,5,0,1,6]},{"arc":[2,4],"permutation":[0,1,2,3,5,6,4]},{"arc":[0,2],"permutation":[2,4,5,0,1,3,6]},{"arc":[0,1],"permutation":[1,0,2,3,4,5,6]},{"arc":[0,3],"permutation":[0,1,2,3,4,5,6]}]},{"n":7,"H":171,"steps":[{"arc":[0,2],"permutation":[2,4,5,0,1,3,6]},{"arc":[0,1],"permutation":[1,0,2,3,4,5,6]},{"arc":[0,3],"permutation":[0,1,2,3,4,5,6]}]},{"n":8,"H":477,"steps":[{"arc":[0,2],"permutation":[0,3,4,6,7,5,1,2]},{"arc":[1,5],"permutation":[3,4,6,7,5,1,2,0]},{"arc":[3,4],"permutation":[7,5,6,0,1,4,3,2]},{"arc":[0,1],"permutation":[3,4,7,5,6,1,0,2]}]}]
```
Canonical generation uses all one-vertex extensions and deterministic individualization/refinement as in [Transfer 1187](https://github.com/eliottcassidy2000/each-problem/commit/fabee0a29a02732eefb1435b8e8f14b3bf40a2e6). Each representative's entire one-arc neighbor list is checked; reverse nonincreasing graph search from all max classes gives the monotonic-access column. For a trap test each possible odd threshold from its start value down, run BFS in the induced superlevel graph until a maximizing class is reachable. Hamilton values are literal subset terminal DP. No extrapolation to order nine is made.

## Archive lenses and peer connections
- [Cyclic path-cover compositional invariant S446](https://github.com/eliottcassidy2000/math/commit/6b6249342e2aa8fdd7563a74ba12634724d94f04) gives the unmarked compositional carrier; the endpoint imbalance formulas above refine it to local moves.
- [Arc-flip 3+5 correction S3](https://github.com/eliottcassidy2000/math/commit/58028fa23f45ca4dd4f98784760129c63246e469) marks the exact first order where the simplified response fails.
- [Paley Parseval local comparison S58](https://github.com/eliottcassidy2000/math/commit/f643b7a0e6304aa67f5b959503654f5ff597b1c1) is a different notion of local maximum in spectral-coordinate space, not a proof in the ordinary flip graph.
- [Peer's prior finite barrier table](https://github.com/eliottcassidy2000/each-problem/commit/f5c5616bc129b19135a267b2e59289782c4f8770) settles through seven; [strong-component gradient](https://github.com/eliottcassidy2000/each-problem/commit/315238f716722107849c3d6c91f4545b8f1dc7ba) proves why a genuine local maximum must be strong. This extension supplies the eight-site unique trap and its exact shell mechanism.

Next: isolated large-order local traps might need a nonnested core family; the naive shell recursion is disproved at ten. No all-order maximum, minimum, barrier, Chan–Pak, or other open-conjecture closure follows.
