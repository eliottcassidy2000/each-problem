# Stable partition law for almost difference-closed speed banks

Chronological transfer 2563. The [S42 checkpoint](https://github.com/eliottcassidy2000/math/commit/60c906268062cac92c540f868bdef2c469ece6f6) is mostly session-state cleanup; its actual handoff is [THM-560 and sporadic mechanism](https://github.com/eliottcassidy2000/math/commit/81c10ec1). The exact structured locus is difference-closed AP dilates, and the Goddyn–Wong exception is not difference-closed. Here we quantify how far near-closure alone can go, using the literal missing-pair register from the archived [Schur deficit](https://github.com/eliottcassidy2000/math/commit/9b4721f5e2c37669bfc45f3d06a43910ed802164).

For a finite set S of k distinct positive integers, write t for the number of unordered pairs x<y in S with y-x not in S (multiplicities of occurrences, NOT the number of distinct missing differences). Let d=min S. The t=0 case is precisely d*[1,k].

## 1. Stable structure: every speed is a multiple of d

Split S into maximal chains of spacing d; these are the components under steps ±d. The root of each chain other than the one starting d has missing predecessor x-d and gives a distinct bad pair (d,x). Therefore there are at most t+1 chains. Let ell be the longest chain length and u the initial chain length (d,2d,...,ud). A difference j*d for 1<=j<=ell-t-1 occurs in at least ell-j>t pairs on the longest chain, hence cannot be missing. It follows that u>=ell-t-1.

Assume u>3t/2. If a nonmultiple exists, let b be the smallest nonmultiple of d in S. If b>u*d then (jd,b), 1<=j<=u, all have missing positive nonmultiple differences below b, impossible. Otherwise let q=floor(b/d)<u. Exactly q pairs against multiples below b have missing positive differences below b, so q<=t. Among u-q positive differences jd-b above b, at most t-q are missing. Thus at least u-t distinct nonmultiples y<ud belong to S. Each lies strictly between two consecutive initial multiples jd,(j+1)d (both present, since y>=d and y<ud). Both of these pairs with y have differences strictly between 0 and d, hence are bad. These pairs are distinct over y, giving at least 2(u-t)>t bad pairs, contradiction.

In particular, if

k > (t+1)(t + floor(3t/2) + 1),

then ell>=ceil(k/(t+1)) and u>3t/2, so every speed is a multiple of d. This threshold is sufficient, not asserted optimal.

## 2. Stable classification by partitions of t

Assume all speeds are multiples of d and u>t. Normalize by d. The initial chain is [1,u]. Write M=max S, H=[1,M] minus S, r=|H|, so M=k+r. For any gap of g missing integers between chains, let b be the first integer of S after it. The pairs (j,b), 1<=j<=min(g,u), have missing differences. Since u>t we cannot have g>t; summing g over distinct chain starts gives r<=t.

For a hole h in H there are M-h potential pairs (x,x+h) in the full interval [1,M]. Removing all holes erases at most 2r of them, so M-h<=t+2r<=3t. Under the stronger stable threshold

k > (t+1)(4t+1)

we have u>3t. Thus every possible lower endpoint x<=M-h is in the initial chain. The only erased pairs at distance h are those with upper endpoint another hole h'>h. Therefore the deficit is EXACTLY

t = sum_(h in H)(M-h) - binom(r,2).

Write the positive top distances b_1<...<b_r, b_i=M-h_i sorted in increasing order. Then c_i=b_i-(i-1) are positive weakly increasing integers of sum t, i.e. a partition of t. Conversely for every partition c_1<=...<=c_r of t, set M=k+r, b_i=c_i+i-1, and delete holes M-b_i from [1,M]. Under the stable threshold these are distinct positive holes near the top, all lower endpoints in the exact count are present, and the same formula gives deficit t. The normalization min=1 and cardinality k hold, and scaling by arbitrary d preserves all bad-pair marks. So for each fixed t and all k above the displayed threshold, the NUMBER of normalized types is exactly p(t), the ordinary partition function. No infinite search over arbitrary speed values is needed in this range.

Further, if t>0 in the stable range, at least one hole h<=k exists (there are only r-1 possible holes above k since M itself is present). Every hole is close to the top, with 2h>M. Therefore no speed in normalized S is divisible by h. The explicit time 1/h (or 1/(dh) before normalization) gives min distance >=1/h>=1/k>1/(k+1). Hence all these almost-closed nonzero-deficit types are STRICTLY above the LRC threshold.

## 3. Smaller exact first two defects

Deficit one is classified for EVERY k>=4. There are exactly two d-chains since one means zero defect. If the initial chain had length one, the other would have length>=3 and contain a pair of difference 2d, absent from S (2d cannot be the start or member of the separated second chain). This is a second bad pair besides (d,b). Thus u>=2. If b, the second root, were a nonmultiple of d, the pair (2d,b) would give a missing positive difference (below d if b<2d, or nonmultiple below b otherwise). So b=(u+g+1)d for a positive gap g. The (2d,b) pair forces g=1; if the second chain length were at least two, (2d,b+d) would hit the sole gap, another bad pair. Hence the unique normalized type is [1,k-1] union {k+1}, with witness 1/k.

For deficit two and k>=13, the normalized types are exactly the two partitions of 2:
[1,k-2] union {k,k+1}, and [1,k-1] union {k+2}.

Proof: there are two or three d-chains. With two, ell>=7 gives u>=4; Section 1 prohibits any nonmultiple, and u>t gives at most two holes. With three, ell>=5 gives u>=2, and both bad pairs have already been used by the distinct starts against d. If a nonmultiple exists, its minimal root b makes (2d,b) an additional bad pair exactly as before (if b<2d then difference<d; if b>2d the nonmultiple is below minimal b). Thus all are multiples. Also any gap length>=2 would give an additional bad pair with 2d, so both gaps have length one. In either case M<=k+2; each hole satisfies M-h<=6 from the crude pair bound, so all holes lie above 6 since k>=13. Then all lower endpoints in the exact sum formula are present. The partitions of 2 are [2] and [1,1], giving precisely the two types above. They have strict witnesses 1/(k-1) and 1/k respectively.

At k=13, the defect 1 type has speeds {1,...,12,14}, and defect 2 types {1,...,11,13,14} and {1,...,12,15}. Their displayed witnesses give at least 1/13, 1/12, 1/13, respectively, all strictly >1/14. The sporadic GW tight set is not in these first two deficit sectors.

## Replay

Generated every partition for t=0,...,10 at the respective first integer above the stable threshold: k=2,11,28,53,86,127,176,233,298,371,452. Direct pair enumeration confirms all 139 constructed examples have the exact stated deficit. Counts are 1,1,2,3,5,7,11,15,22,30,42. An independent finite set scan for primitive k=4,...,8 with max<=16 checked 38,337 sets, finding exactly the five normalized defect-one types (one for each k). The structural proofs above do not depend on those bounds.

This strengthens the structured half of the exact-tiling problem for a literal near-closure register. It is NOT the unrestricted LRC, the full tight locus, or a classification of all equal-energy sets. In particular a small count of DISTINCT missing difference values is not interchangeable with the bad-pair deficit analyzed here.
