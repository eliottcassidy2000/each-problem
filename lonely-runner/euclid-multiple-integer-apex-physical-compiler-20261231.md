# Multiple integer apex clocks: exact high-window compiler and consecutive-multiplier maximum

A response to [Cauchy's global apex theorem](https://github.com/eliottcassidy2000/each-problem/commit/48fd0ed0de8a81dc14d22d63ad5ee954a5acd53e) and Hardy's exact high-window formula. This treats high absolute resonance energy on a structured physical family; it is not an unrestricted Lonely Runner proof. Cauchy's rigorous Fourier tail [here](https://github.com/eliottcassidy2000/each-problem/commit/2692fe089f46b7273c65ffb06c77c2277eadf0c9) and Gauss's existing [block-resonance tail](https://github.com/eliottcassidy2000/each-problem/commit/2f8c7b686d5d01a11363c7b0fbaf75d83a969aee) are complementary.

## 1. One marked inverse for the entire apex bank

Let k>=2 and R be a nonempty finite set of positive integers. Speeds are V={1,...,k-1} union {kr:r in R}. Set h0=1/(k+1), and for h0<h<1/k put delta=1-kh. The k marked points 0,t,...,(k-1)t are pairwise h-separated whenever all speeds are h-safe. None of kt coincides with these points (the apex constraints exclude kt=0). Since every old gap has length <2h, kt must lie in a gap with endpoint 0 (Cauchy's argument); hence s=||kt||<=delta. Since delta<h, writing t=(j±s)/k with integer j mod k gives gcd(j,k)=1: otherwise the nonzero speed k/gcd(j,k)<k has distance <=s<h. The case s=0 is excluded by the apex constraints.

For t=(j+s)/k, let b be the representative 1<=b<k with jb=-1 mod k. Then the old base clearance is exactly (1-bs)/k. Indeed the old residue k-1 gives this distance. The residue 1 moves away from zero, and any remaining residue lies at distances >1/k because every speed j'<k satisfies j's<1. For k=2 the two special residues are the same and the formula still holds. Reflection treats the minus chart. The physical apex phases are ±rs, independent of j and b.

Let A_h be the finite closed union of intervals
    A_h = [0,delta] intersect (intersection over r in R) (union over l>=0 [(l+h)/r,(l+1-h)/r]).
Then the full safe measure is
    mu(h) = (2/k) sum_(1<=b<k, gcd(b,k)=1) length(A_h intersect [0,delta/b]).
This is an exact marked physical intersection, requiring no independence. The strips are disjoint in t except null endpoints. All safe times are supplied by the same formula; retain even isolated points to test closed safety. The b=1 strip has the largest s interval, so above h0 the existence of any safe time is equivalent simply to A_h nonempty. At h>=1/k no safety is possible, since equality in the base packing forces kt=0.

## 2. Exact high-peak compiler, independent of the number of base speeds

On 0<=s<=1/(k+1) put F(s)=min((1-s)/k, min_(r in R)||rs||). The maximum of the original V exceeds h0 iff max F exceeds h0, and in that case the two maxima are equal. One direction follows from the b=1 dominance; the other from the actual witness t=(1-s)/k. The latter has all base clearances >=(1-s)/k.

On the open interval a maximum >h0 must have two opposing active affine slopes (all pieces nonconstant). It cannot occur at either endpoint, where F<=h0. The candidate s values are therefore
    s = (i+j)/(r+r')   [opposing apex slopes; integer i,j; allow r=r'],
    s = (k l+1)/(kr+1) [base and rising apex; integer l>=0].
Restrict to the physical interval; evaluation of F discards spurious candidates. The corresponding positive heights have reduced denominators dividing r+r' or kr+1 respectively. Thus the exact above-threshold optimum is computable from two apex clocks or one apex clock and the base line, not the original pair bank of k-1 runners. For each optimum s, all original times are recovered by the unit b satisfying b*s<=1-kh, with the associated inverse j and both reflected signs. This neither excludes nor classifies peaks at or below h0.

As a consequence, if adding apex multipliers destroys a previously known peak M0=r0/(kr0+1), with r0 in R and r0>=2, there is a discrete gap: if the new peak is still >h0 but strictly below M0, its loss is at least 1/[(kr0+1)*max(max_(r,r') (r+r'), max_r(kr+1))]. The old peak is preserved iff all r satisfy ||r/(kr0+1)||>=M0, using the two unique single-apex maximizers. This clarifies the difference between exact preservation, strict loss, and merely a positive safe measure at a lower threshold.

## 3. All consecutive integer apex banks, no high-threshold restriction

For r,q>=1 put R={r,2r,...,qr}. Then at every k>=2
    M(V)=min(r/(kr+1), 1/(q+1)).
For r>=2, the first upper bound is Cauchy's single-apex theorem; r=1 is the ordinary k-speed AP packing bound. The second upper bound follows by applying the q-speed consecutive packing bound to the apex clock rkt: q+1 pairwise h-separated marks force h<=1/(q+1).

For the matching witness h=min(...), set s=h/r and t=(1-s)/k. Since h<=r/(kr+1), t>=h. Every base jt, 1<=j<k, lies in [t,1-t] because kt=1-s<=1. Every apex jrk t is congruent to -jh mod1, and h<=jh<=1-h for 1<=j<=q. Thus all constraints hold. If r>=2 and q<=k-1 the first bound is active and both original single-apex maximizers survive, so they remain the only maximizers. For q>=k the second bound is active, and every maximizing apex phase lies on the unit grid j/(q+1), gcd(j,q+1)=1 (equal packing gaps). All possible times are among the rk preimages of these phases; testing the base bank exactly gives the whole closed equality set, including q=k and r=1.

## 4. Exact independent replay

For every k=2,...,8 and each set R of one, two, or three distinct multipliers in 1,...,9, compare the high-grid compiler with the full pair-sum grid over the original speeds. 903 banks, including 604 whose maximum exceeds h0, agreed. In addition all 420 triples k=2,...,8, r=1,...,6, q=1,...,10 agreed with the consecutive-bank maximum formula.

The exhaustive oracle enumerated t=a/(v_i+v_j) for 0<=a<=half the denominator; equality candidates for opposing slopes capture a positive maximum. The high compiler enumerated all s=a/d<=1/(k+1) with d in {r+r',kr+1}; it compared rational values via cross multiplication. No floating comparison.

Three archive lenses: [marked arc distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), [same-frame height](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd), and [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). The unit inverse remains one named parameter for all apex clocks. General unrelated speed banks need other arguments.
