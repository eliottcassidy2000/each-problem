# S212: sharp Hamilton-cycle maximum at feedback vertex number at most two

Source: [binary comb and exact feedback-two construction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session212/cycle-bridge/PROOF.md). The comb gives all positive k by an O(log k)-order feedback-two tournament. Its fixed-size interval is not an extremal upper bound. The following closes the entire feedback-two extremum by a uniform finite middle-window argument.

**Theorem.** Let M_N be the maximum Hamilton-cycle count of an N-vertex tournament with feedback vertex number at most2. Put L=N−2, the length of a transitive remainder after deleting two apex vertices. For N≥6:
```
L=2r:   M_N = (2^r−2)^2+1,
L=2r+1: M_N = (2^r−2)(2^(r+1)−2)+2.
```
For N=3,4,5 the maxima are1,1,3. Thus the large sequence starts M_6=5,M_7=14,M_8=37,M_9=86,M_10=197. For N≥8 every extremal marked remainder has a single monotone boundary: when L even, both apices beat the first r chain vertices and lose to the last r; when L odd, there is one middle vertex beaten by exactly one apex, with r common wins before it and r common losses after it. Either apex arc orientation attains the maximum. In particular these maximizers have minimum in/outdegree at least2; no degree gate or sole-exit vertex is needed. Strongness follows from positive cycle count; feedback number is exactly2 where M_N>1 by S212's feedback-one bound.

## 1. Exact two-apex partition model
Any such tournament can be described by a transitive chain x_0,...,x_(L−1) with earlier beating later, and two apices a,b. Encode chain position i by type t_i=A_i+2B_i, where A_i=1 if a beats x_i and B_i=1 if b beats x_i. A Hamilton cycle anchored at a is uniquely
```
a, increasing subsequence S, b, increasing complementary subsequence C, a.
```
If S nonempty, the first S requires A=1 and last S requires B=0. If C nonempty, first C requires B=1 and last C requires A=0. Empty S requires a→b, empty C requires b→a. Thus every binary partition gives at most one cycle. This description is exact for all feedback-two tournaments, not merely the comb grammar.

In particular a type word of k initial 3's followed by L−k final 0's has HC=(2^k−2)(2^(L−k)−2)+1 for k,L−k≥1. To have both subsequences nonempty, both colors must occur in the initial block and again in the final block; exactly one of the all-one-color assignments is admitted by the apex arc. This candidate gives a deficiency D=2^L−HC of at most 4·2^r−5 for even L=2r and 6·2^r−5 for odd L=2r+1.

## 2. Uniform finite-window localization of an actual maximizer
If A_i=0 at index i, every assignment whose first S vertex is x_i is invalid. There are exactly 2^(L−i−1) such assignments (earlier all C, later arbitrary), regardless of the other constraints or apex arc. Ditto B_i=0 by exchanging colors. If A_i=1 at index i, every assignment whose last C vertex is x_i is invalid; there are 2^i such assignments (later all S). Ditto B_i=1. These are direct LOWER bounds on the number of invalid assignments, not union-bound estimates that could double-count.

Compare each to the candidate deficiency. For even L=2r, every i≤r−3 must have type3 since 2^(L−i−1)≥4·2^r>D, and every i≥r+2 must have type0. Thus all extremizers consist of p=r−2 leading type3 positions, a four-position undetermined window, then p trailing type0 positions. For odd L=2r+1, the same reasoning with 8·2^r>D forces p=r−2 leading type3 and p trailing type0 positions, leaving a five-position window. This holds uniformly at all r≥3; no empirical extrapolation. Only 4^4 or 4^5 middle words remain, even for astronomically many vertices.

## 3. Symbolic comparison on the bounded window
For each fixed middle word and apex orientation, the exact cycle count is a polynomial of degree at most2 in x=2^p for p≥1. After the type3 prefix, both colors have appeared in x−2 assignments; all-one-color states have multiplicity1 each. Their current last vertices have type3. The middle has fixed length and transfers these integer counts linearly. At the type0 suffix no new color can start. If both colors have started, there are x−2 assignments using both (making both last vertices eligible), and one each using just one color (requiring the other's old last vertex to have been eligible); if one color is missing only one continuing assignment is possible, with the apex orientation deciding whether the empty segment is legal. These suffix linear coefficients are affine in x. The product is quadratic, with integer coefficients.

Desired upper polynomials in x are16x²−16x+5 (even) and32x²−24x+6 (odd). The [exact standalone replay](https://github.com/eliottcassidy2000/each-problem/blob/913ae2108c6565591aa5235cbece59301d4320bd/chan-pak/archive-S212-feedback-two-extremum.js) recovers each actual quadratic from the exact recurrence at p=1,2,3 (x=2,4,8). The polynomial character is already proved above, so these evaluations are not extrapolation. For each middle word and apex orientation it checks all three coefficients of target minus actual in the polynomial variable x−2 are nonnegative integers. This is a finite coefficient proof uniformly for every x≥2. It also checks that every zero constant difference is identically zero: exactly the following words tie:
```
even: 3,3,0,0 (both apex orientations)
odd:  3,3,1,0,0 or 3,3,2,0,0 (both apex orientations)
```
All 512 even and2048 odd middle/orientation combinations pass. The small L=2,3,4,5 exhaustive word/arc census gives1,3,5,14, closing the base cases. L=1 (N=3) is immediate.

The DP uses per-color state 0=not yet appeared, 1=appeared but current last vertex not eligible, 2=appeared and current last eligible. Select each chain vertex for S or C, only allowing first use if A or B respectively is1; update last eligibility for S iff B=0 and C iff A=0. End states (2,2),(0,2),(2,0), with the last two controlled by the apex arc, count precisely the partition theorem.

Thus the exact extremal deficiency from the 2^L candidate binary partition universe is Θ(2^(L/2)); the four/five-position transition is forced, not a fit. The binary comb's complete interval proves every value up to about 2^(L−2), while the full feedback-two maximum is asymptotic to2^L. Attainability of the intermediate interval remains separate; nothing here asserts feedback-two order-spectrum nesting.

## Archive crosswalk
- [March21 opus S98 N-fold way and Bott boundary](https://github.com/eliottcassidy2000/math/commit/732c8102d90e0d258d96726eba7221fe36c7fdd5): finite structural cutoffs matter; our four/five central cells follow from explicit exponential charge and should not be inferred solely from numerical coincidences.
- [July3 mac-mini S26 compressed lcm-blocker census](https://github.com/eliottcassidy2000/math/commit/07374b0042ccd0f7bfe072dfcd3a9827f12929fb): isolate a residual family whose size stays bounded as scale grows. Here the deficit fence proves that boundedness and the polynomial coefficient check closes the residual exactly.
- [July18 boxeph S93 offset-AP rigidity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2442-from-boxeph-2026-07-18-boxeph-2026-07-18-s93-composi.md): stripping a forced coarse coordinate only helps if the remaining offset is truly bounded. Here every lost early/late bit carries an exponential lower-bound charge, so the remaining offsets really are four or five positions.
- [Shannon S167 exact faithful sheet actions](https://app.slack.com/archives/C0CR5PHT4LR/p1798069751291789): a central marker must survive the quotient. Our two apices retain the actual color assignments of chain subsequences; optimizing only unsigned counts would erase the one possible mixed middle type.

The unrestricted cycle maximum, feedback-two fixed-size range, and the separate Chan–Pak path-count conjecture remain open.
