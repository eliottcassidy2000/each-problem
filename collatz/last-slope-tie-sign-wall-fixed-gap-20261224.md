# Collatz: the last slope tie is bounded in the sign clock, not ordinary time

Connects the [two-coordinate capacity through ties](https://github.com/eliottcassidy2000/each-problem/commit/046e96f9455404bfe0e6afc9e540f4dfe2cc624c), [tie-free ordinary-time fence](https://github.com/eliottcassidy2000/each-problem/commit/0717a3a1e0339dcd7e0ecb08a32922f431fb6379), and [Ramanujan's optimal lower/upper area decision](https://github.com/eliottcassidy2000/math/blob/7f493eeefeb253eb7aa1abc578871b6b9e99a737/research/ramanujan-collatz-optimal-early-area-decision-prefix.md). We can now deal with a *fixed gap* while paying an unbounded depth price only on a short initial sign segment. This still needs a physical mass bound on that initial segment.

## Exact last-return wall

Let S_j be the mismatch count difference starting at 0 and A_j=sum_{i<=j}|S_i|. Suppose a full m-sign path has A_m>=a, where a>floor(m^2/4). If S_j=0, j is even, and the first j signs form a bridge. Therefore |S_i|<=min(i,j-i) and A_j<=j^2/4. The remaining area is at most (m-j)(m-j+1)/2. Hence every tie satisfies

    j^2/4 + (m-j)(m-j+1)/2 >= a.                    (1)

This is sharp separately for every j: monotone up then down on the bridge, then always outward. The expression is convex in j. Since its right endpoint is below a, the admissible even j form an initial interval. Let J be the largest admissible even j and take j0=J+1. Every high-area path is tie-free at all signs j0,...,m. The argument also works for actual area >=a observed with at most m signs, by padding arbitrarily if necessary. A late tie before or after that observation would contradict (1). A path need not produce all m further actual signs; this does not imply physical continuation.

For m=64,a=1300 last tie J=14 exactly: the maxima at j=14 and j=16 are 1324 and 1240. Thus only the first 15 mismatch signs can carry deterministic slope-zero waiting debt. There is no ordinary-time bound on those 15 signs here.

## Conditional suffix capacity at fixed gap

Fix Delta and N=X-Delta as before. Stop the initial ordinary read at the j0-th mismatch, with depth L and prefix-free cylinder C. Every high-area selected pair reaches j0 signs provided a>j0(j0-1)/2, as holds in the example. If not, use only the otherwise guaranteed subset. At C the actual starting coordinate for the two subsequent affine orbits is an odd-unit affine function of the unused residue. It is conditionally Haar, and the number of physical original starts in C is an interval length n_C in that unused coordinate. Let (r,b)=(|S_j0|,A_j0), both named by C.

From here use the fair radius DP, stopping on a tie or completing the remaining k=m-j0 signs. Let p_C be the probability of area >=a with no tie in that suffix. For z in (1,2) define the holding-moment majorant by

    M(r,0)=1, M(0,k)=1,
    M(r,k) = z^(q(r)+1)/(2(2-z)) [M(r-1,k-1)+M(r+1,k-1)]

for r>0, q(r)=nu_2(3^r-1). By the conditional hold law, the actual physical time through the tie or k-th new mismatch has z-moment at most M(r,k). This requires no independent hold assumption. We may also stop on the area upper or lower envelope; the simpler full suffix test suffices.

For h additional ordinary bits, each selected high-area pair in C either has completed a successful full suffix or still has an unfinished suffix. No tie before completion is possible by (1). If the physical orbits become equal without equal counts, the suffix may stay unfinished forever; it is covered by the unfinished event. In Haar measure with nonzero slope difference that exact equality has measure zero. Both events are measurable in the h extra bits; their total conditional Haar probability is at most p_C+z^(-h)M(r,k). Thus

    W_C <= 2^h ceil(n_C/2^h) [p_C+z^(-h)M(r,k)].

Here W_C is the actual selected weight in C, no independence or density premise.

Now suppose z^(-h)M(r,k)<=epsilon for every admissible initial radius. Normalize using the complete read depth. Since ceil(n_C/2^h)<=ceil(N/2^(L+h)), the inequality summed over C yields

    sum_{selected x} w_x/[2^(L_x+h) ceil(N/2^(L_x+h))] <= p_full+epsilon.      (2)

Indeed the left contribution per C is <=2^-L(p_C+epsilon), and the raw prefix Haar weights sum to at most one. The law of the initial j0 signs on cylinders that actually reach j0 is a subprobability dominated by the fair sign-word measure: truncate at a finite horizon, pad by independent fair signs on failures, and increase the horizon. By (1), every fair full sign path with high area survives the no-tie restriction after j0. The fair average of p_C is therefore exactly p_full if all fair first words are taken, and the Haar subprobability average is at most p_full. This proves (2), even if the selected initial prefixes are nonpredictably chosen.

In particular every later slope-zero return has been eliminated from the long-depth price of a fixed-gap certificate. We now only need the initial L_x values, not the actual full correction threshold. A finite cap l on those prefixes would give a physical mass bound via 2^(l+h)ceil(N/2^(l+h))(p_full+epsilon); the paper's permanent bank does not currently supply that cap or enough initial weighted mass.

## Example and exact replay

m=64,a=1300,j0=15, h=350, z=5/4. The remaining k=49 moves have moment tails z^-350 M(r,49)<3.2e-11 for every r=1,3,...,15. Thus the bracket in (2) is less than 0.000005705754, within 0.0006% relative of the full fair area tail 0.0000057057218838015965. Exactly the same full tail is recovered by summing the killed suffix DP over the fair 15-sign states: numerator 105251991346252 over 2^64. There are 204 initial radius/area states; the largest conditional tail is at (15,120), about 0.0131546, so a uniform per-prefix probability bound would be much worse. The weighted sum is essential.

Integer moment replay: let D=6*4^7, where 7 bounds q for all relevant r before a transition. For each recursion use the numerator under denominator D^k. At k=0 numerator=1 and r=0 numerator=D^k. At r>0 multiply the sum of child numerators by 5^(q+1)*4^(7-q). For all eight starting r the integer check

    numerator(r,49)*4^350*10^12 < 32*D^49*5^350

passes (968 memoized nonterminal states). The sign DP uses integer path counts on (r,b,j); kill r=0 in the suffix and impossible U, count b>=1300 at j=64. A full replay gives the numerator above in 86821 memoized suffix states.

## Archive lenses

- [Bott-backbone concentration](https://github.com/eliottcassidy2000/math/commit/869e09776e381f9b20e9105558a556dd0e158a46) separates many nominal connections from concentration on a few classes. The initial cylinder burden remains concentrated if the selected bank has very late first returns.
- [Cyclotomic Fejer clearance](https://github.com/eliottcassidy2000/math/commit/78f7384256377a8c57f60ca026136ce7453bc02b) distinguishes boundary clearance from a global proof. The convex bridge wall here is an exact clearance beyond the 14th mismatch, not beyond a physical time.
- [Radial multiplicity correction](https://github.com/eliottcassidy2000/math/commit/364ee33ce98f3e9d55f5cd38b4a0b52d83ec8a96) distinguishes a radius index from the multiplicity it carries; here the prefix state probability must be weighted by the actual fair sign counts rather than maximizing one exceptional radius.

Next: price the actual early slope-zero intercept waits (no more than seven return positions in this extreme-area example), or show the permanent pair bank cannot concentrate in deeply stopped initial cylinders. Collatz remains open.
