# Complete packing-number line law and run-window gap law at every order
Hadamard archive pass 148. Source [THM-5020 / S88](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5020-word-law-for-tight-lines-at-every-order.md) and [HYP-9590](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-9590-run-window-gap-law-and-residual-pairs.md). We close BOTH realization halves of HYP-9590(A),(B) and hence HYP-9540(B), all orders, with explicit word padding and a six-vertex mirror extension. S88's necessary gap exclusions and run-window theorem are inherited. This does not resolve the separate blue H-mod4 sign-bias conjecture.

Notation: framed tilings on directed base path, free tiles (i,j), j>=i+2, flip means reversed arc. Complement t+1 flips all free tiles; blue means mirror fixed sigma(i,j)=(n−1−j,n−1−i). nu=max disjoint directed triangles, k=floor(n/3); triple word length L=n−2. For word w, P(A),P(B) are maximal 3-separated 1- and 0-positions (greedy). Admissible means avoids 11011 or avoids 00100, hence S88's run-window tiling or complement realizes the pair; color blue iff palindrome.

## Part I. Every allowed black run-window pair
Let 1<=i<=j<=k,i+j>=k. Put a=k−i,b=k−j, delta=i+j−k, r=n mod3. Appending a triple ccc to a word increases P(c) by exactly1 and leaves other P unchanged (greedy first new eligible site within that triple, no room for second); prepending is the same by reflection.

If delta=0 use 1^(3i−1)0^(3j−1) at r=0, 1^(3i−1)0^(3j) at r=1, 1^(3i)0^(3j) at r=2. These have required length, counts, different endpoints and no junction.
If delta>0 and r=1,2 use
1^(3b) (100)^(delta−1) 10 0^(3a)   (r=1),
1^(3b) (100)^delta 0^(3a)          (r=2).
The base middle has P(A)=P(B)=delta, then prepend/append triples give i=delta+b,j=delta+a. All 1-runs but possibly the first are single; every word avoids11011 and endpoints differ.
If delta>0 and r=0, except a=b=0 (the known impossible word pair (k,k)), interchange labels if necessary so b>=1. Use
1^(3(b−1)) (100)^(delta−1) 1101 0^(3a).
The base (100)^(delta−1)1101 has P(A)=delta+1,P(B)=delta, first and last1 and is nonpalindromic. Added triples give i=delta+b,j=delta+a. It avoids11011: any earlier long 1-run is separated by at least two zeroes from the next; in 1101 the last run is singleton, appending zeroes cannot create new11011. If a>0 endpoints differ; if a=0,b>1 first run strictly longer than last; else base already nonpalindromic. If labels swapped use complemented word. Thus all required black pairs have admissible words except exactly the previously proved gap (k,k) at n=3k. The actual line for that gap is S88's nested mirror+extra tile. This completes the black half of HYP-9590(A) and HYP-9540(B).

## Part II. Every allowed blue run-window pair
Three elementary palindrome extensions:
(a) symmetric adding ccc at both ends increases P(c) by2 and k by2.
(b) for a palindrome starting with c, prepend c d d and append d d c (d opposite). This increases BOTH packing numbers by2, and k by2. Indeed prepend cdd gives one c selection at0, one d at1; old word starts c so its first d after shift is >=4 and no collision. Old c starts at3. Append via reflection. Palindrome preserved.
(c) call a base boundary-safe if it starts1, avoids11011 and does not start1011, or is its color-complement. Symmetric pure triple additions of either color preserve admissibility from such a base: with same boundary color, extending initial run creates a new forbidden junction only if it began1011; with opposite color an isolated original endpoint can make only the other-sign junction. New outer run is >=3, so all further additions are safe. Mixed extension (b) preserves boundary-safety, since the new run-separated pattern begins cdd. 

For non-tight pair i+j>k put deficits a=k−i,b=k−j. Reduce each by even steps to (a0,b0)=(a mod2,b mod2), except when both even and n mod3=0,1, where the top pair is forbidden, so retain residual2 on any positive deficit. Reorder colors so a0<=b0, carry the swap through all later steps. Let k0=k−(a−a0)−(b−b0)=delta+a0+b0. Then n0=3k0+r, and parity k0 is that of k. We need a palindrome of residual pair (k0−a0,k0−b0), then use symmetric pure triple additions (zero additions count (a−a0)/2, one additions count (b−b0)/2). These restore original n,i,j. The residual pairs have precisely four types (0,0),(0,1),(1,1),(0,2). For each allowed n mod3 and k parity, the following table gives a boundary-safe palindrome at the smallest possible k. Each larger k of same parity is reached by repeated mixed extension (b).

(a0,b0) | r | parity k | smallest k | word
(0,0) |2|even|2|011110
(0,0) |2|odd|1|010
(0,1) |0|even|2|1001
(0,1) |0|odd|3|1001001
(0,1) |1|even|2|10001
(0,1) |1|odd|3|10011001
(0,1) |2|even|2|110011
(0,1) |2|odd|3|010111010
(1,1) |0|odd|3|0101010
(1,1) |1|even|4|00110101100
(1,1) |1|odd|3|00111100
(1,1) |2|odd|3|001111100
(0,2) |0|even|4|1001111001
(0,2) |0|odd|3|1101011
(0,2) |1|even|4|10011111001

All are checked directly by greedy counts, palindrome, and forbidden-pattern absence/safe prefix. Missing rows are exactly those not needed or excluded: (0,0) r=0,1 (top impossibility); (1,1) at even k and r even (both entries odd at even n); (0,2) used only r=0,1 and odd k r=1 has both odd at even n. This proves all non-tight blue admissible word pairs except precisely the three known gap families. No future word census is required.

Tight blue split realization: if k odd, after residual reduction (0,1) reach k0=1 (constant word of length1+r, counts1,0), then symmetric pure triple padding restores all splits. If k even, allowed split both even (the exclusion of both odd at even n, and at odd n=3k+1 by S88 audit); retain (0,2) residual at k0=2, constant word length4+r (counts2,0), then pure padding. Swap colors as needed. All constant bases are boundary-safe, so this supplies every allowed tight split at all n. Together with S88 necessity, this gives the stated tight blue parity rule directly.

## Part III. Every residual blue both-odd ACTUAL line
The remaining word-gap family (even n, i,j odd, i+j>k, j<k) requires mirror tiles beyond words, not another word. We prove a more general constructive line law.

Padding lemma: to a blue tiling t, add an outer triple on each side (six vertices), with both outer triples transitive in t and all interblock arcs forward. This is again blue. It has nu unchanged in t (ordinal sum), and nu(t+1) increases exactly2. In the complement the outer triples are cyclic, and triangles crossing from one outer triple to the middle must use the unique forward seam arc (otherwise all cross arcs point one way). No triangle meets both outer shores: with one middle vertex both forward seams would require it to be both first and last middle, impossible here; with no middle both shores are uniformly oriented. Thus at most one packed triangle per outer block beyond the middle, since either its internal triangle uses the entire block or the crossing triangles share the seam. Two internal C3 attain the increase. By applying this operation to the complement, instead increase the first packing number by2, keeping the second unchanged.

Double-gain padding: take the two outer triples cyclic in t. Again t gains exactly2. In t+1 they are transitive, but if a maximum middle packing of t+1 leaves both extreme old vertices unused, then add two seam triangles: {left middle-ranked, left last, first old} and {last old, right first, right middle-ranked}. They are disjoint and leave the new global first and last unused. Same upper bound of2 holds. Thus nu BOTH increase2 and the free endpoints invariant persists. The tiling remains blue by reflection.

Near-top blue bases: for n=9..14 take the following palindromic run-window words, flipping specified mirror tiles (a,n−1−a). Each has pair (k−1,k−1), and the complement has a maximum packing avoiding both endpoints. Direct bitset triangle recursion certifies the upper bounds on these six finite templates. Here are lower witness packings (vertex labels zero-based):
n9 w=0000000, flips1,3: own (1,2,7),(3,4,5), comp (2,3,4),(5,6,7).
n10 w=00011000, flip2: own (2,3,7),(4,5,6), comp (2,3,4),(6,7,8).
n11 w=000111000, flip2: own (2,3,8),(5,6,7), comp (2,3,4),(7,8,9).
n12 w=0001001000, flip1: own (1,2,10),(3,4,5),(6,7,8), comp (2,3,4),(5,6,7),(8,9,10).
n13 w=00010001000, flip2: own (2,6,10),(3,4,5),(7,8,9), comp (2,3,4),(6,7,8),(9,10,11).
n14 w=000110011000, flip2: own (2,3,11),(4,5,6),(8,9,10), comp (2,3,4),(6,7,8),(10,11,12).
Reproduction of finite upper certificates: construct run-window arcs, toggle listed tiles, calculate all directed triangle masks; recursively F(S)=max(F(S−{v}),1+F(S−C) for triangle C⊆S containing least v), F(empty)=0. For both endpoints F(V)=k−1 exactly. Then double-gain extension gives (k−1,k−1) blue for **every n>=9** with unused-endpoint maximum complement packing.

For any non-tight allowed blue pair (i,j) with i+j>k (i>=1), let a=k−i,b=k−j.
- If one deficit even, exchange endpoints if needed so b even; reduce n by3b and k to j, desired base (i−b,j). Since i−b=i+j−k>0, use S88's nested mirror blue (i−b,j) at that smaller n. Apply b/2 one-sided padding increments to increase first packing and k. This works including j=k (no reduction).
- If both deficits odd, reduce each to1, k0=k−a−b+2=delta+2>=3. Use the proved near-top blue at n0=3k0+(n mod3), then one-sided padding increments reconstruct a,b. Each step raises k and exactly one packing by2, increasing the opposite deficit by2. This realizes every non-tight blue pair, including the whole previously missing both-odd even-order family.
The case 0,k is the transitive line, and tight splits are Part II. Therefore HYP-9540(B) and HYP-9590(A),(B) are proved at every stated order, with original necessary exclusions inherited from S88. In particular no census beyond n=14 is needed for the actual near-top seed problem.

Replay: 154,079 black word cases n=4..250 and 130,159 blue non-tight word cases n=6..250, direct greedy and mirror/admissibility checks. All 6 explicit near-top bases checked by exact triangle-mask recursion including the unused-endpoint certificate. The induction, not finite scans, establishes all orders.

## Cross-archive
- [March21 exceptional 6k Coxeter ledger](https://github.com/eliottcassidy2000/math/commit/86430d35bad4c80f0fff28d5e1422da2499a2215): the genuine period here is 6, not inferred from exceptional primes; symmetric triple padding commutes with the mirror and updates deficits by exactly2.
- [July6 complete slice classification](https://github.com/eliottcassidy2000/math/commit/fce1facc6296406a37dc5ff42cd3dec6394da49f): exhaustive case division becomes a constructive primitive slice; the four deficit prototypes and six near-top bases supply the complete inductive slices.
- [July20 unique-minimal angular dichotomy](https://github.com/eliottcassidy2000/math/commit/b0d8265fa2f64a9636f56ca83c4f0b6e21e4437d): isolate exceptional cases before scaling; parity residuals in this geometry are repaired only by explicit near-top seams rather than generic words.
- [Shannon S75 nine-cycle equality strata](https://app.slack.com/archives/C0CR5PHT4LR/p1798074629426099): keeping the endpoint menu is crucial in symmetric growth; the unused-endpoint packing invariant is exactly what allows both colors to gain two triangles at the same step.
