# S89: exact first span at which the origin-decoy certificate can collapse

Read [S89 actual session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49888-L49911), [the scout](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_origin_decoy_depth_ledger_codex_s89.py) and the [HYP-2849 divisor-depth ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-2849-lrc-origin-decoy-divisor-depth-ledger.md). The preceding [S88 all-q certificate](https://github.com/eliottcassidy2000/each-problem/commit/5036c8c3b128f2fbdfcc56a576b49d4b2306674e) showed strict positivity at span 2q-1. This extension determines its exact first integer span failure, without guessing actual cluster extrema.

For q>=3, keep |P|<=q-2, P subset [1,N], N=2q-1, and now let modeled span S>=N increase. The rate-span neighborhoods at denominator b=1,...,q-1 have radius (q-b)/(bqS). The ordering and positive noncoincident-hole separation from the original proof persist, since all the neighborhood radii decrease in S. Thus the exact residual of this sufficient-neighborhood certificate is

F_S(P)=sum_{b=1}^{q-1} phi(b) [2(q-b)/(bqS)-1/(q p_b)]_+,

where p_b is minimum selected multiple of b or infinity. At actual cluster span <=S, the certificate is valid as a lower bound on the joint GOOD∩G_P mass, not equal to it in general.

## The sharp span threshold

Define S_*=2q+2 for q odd and 2q+4 for q even. Before S_* every p in [1,N] kills at most one entire denominator class. Proof: for p=jb the kill condition is S>=2j(q-b)=2jq-2p. If p<q, its own proportionality j=1 requires at most 2q-2. A second class must have quotient j>=2. At j=2, p must be even; the largest even p<q is q-1 for odd q, q-2 for even q, giving exactly S_*. At j>=3 the required S>=6q-2(q-1)=4q+2>S_*. If p>=q, no quotient1 is possible. Two distinct killed denominators would require distinct quotients >=2, hence at least one >=3. If S<S_*, then for odd q this is impossible since 6q-2p>=2q+2. For even q and S<=2q+3, quotient>=3 requires p>=2q-1, so p=2q-1 is odd, and quotient2 is impossible; quotient>=4 would require S>=4q+2>2q+3. Thus two kills are again impossible.

It follows for every integer N<=S<S_* and all such P that at least q-1-|P| denominators have positive width. For finite p_b a positive row has twice-radius-minus-hole width (2j(q-b)-S)/(q S p_b), whose numerator is a positive integer. An untouched row has width 2(q-b)/(bqS) larger than 1/(q S N). Therefore F_S(P)>=(q-1-|P|)/(q S N)>0.

At S=S_* choose p_*=largest even integer below q, and P={1,...,q-1}\{p_*/2}. This is a legal bank of size q-2. Each retained b is killed by itself, and p_* kills the omitted denominator p_*/2 at equality. So F_S(P)=0, exactly. It stays zero for larger S. This is the earliest span at which this sufficient-neighborhood certificate can vanish; actual witness mass may remain positive. It supplies a sharp extension by only three integer span units for odd q, five for even q beyond the original N. The result is not a global wide-span reduction.

## Independent replay

For every q=3..500 and every p=1..2q-1, sort the thresholds 2j(q-b) for all divisors b<q of p. The minimum of the second thresholds is S_*. Exact 249,996 speed checks. Independently enumerate all deepest banks q=3..11 at S_*-1 and S_* using the integer-scaled denominator sum of S88. 395,692 banks at each of the two spans; exactly zero zero-residual banks before S_*, and counts at threshold q=3..11 are 1,3,3,4,4,12,8,56,24. The minimum masses at S_*-1 are respectively 1/42,1/264,1/220,1/360,1/315,1/456,1/684,1/2070,2/1265. These are census values only; the threshold theorem is all q.

Three source lenses: [S88 single-kill proof](https://github.com/eliottcassidy2000/each-problem/commit/5036c8c3b128f2fbdfcc56a576b49d4b2306674e), [exact rational witness cells](https://github.com/eliottcassidy2000/each-problem/commit/cc4d1bf57d974a0342d7d5746b19291cd17b11e1), [directional residual collar](https://github.com/eliottcassidy2000/each-problem/commit/4578aa98946e44b53277ddfebff2937b84abd322). This is a literal finite resource threshold for the source's origin-decoy method, analogous to the [prefix-mask pruning bank](https://github.com/eliottcassidy2000/each-problem/commit/93f73f0554e5b65d02043df787ccb16adfae9e4d) where two simultaneous exclusions can change the attainable register. Not a proof of LRC14 or unrestricted lonely runner.
