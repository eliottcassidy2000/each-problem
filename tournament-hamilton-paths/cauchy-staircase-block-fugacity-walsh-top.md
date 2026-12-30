# All-fugacity matching Walsh vanishing and exact staircase block polynomial

Chronological transfer 1504, Oracle May16 S2 [archive](https://github.com/eliottcassidy2000/math/commit/34053d3a6ae56dc3159139c9bfd49c05a5c3cc5d). The historical top-Walsh conclusion is true, but its proof incorrectly assumed that all internal block orientations preserve crossing validity at a fixed order. The archive also asked whether the independence-polynomial statement holds at every fugacity. Yes, more generally for every fixed perfect-matching cube, with no staircase assumption.

## All fugacities and every matching cube

Take any tournament on 2k vertices in which only the k arcs of a named perfect matching vary, and fix all other arcs. Let P_a(t)=Σ_{odd cycle packs in T_a} t^{number of cycles}=I(Ω(T_a),t) with odd directed simple cycles as conflict vertices. Consider the Walsh sum over all a of (-1)^{Σa} P_a(t), a polynomial identity over Z[t]. Expand by named cycle packs. A pack can depend only on the matching arcs it actually uses. If it omits a matching edge, sum over that bit cancels its contribution. If it uses EVERY matching edge, all 2k vertices belong to the pack, and every chosen odd cycle contains both endpoints of each matching edge it meets. Each cycle therefore consists of whole pairs, hence has even vertex count, a contradiction. Thus the Walsh sum vanishes identically. Substitution t=2 gives the Hamilton-path identity under the odd-cycle packing formula. This is not a claim that arbitrary Hamilton count interpolations at other t are path counts; the polynomial object is explicit.

More generally let S be a set of k−j marked matching arcs. Its Walsh coefficient of P_a(t) can only receive contributions from packs containing every matching edge in S. Each odd cycle of such a pack has an odd number of vertices not paired by S; hence it consumes at least one of the 2j unmarked vertices. There are at most 2j cycles. Therefore for each Walsh degree k−j, the fugacity degree is at most 2j. In particular the degree-(k−1) Walsh bank consists only of linear and quadratic fugacity terms (for k≥2); its linear terms use exactly one unmatched vertex if the cycle contains all selected pairs, and its quadratic terms use both unmatched vertices, one in each cycle. No high-order cycle counts survive this named read. The general upper bound is literal, independent of the orientations of the crossing arcs.

## Correct signed block calculation and full orientation fugacity

For the interleaved staircase, a bit a=1 gives block D→R and bit a=0 R→D. For a full block-order permutation p₁,…,p_k, two consecutive blocks with bits (1,1) are forbidden; (0,0) always allowed; mixed bits require p_j<p_{j+1}. Let B_k(q) sum q^{number of 1-bits} over every valid full-block Hamilton path and its unique bit assignment. Fix a word with no consecutive 1s. The only constraints on its block-order permutation are increasing chains joining adjacent mixed bits. Cut at 00: each connected chain is an alternating word, and its r distinct labels have one ascending order among r! possible orders. Thus its EGF contribution is its bit weight times z^r/r!.

Put
```
A=Σ_{j≥0} q^j z^(2j+1)/(2j+1)!,
C=Σ_{j≥0} q^j z^(2j)/(2j)!,
L=A+C−1.
```
An internal chain starts and ends in 0, giving A. Either end chain with its internal end 0 contributes L. A single alternating chain gives (1+q)A+2(C−1). Separate sequences with one chain or at least two; the all-size EGF becomes
```
Σ B_k(q) z^k/k! = 1+(1+q)A+2(C−1)+L²/(1−A)
                 = 1+(1+q)A/(1−A)
                 = (1+q A)/(1−A).
```
The simplification uses C²−qA²=1, formally valid even at q=0 or −1. Thus B_k(q)/(1+q) is a nonnegative integer polynomial for every k≥1; its coefficients count ordered odd block compositions weighted by multinomial counts, with q^{(k−#parts)/2}. At q=−1, exact cancellation follows, unlike the archived all-orientations claim. At q=0, B_k(0)=k!; at q=1, A=sinh(z). The polynomial is not the full H generating polynomial: it counts only paths using all matching arcs, precisely the paths relevant to the highest mixed Walsh coefficient.

Direct replay for k=1,…,7 gives B coefficients:
1,1;
2,2;
6,7,1;
24,32,8;
120,180,61,1;
720,1200,512,32;
5040,9240,4746,547,1.
Enumerate permutations, then bit words on consecutive blocks, reject 11 or mixed descents, count by weight. Independently expand the ordered odd-composition formula; all agree.

Archive lenses: [the earlier all-zero staircase run families](https://github.com/eliottcassidy2000/each-problem/commit/fca183da4e905ab4f7c272af374c6e14d1180cc3) distinguish constrained block order from an arbitrary alternating sequence; [named odd-cycle overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) retains literal cycle occurrences; [Zeckendorf Ferrers split cube](https://github.com/eliottcassidy2000/math/commit/7760b5b795ff60d6657f6b7aaf068307ef8d6c2e) gives the odd-chain boundary interpretation. The peer's [Fano full swap kernel](https://github.com/eliottcassidy2000/each-problem/commit/1276f752a30da97c353695369cc4e37fb3f92642) similarly warns that global relations may arise at the observation level despite independent input bits. No global Chan–Pak theorem is implied.
