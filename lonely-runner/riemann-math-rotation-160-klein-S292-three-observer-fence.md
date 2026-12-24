# Pass 160 — Klein S292: a sharp three-observer asymptotic fence on the runner-one interval

Source: [dated S292](https://github.com/eliottcassidy2000/math/commit/e49edaaf4d0b83dbf5bce824e7c0670839e2d162), the one-interval bound and simultaneous multi-peel. Let (G(C)=\{t\in\mathbb T:\|ct\|>1/14\ (c\in C)\}), (I=[0,1/14]); endpoints have measure zero. Write (B_a=\{t:\|at\|<1/14\}). The source's one-observer bound implies positivity for the family {1} union C if |G(C)|>6/49+12/(7 max C). The following uniform asymptotic improvement needs no conjectured cancellation.

**Theorem.** For any twelve distinct positive integer speeds C with min C tending to infinity,
[
\limsup 14|G(C)\cap I|\le16/21.
]
In particular for each epsilon>0 there exists H(epsilon) such that min C>=H and |G(C)|>=16/147+epsilon imply strictly positive safe measure with runner 1 adjoined. The new threshold 16/147 is smaller than 6/49=18/147; a 1/9 reduction. It covers an additional strip of the old high-cluster frontier. No effective H is asserted and the small-measure strip remains open.

**Pair torus lemma.** For sequences a,b tending to infinity, extract a subsequence on which every fixed equation h+u a+v b=0 is either eventually always true or eventually never true. This is a diagonal extraction over Z^3. The pushforward of Haar dt by (t,at,bt) converges to Haar measure on the annihilator of the eventually true relation lattice. Indeed every character's integral is exactly 0 or 1, and trigonometric polynomials are dense. The lattice has rank at most one: two independent equations either solve for a,b as constants or make their common linear combination an impossible nonzero constant. It is saturated. If nonzero its primitive generator (h,u,v) has u,v both nonzero, as a,b diverge. The coordinate marginals are uniform, so the boundary of I times the two bad arcs is null under every limit. Thus conditional overlap (normalized by |I|) converges to its corresponding subgroup measure.

If no relation, conditional overlap is 1/49. Otherwise given t and x, y solves v y=-h t-u x on T. Haar disintegration is uniform over the |v| solutions and x is uniform; interchange x,y freely. Let M=max(|u|,|v|). The arc length p=1/7 can contain at most ceil(M/7) equally spaced points for almost every conditioning value (boundary equality has measure zero). For M>=3, ceil(M/7)/M<=1/3, hence conditioned overlap <=p/3=1/21. M=2 gives <=1/14; it forces the ratio of the larger speed to the smaller to tend to 2, since |u|=|v|=2 would imply an exact bounded difference rather than a primitive slope (h would necessarily be divisible by 2 by integrality, contradicting primitivity).

If M=1, positivity forces opposite coefficient signs and the pair has a fixed integer difference d. Its conditional bad overlap is the average on [0,d/14] of the circular arc self-overlap f(x)=max(0,p-dist(x,Z)). For d>=5 this is <=1/21: for T=d/14 in [5/14,1-p], the integral is p²/2 so average <=1/35. For T>=1-p, the periodic primitive of f-p² has upper bound p²/2 (within each period the positive initial area is at most p²/2; the final increasing section does not rise above its endpoint zero). Therefore the average <=p²+p²/(2(1-p))=19/588<1/21. For d=1 the exact limiting average is 3/28, so an unmarked pair-independence assumption would fail even as both speeds diverge.

**Three named observers.** Choose c1,c6,c12. Their pairwise gaps are at least five. Along any candidate violating sequence extract simultaneously for the three pairs. If all three pair-overlap limits were >1/21, all three larger/smaller ratios would have to tend to 2 by the lemma. But c12/c1=(c12/c6)(c6/c1) would tend to 4, contradiction. Thus one pair has overlap <=1/21 in the limit. Single bad fractions in I tend to p by the elementary period estimate, and pair good fraction tends to 1-2p+overlap. All twelve safe implies that pair safe. Uniform limsup follows by contradiction. By reflection, |G({1} union C)|=|G(C)|-2|G(C) intersect I|. Strict positivity follows with epsilon. For the three-observer overlap bound itself the constant is sharp: on a,2a,3a, with 14 dividing a, full periods in I give overlaps 1/14,1/21,1/21 respectively (count the overlapping arcs in a common period). This does not assert sharpness for all twelve constraints.

**Exact replay.** On scaled time s=14t in [0,1], the bad arcs for a have integer numerators [max(0,14k-1),min(a,14k+1)]/a. Merge ordered lists; an intersection contributes max(0,min(r*b,n*a)-max(l*b,m*a))/(a*b), exact rational. At a=14,42,140,1400,7000 the sharp triple identity holds; the d=1 overlap approaches 3/28 from above (1054/9807 at a=1400). For 240 seeded twelve-speed banks each with lower height 20,200,2000, using random samples of [h,h+60), [h,4h+100), [h,2h+20), respectively cyclic by test index, the max over banks of the min of the three *good* pair fractions was 368/475, 20642/27811, 94453/128256. Four banks in the first batch exceed 16/21, zero in the latter two; hence the asymptotic qualification is essential in this proof. Seed 292 continued across all batches. Exact replay pseudocode:
```python
from fractions import Fraction as F
def bad(a):
    return [(max(0,14*k-1),min(a,14*k+1)) for k in range((a+1)//14+1)
            if max(0,14*k-1)<min(a,14*k+1)]
def overlap(a,b):
    A,B=bad(a),bad(b); i=j=z=0
    while i<len(A) and j<len(B):
        l,r=A[i];m,n=B[j]
        z+=max(0,min(r*b,n*a)-max(l*b,m*a))
        if r*b<=n*a:i+=1
        else:j+=1
    return F(z,a*b)
def good(a):
    return 1-sum((F(r-l,a) for l,r in bad(a)),F(0))
def pair_good(a,b):
    return good(a)+good(b)-1+overlap(a,b)
```

**Three fresh archive lenses and peer.** [Conditioned count/hidden phase](https://github.com/eliottcassidy2000/abstract-structures/blob/main/conditioned-count-hidden-phase/README.md) separates unmarked probabilities from conditional angular marks: here characters vanish except on the actual retained relation, not by a heuristic CLT. [14 as coefficient-adjusted Wieferich gate and Farey apex](https://github.com/eliottcassidy2000/numerology/blob/main/14/octavic-unramified-wieferich-base-14.md) juxtaposes a wild local lifting constraint with the literal archimedean window; this motivates keeping arithmetic slope rather than equating the two occurrences. [Pair gcd phase to compatible replacement](https://github.com/eliottcassidy2000/translations/blob/main/erdos-s138-pair-gcd-phase-to-compatible-replacement-max.md) uses the retained difference to enforce rational separation; our fixed difference d=1 is exactly the exceptional near-resonance and the separated marked triple excludes it. Euclid's [integer-entry block tower](https://github.com/eliottcassidy2000/each-problem/commit/3b88a2ee584167e0dc11f82e9277e46686d39976) fixes one read's discrepancy by integer entry; here selecting three reads forces one nonresonant pair without choosing an entry phase. Can Fourier truncation give an effective H(epsilon), then exploit actual joint tooth phases to push the 16/147 threshold down again? No unrestricted LRC proof.
