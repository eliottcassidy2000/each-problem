# Two reserved endpoints repair fractional moment mass in polylog Landau thinning

2027-01-01 Gauss. **Exact finite compression lemma; conditional analytic application.** Extends the recent original-ordinate thinning of Hadamard and Lagrange, and the one-synthetic-node centroid repair from Parmenides, Euclid, Ramanujan and Neményi. Source actually read: [ATC XX, Landau and orientation, lines 915–1048](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex#L915-L1048), whose unit-window bound is explicitly O(log(2+|t|)).

## Finite lemma

Given a nonempty h-point real multiset in an interval of width w and b bounded complex test functions of modulus <=1 (in particular the b Landau frequencies), there is an integer-multiplicity replacement with
- at most 2b+7 distinct locations, all but at most THREE of them original,
- identical mass and first THREE raw polynomial moments,
- error <=4b+10 at each complex test (a harmless O(b+1) bound),
- all locations within distance sqrt(8)w of some point in the original interval (hence bounded enlargement independent of b,h).
The synthetic locations need not be original ordinates. A constant-factor interval enlargement is allowed and matters for the application.

If h<=2 or all inputs coincide, keep them. Otherwise reserve one actual copy of each extreme a,b0. On the h-2 leftover points, convex-reduce the real vector of the 2b real/imaginary test components plus the three raw moment coordinates. This gives <=2b+4 original sites and nonnegative real masses summing to h-2, preserving those components exactly. Keep the floors of those masses. Put all fractional leftovers AND the two reserved original extreme copies into a residual measure nu of integer total R=2+sum fractional parts. Thus 2<=R<2b+6, its support is inside [a,b0], and it contains at least unit mass at BOTH endpoints. If R=2 the fractional part is zero, and the reserved endpoints are already an integer multiset. Otherwise the following residual repair applies.

### Endpoint guard exactly supplies the missing empirical skew bound

Let mu be the centroid of nu/R, v its variance (if zero no issue), and Z=(x-mu)/sqrt(v). Let [-A,B] be its standardized support. The endpoint atom of probability at least 1/R at B forces B²<=R-1: its centered contribution must be balanced by the complement, whose second moment is at least the square of its total first moment divided by its mass (Cauchy). More explicitly for an endpoint of mass p0>=1/R, 1>=p0 B²/(1-p0). Likewise A²<=R-1. The one-sided cubic certificate
E[(B-Z)(Z+1/B)^2]>=0
gives E Z³<=B-1/B<=(R-2)/sqrt(R-1). Reflection gives the negative bound. This is exactly the largest standardized skew possible for an equally weighted R-site integer packet. Without the reserved endpoints it may fail enormously (arbitrarily small positive real weights at one extreme).

### Three actual integer weights

Set r=max(|a-mu|,|b0-mu|)<=w. Choose k=max(1,floor(R v/(4r²))), p=k/R. For R>=3 the three positive integer weights k,k,R-2k are all >=k, and p>=v/(8r²). The weighted centered triples of variance v form a connected ellipse (weighted mean-zero plane intersect weighted sphere), and each coordinate x has |x|<=sqrt(v/p)<=sqrt(8)r. Its normalized skew takes both signs of t_p=(1-2p)/sqrt(p(1-p)) by putting one weight-p node at the upper value and the other two at the same lower value, then reflecting. For k>1 we have p<=v/(4r²)<=1/4, and t_p>=1/(2sqrt(p))>=r/sqrt(v)>=|E Z³|. For k=1, t_p=(R-2)/sqrt(R-1), which is the exact endpoint-guard bound just proved. The intermediate value theorem gives a triple with exact standardized third moment and therefore exact first three raw moments plus integer mass. Adding the floors completes the exact moments of the full packet.

Before and after the small residual replacement the residual mass is R, so each bounded complex test incurs error <=2R (indeed R<=2b+5); this bound does not involve w. The earlier fractional-residual obstruction at R=1 with positive variance is avoided without moving the large retained integer weights. Preserving all three moments inside the ORIGINAL interval is not claimed: even a fractional residual of mass one split across two endpoints, together with one reserved copy each, has total three and weights 1.5,1.5. Its mean and maximum endpoint variance cannot both be realized by three equal-weight sites strictly in the same interval. This is a residual example, not a no-go for every possible packet compressor.

## One infinite thinning, all frequencies and exact packet moments

Let J=floor(log_2 T). In original block [2^j,2^(j+1)) choose a nondecreasing integer b_j→infinity with b_j<=j and successive ratios <=2, as slowly as desired. Partition into ceil(j b_j) equal-width packets; each has O(2^j/b_j+j) original ordinates by the unit-window bound. Apply the finite lemma with frequencies m=2,...,b_j+1. Completed packets give O(j(b_j+1)^2) total frequency-error per block, and O(j b_j²) distinct locations. Summation to block J is O(J² (b_J+1)²). At a cutoff T, the packet enlargement by a fixed multiple of its original width creates only O(1) geometrically neighboring cut packets, including those in the adjacent dyadic blocks (comparable widths by b growth). Each such packet costs O(2^j/b_j+j)=o(T). Other completed packets contribute their O(b_j) error, so the total error is o(T) at EACH fixed frequency, uniformly over real cutoffs. The finitely many blocks predating admission of that frequency are harmless. Multiplicity and first three moments are exact for each original packet, not for every partial cutoff; the support count is still O(log²(T) times any chosen diverging slow factor). Conditional on the manuscript's paired Landau formula, d_m and the subsequent orientation read survive. No reconstruction of individual ordinates or independent proof of the manuscript's analytic premises follows.

## Archive links
- [support-six relation sidecar](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44781-L44784) separates retained relation from scalar coincidences.
- [Fourier pair resonance vs screening](https://github.com/eliottcassidy2000/math/blob/a204b5da02f9918beb40424a559392ccd2b9c43b/07-reflections/the-fourier-pair-resonance-kernel-is-exact-11-over-7203-and-the-screening-is-the-rest-opus-S151.md) shows why second moment alone misses a third-order interaction.
- [Exact vs noisy traces](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md) keeps observer error separate from literal reconstruction; here the fractional residual is the small charged part.
