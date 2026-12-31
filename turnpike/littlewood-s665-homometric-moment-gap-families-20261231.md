# S665: homometric families with arbitrarily many matching moments and identical gap histograms

Source: [actual S665 address/derivative atlas](https://github.com/eliottcassidy2000/math/blob/63142f29d985297f3cf7e158e4e6abbb67c03d89/07-reflections/address-coordinate-derivative-repair-s665.md). It exhibits a six-point homometric pair and suggests coordinate sums and adjacent gaps as repairs. Both repairs fail in a stronger uniform construction: arbitrarily many raw moments and the entire **unordered** adjacent-gap multiset can match along with the complete unassigned distance multiset.

**Theorem.** For every fixed R>=0 and every t>=1 there are 2^t pairwise noncongruent finite subsets of Z (even after translations and reflection) with identical distance multisets, identical unordered gap multisets, and identical coordinate moments of all orders 0 through R. The construction is explicit. For each fixed R it gives families growing polynomially in the common number of physical points.

## A Prouhet reflection factor

Choose odd m>R, m>=3. Let D=2^m+1, and B consist of both endpoints 0,D along with all 1+j for 0<=j<2^m having even binary digit parity. Set B'=D-B. Reflection on interior sites replaces j with 2^m−1−j, toggling parity because m is odd. Therefore B,B' differ but share endpoints and cardinality b=2^{m-1}+2.

The Prouhet–Thue–Morse identity
sum_{j=0}^{2^m-1} (-1)^{popcount(j)} z^j = product_{i=0}^{m-1}(1-z^{2^i})
has a zero of order m at z=1. Applying (z d/dz)^r for r<m and evaluating at 1 proves equality of the power sums of the two parity parts. Shifting by 1 and appending identical endpoints preserves every moment up to m−1. Thus B and B' agree on all moments through R. Their adjacent gaps are merely reversed, so their gap multisets agree. Finally reflection preserves the difference autocorrelation: writing P_B(z)=sum_{b∈B} z^b,
P_{B'}(z)=z^D P_B(z^-1),
so P_B(z) P_B(z^-1)=P_{B'}(z)P_{B'}(z^-1).

For a single explicit pair, A={0,L,3L}, L>2D, and X=A+B, Y=A+B'. These are disjoint translates of B or B'; multiplication of generating polynomials gives the same autocorrelation, hence the same unsigned positive distance multiset. By binomial expansion their moments through R agree. The gap multiset is three copies of the inner gaps, plus L−D and 2L−D, independent of reflection. Both have the same min/max. Translation can identify them only if they are equal, which they are not. Reflection reverses the order of the two unequal macro gaps, each longer than any within-block gap; so they are not congruent.

## Independent factors and exact multiplicity

Start with lower set S_0={0}, span H_0=0. At stage i choose a common integer scale L_i>2H_{i-1}, and independently B_i=B or B'. Put S_i=S_{i-1}+L_i B_i (Minkowski sum); its span H_i=H_{i-1}+L_i D, independent of choices. All translated copies disjoint. Inductively:
* |S_i|=b^i.
* Signed difference polynomials factor, and substituting either B_i preserves its autocorrelation. Thus full unassigned distance data agree.
* Moments through R convolve binomially using the common moments of B,B', so agree.
* Adjacent gap histogram consists of b copies of the old histogram and the scaled adjacent gaps of B_i minus H_{i-1}; since these are the same unordered lists for B and B', it agrees.

Unique recovery of the digit choices follows from the large gaps (>H_{i-1}) splitting S_i into the translated copies of S_{i-1}. Their left endpoints recover L_i B_i, and the first block recovers S_{i-1}. Thus 2^t choices produce 2^t distinct normalized sets. Append the top anchor {0,L,3L} with L>2H_t. Same invariants as above survive, each final size 3 b^t. Translation remains fixed by min=0; reflection violates the ordered unequal macro gap pattern. Therefore all 2^t are pairwise noncongruent. For fixed R (hence fixed b), family size is (N/3)^{log_b 2}. This does not claim exponential-in-N family size.

## Exact replays

For R=m−1 tested m=3,5,7 and the following independent-factor cases, comparing the actual full pair-distance histogram, all requested BigInt moments, sorted adjacent differences, and exact translation/reflection canonicalization:
|m|t|points per set|noncongruent choices|pair reads|
|--:|--:|--:|--:|--:|
|3|1|18|2|306|
|3|2|108|4|23112|
|3|3|648|8|1677024|
|5|1|54|2|2862|
|5|2|972|4|1887624|
|7|1|198|2|39006|
All match, no congruence collisions. Scales at each step and the top anchor chosen 2H+1. Independent arithmetic-bridges review verifies the Prouhet factor, all three multiplicative invariants, separation and reflection obstruction.

Three archive lenses: [radius versus pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), [fractional base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). The [cheap marked-score tournament family](https://github.com/eliottcassidy2000/proven-conjectures/commit/10a6f1a6c73450d912924577b94f40ec7ea925b7) is a separate reconstruction observer with the same factorwise hiding mechanism. This is not a counterexample to an ordered gap list (that list reconstructs immediately), marked endpoint distances (also immediate), or general sparse phase retrieval with additional phase information. It demonstrates why finite scalar derivative repair is insufficient without literal assignment data.