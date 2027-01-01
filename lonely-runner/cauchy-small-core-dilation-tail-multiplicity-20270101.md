# Transfer 2225: exact uniform dilation tail for the small-core coupling

Actual archived mac-mini S2e session (pinned [log around line 54543](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54543-L54545)) found k=5,6 bounded-spread/scaling floors but left the quantitative Weyl rate needed to control scaling tails. Here the scaling tail is solved uniformly for **every measurable target on the phase circle**, not merely the gap set of a particular offset bank. Arbitrary primitive spread remains separate.

For a finite positive integer core P at h=1/14 write A=G_P, a finite union of closed intervals (ignore isolated points and endpoints for measure). For integer g>=1 define the marked multiplicity
    m_g(y)=#{x∈A: gx≡y mod1}.
Almost everywhere it is a finite step function. For every Lebesgue-measurable B⊂circle,
    meas(A∩g^{-1}(B)) = (1/g) ∫_B m_g(y)dy.
This follows directly by partitioning into the g inverse intervals; no equidistribution approximation. A core component of length W contributes floor(gW) uniformly and one additional hit on the residual projected subarc of length frac(gW). Thus m_g is compiled exactly by a finite signed endpoint sweep, and m_g(y)>=g meas(A)−C for C the number of positive-length components. Also, for arbitrary B of mean μ, the periodic primitive of 1_B−μ has range ≤μ(1−μ): on a one-period subinterval of length s its integral is between max(0,s+μ−1)−μs and min(s,μ)−μs. Therefore
    |meas(A∩g^{-1}B)−meas(A)μ| <= C μ(1−μ)/g.
This gives the relative uniform rate without assuming anything about offset spread or smoothness of B.

## Exact sharp worst-core thresholds and constant

For P ranging over all n-subsets of {1,...,13}, the following exact statements follow from the endpoint compiler.

|n|cores|min widest W|simple full projection cutoff ceil(1/Wmin)|sharp eventual projection cutoff g0|min over cores and g>=g0 of ess inf m_g/g|
|---|---:|---|---:|---:|---|
|7|1716|16/1001|63|37|1/20|
|8|1287|1/70|70|41|1/45|

Thus for EVERY B and EVERY core of size 7, g>=37 implies meas(A∩g^{-1}B)>=μ/20; size 8 and g>=41 implies >=μ/45. The eventual cutoffs are sharp for arbitrary B of positive measure (not necessarily a prescribed Good(E)):
- n=7: P={1,3,4,5,7,8,11}, g=36 misses open projected interval (38/77,39/77);
- n=8: P={1,4,5,6,7,9,11,13}, g=40 misses (43/91,48/91).
The multiplicity constants are also sharp for arbitrary B:
- n=7: P={1,4,5,6,7,11,13}, g=40, m_g=2 on (43/91,48/91);
- n=8: P={1,2,5,6,7,8,10,13}, g=45, m_g=1 on (53/112,87/182) and its reflection.

## Finite proof of the infinite tails
First compute exact A and its widest component for every core by clipping on common denominator 14·lcm(1,...,13). At g>=ceil(1/Wmin) some single component wraps around an entire phase circle, so projection covers all phases. For smaller g, merge scaled projections, splitting at wraps; 106,392 cases n=7, 88,803 n=8. Largest failures are 36,40, respectively, proving g0. This only needs coverage almost everywhere, but closed projections cover the whole circle whenever the union has no positive gap.

Next scan multiplicity counts at every core at g0. Candidate global lower ratios found initially 2/37 and 2/41. For each core, if the currently best candidate is κ<meas(A), all g>=ceil(C/(meas(A)−κ)) automatically have m_g/g>=κ by the elementary lower bound. Sweep only g0<g<that cutoff, updating κ downward on actual cells. A decrease only strengthens all already-certified cuts; the previously chosen larger cutoff is conservative. Exact finite sweeps (including initial g0 checks): 70,698 n=7, 60,025 n=8. Largest adaptive cutoffs 142,154. The final ratios and explicit positive-measure attaining cells above are read from the actual integer multiplicities. No eventual monotonicity of projections is required.

Implementation pseudocode: for each slow interval [a,b] in integer ticks Q and each g, add floor(g(b−a)/Q) to a base constant; the residual interval begins at ga mod Q with length (g(b−a)) mod Q. Split any wrapping residual and add +1 at its start, −1 at its end; scan all endpoint jumps simultaneously, taking the minimum on positive-length cells. Integer crossproducts give ratio comparisons. The denominator is common and arithmetic is exact.

## Application to the archived gap observer
For offsets E and a scaling g, Good_θ(gE)=g^{-1}Good_θ(E), exactly. Every individual finite E has positive pure good measure for θ<1 by a neighborhood of zero, so the above theorem eliminates ALL large integral scaling factors for the source's via-max k=5 or6 positivity problem (n=8 or7, respectively), uniformly in primitive offset shape. It does not supply a uniform lower value for μ(Good_θ(E)) over primitive shapes and therefore does not settle the absolute density floor or arbitrary coordinated growth. At the correct global threshold 1/7 the smaller cluster sizes have separate unconditional slow-gap existence; this result solves the structural scaling-tail issue and gives the relative constant for any phase target.

Three archive lenses: [conductor pairing](https://github.com/eliottcassidy2000/math/commit/34297d0703d35cc1ea018e8b386e85e219db4846), [shift-averaged surcharge](https://github.com/eliottcassidy2000/math/commit/5de87a2ccc46624e6033c9945558d6cb1bffe32c), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Compare [transfer 2220](https://github.com/eliottcassidy2000/each-problem/commit/6c00b225463a75ebdd0d5999a92f06fe83eeece1), which uses the same periodic-primitive principle for an isolated large offset rather than pure dilation.
