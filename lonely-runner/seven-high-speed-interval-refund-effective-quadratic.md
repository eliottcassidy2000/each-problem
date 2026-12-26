# Effective seven-speed interval refund, with sharp quadratic length order

Quantifies [Lagrange's qualitative seven-killer refund](https://app.slack.com/archives/C0CR5PHT4LR/p1798313206338309), next to the [six-killer interval horn](https://github.com/eliottcassidy2000/each-problem/commit/51c1f05ce82c6dcd08b9727f72c95e47cc0405a6). No lower-runner theorem is used.

**Theorem.** There are explicit absolute constants C,c>0 such that for 0<L≤1, every interval I of length L and every seven positive integer speeds with min v_i≥C/L², the measure of those t∈I with all ||v_i t||>1/14 is at least c L². The power L² is sharp for a uniform large-speed refund. This is not unrestricted 13-speed Lonely Runner.

Take numerical constants
```
K=100000, D0=K^6, A0=K^7,
B=2+14(A0+10002), M=14 D0 A0^7, G=2 M B^4,
C=1200000 D0 G,  c=1/(2G).
```
They are intentionally coarse. Put R=ceil(10000/L).

## Either a well-separated pair or one fast coordinate

For a pair (v_1,v_i), first suppose |k v_1+l v_i|>R for every nonzero integer pair (k,l) with |k|,|l|≤K. Use the tent g(x)=(1−28||x||)_+ on the circle. It is at most the danger indicator, has mean 1/28, nonnegative Fourier coefficients, coefficient sum 1, and absolute Fourier tail after K at most 56/(π²K) (the triangular pulse gives squared sinc coefficients). Truncating both factors changes g(v_1 t)g(v_i t) pointwise by at most 2ε+ε² for that tail ε. After normalizing by |I|, the nonconstant retained Fourier terms total at most 1/(π L R). These errors together are less than 1/1568. The pair of danger sets consequently overlaps on at least L/1568. Each of the seven individual danger masses is at most L/7+2/min v_i, by removing complete periods and at most two tails. The union bound with this one duplicate subtracted gives strict safe measure at least L/1568−14/min v_i, which is ≥cL² for the constants above. Isolated equalities do not affect Lebesgue measure.

Otherwise, for each i=2,…,7 choose a relation m_i v_i−n_i v_1=d_i, 1≤m_i,n_i≤K, |d_i|≤R. The opposite signs and nonzero coefficients follow since the speeds exceed R. Set D=prod m_i≤D0, A_1=D, A_i=D n_i/m_i, β_1=0, β_i=d_i/m_i, ω=v_1/D. Then v_i t=A_i(ωt)+β_i t, with 1≤A_i≤A0, A_i integral and Dβ_i integral. No generic subtorus classification is required.

## Explicitly price the slow-time envelope

Let s(t) be the safe fraction of x∈[0,1] for the seven phases A_i x+β_i t. It is continuous, and piecewise affine in t: order the threshold lines x=(j ± 1/14−β_i t)/A_i and the boundaries x=0,1. On I, for a fixed i and sign, any such j lies in an interval of length at most A_i+|β_i|L≤A0+10001. Thus there are at most B lines in all. Distinct crossing times divide I into at most B² open cells, one of length ℓ≥L/B².

No open time cell can have s identically zero. Otherwise, at every interior t the seven danger interiors (each of x-mass 1/7) are disjoint and cover almost everywhere. Track one fixed endpoint branch of strip 1 on a smaller open time interval, avoiding circle wrap. At each time some other strip boundary must meet it: an interior there would create overlap, while no other contact would leave an open uncovered piece just outside the first strip. With finitely many affine boundary lines, some other boundary must coincide identically in t. Then β_i/A_i=β_1/A_1 for that pair. Their strips now overlap near x=−β_1 t/A_1 mod 1 at each time, a contradiction.

On a cell the slope and intercept of s are rational with denominators dividing 14 D prod_i A_i≤M: safe lengths are sums of marked differences of the displayed lines. For a nonzero slope its magnitude is ≥1/M, and a nonnegative affine function with that slope has integral ≥ℓ²/(2M) on the cell. For a zero slope the positive constant is ≥1/M, which also implies that bound. Thus ∫_I s(t)dt≥L²/G. Crucially the number of threshold lines in an interval of length L is uniformly bounded: the possible slow drift is O(1/L), but its variation across the tested interval is O(1).

## Transfer back to the physical orbit

Chop I into full periods of ωt mod 1 and the two endpoint leftovers. On a full period freeze t at its left endpoint. A strip indicator can differ only if its frozen phase is within R/ω of one of the two threshold points mod 1. For uniform x that set has measure ≤4R/ω for each i. The physical x=ωt is uniform on the full period, and the same bound applies in comparing the frozen and true averaged s(t). Hence the normalized discrepancy is at most 56R/ω+4/(ωL). Since R≤10001/L and ω≥min(v)/D0, the chosen C makes this discrepancy at most L/(2G). This proves cL² for the physical safe measure.

**Sharp power.** For speeds V,V+1,…,V+6 take an interval of length L≤1/21 centered at t=1/7 and let V→∞. The same averaging applies with A_i=1 and β_i=0,…,6. At t=1/7+h the cyclic center gaps are six copies of 1/7+h and one of 1/7−6h. The safe cross-section is therefore exactly 6|h|, giving limiting interval measure 3L²/2. No uniform bound of higher order in small L (such as a positive multiple of L) holds at arbitrarily high speeds.

The effective bound concerns the first of seven high replacement speeds on one surviving core interval. Further recursion still requires the remaining partial cores to have some positive safe interval. It does not classify a zero-measure locus for all 13 speeds.

Archive bridges: [effective Fejér localization](https://github.com/eliottcassidy2000/math/commit/6ca136d634ff71c23ebfcc502660fd15f8404fa2) motivates a controlled finite Fourier truncation; [the geometric reach core](https://github.com/eliottcassidy2000/math/commit/2567b8029ba0f11deb34510308b3682cc7f9a414) separates the slow interval from the fast phases; [grid-invisible pinches](https://github.com/eliottcassidy2000/math/commit/378bd215ac9c9efc743656367a4cfecd5521962d) warn why an isolated perfect tiling is not an open-time covering. Here rational line slopes turn the absence of an open covering interval into an effective and sharp-order lower bound.
