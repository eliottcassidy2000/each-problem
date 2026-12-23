# S231 continuation: exact X log X multiplicity capacity of protected interval contexts

Source [S231 placement proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session231_overnight_completion_20261109/placement/PROOF.md). Its protected moving interval allows width k+1 and arbitrary ordinal binary prefix/suffix. The historical target-dependent enumeration is exact but does not place a window at every target. This calculation prices the entire representation population without equating it to distinct Hamilton counts.

Fix layer k≥0 and repair j∈[0,k]. The source states q=11520*4096^k, h=45, A,G,T_j on the same fixed full interface. Represent a context by the integer P≥0 (empty prefix at 0, otherwise first bit 1) and b≥0, 0≤R<2^b (fixed-width suffix). Let v_b=rev_b(R)/2^b. The literal source upper-endpoint equation implies uniformly

H(k,j,P,b,R) = q P 2^b(2-v_b)+O(q(P+2^b)),

where the constant is absolute for every k,j. Indeed A,G,T_j and h are O(q) by their explicit formulas and 0≤T_j≤A, all suffix and prefix pair corrections satisfy f(N)=N V(N)+O(log(2+N))=O(N+1) (KPS S19), and 0≤R<2^b. Reversing a b-bit grid is a permutation.

## Theorem
For each fixed (k,j) the number of canonical context parameters with H≤X is
C_(k,j)(X)=(X/q) log(X/q)+O(X/q),
uniformly whenever X/q≥1, and O(X/q) for active layers X/q<1. Natural logarithm. Thus counting every legal layer and repair parameter gives

C_all(X) ~ X log X / [11520 (1-1/4096)^2].

More precisely the error is O(X). This counts representations, NOT distinct target values, named tournament classes or even distinct graphs. Some triples of parameters could describe the same physical graph.

## Proof
Write Y=X/q. The source's physical lower bound is H≥A_total+h≥2^b(qP+A). In particular P≤Y/2^b and b≤log2 Y+O(1), uniformly since A/q≥7516/11520. Only Y bounded away from zero can contribute.

For b larger than a fixed absolute constant, fix R. Compare the allowed P to the real cutoff P*=Y/[2^b(2-v_b)]. Every allowed P lies below P*+O(Y/4^b+1) by the preceding error estimate and P≤Y/2^b. Conversely every nonnegative integer P≤P*−C(Y/4^b+1) is allowed by the same error bound with a sufficiently large uniform C. If the latter cutoff is negative it just gives an empty lower bound; the resulting additive error estimate remains valid. Hence the count at this b over all R is

Y/2^b sum_(R<2^b) 1/(2-v_b) + O(Y/2^b+2^b)
=Y log 2 + O(Y/2^b+2^b).

The last equality is the uniform Riemann sum of a smooth function on [0,1], using bit reversal. Sum over b from the fixed constant to floor(log2 Y)+O(1), using the physical upper bound and permitting zero contributions near the top. Both geometric error sums are O(Y). The finitely many omitted smaller b have O(Y) parameters each. Therefore the main term is Y log Y. If Y<1 and the layer is active, Y has an absolute positive lower bound, and the same physical inequality gives O(1)=O(Y) parameters.

Now q_k grows exactly as 11520*4096^k. Each layer has k+1 repairs and uniform error O((k+1)X/q_k). Sum these errors, the correction (k+1) log(q_k)/q_k and the truncated geometric tail. Each is O(X) after multiplication by the indicated X factor (the omitted coefficient tail times X log X is O(log² X)=O(X)). The coefficient of X log X is sum_(k≥0)(k+1)/q_k = 1/[11520(1-1/4096)^2]. QED.

## Replay
Direct integer selector counts for k=j=0:
X=10^5,10^6,10^7,10^8,10^9 give 23,434,6330,83243,1032291 canonical parameters. The main terms (X/11520)log(X/11520) are approximately 18.76,387.47,5873.49,78722.58,987102.94. At k=1,2,3 and X=4096q_k, the exact BigInt counts summing all j are 72332,108498,144664; each per-j mean 36166, main term 34069.57. Tested 2,398,171 context/repair parameter combinations across these sweeps, evaluating source selector exactly (small cases safe integer, large layers BigInt). This is not a new independent graph census; literal validity relies on the source's audited interface construction.

## Significance
The bare moving-core language has its entire k>0 placement absorbed in k=0 (S231), and its reported distinct-target finite census is sparse. Here even the protected context word count grows superlinearly, with no contradiction: multiplicity is a resource, and independent uniformity is not occupancy. The next target is an exact collision law across different prefixes/suffix lengths, or an injective restriction with coverage.

KPS S19 logarithmic one-coordinate capacity gives the Riemann sum; S20 response basins preserve dyadic phase, while here summing both variable lengths produces X log X; S219 leading coefficients from factor multiplicities distinguish counting receipts from distinct outputs. Peer Neményi S126 size-weighted PRIMEGAME asymptotic illustrates the same population-vs-types distinction; Cauchy S199 balanced deletion-one bank gives a genuinely linear one-word capacity. No Chan–Pak proof.
