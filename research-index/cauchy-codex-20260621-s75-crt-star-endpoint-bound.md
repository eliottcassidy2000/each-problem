# S75: exact CRT star compiler for all bounded one-far endpoint banks

Source: [codex S75](https://github.com/eliottcassidy2000/math/commit/cf5cd65962458ad1840225483b2dcbd4b29dba96), HYP-2789, actual lrc14_onefar_endpoint_period_codex_s75.py and its imported KPS primitive G0/cell routines. The earlier source gives the exact signed numerator S_B(w)=w[p0(B∪{w})−Phi(B)] by endpoint summation and checks consecutive bases. Here is a structured exact max/min computation for any integer anchored base B⊆[0,14]; it does not assume B is consecutive or a near-cap founder.

Let D=lcm(7e:e∈B,e>0). The exact endpoint packets are one-miss open intervals [lo,hi] with missing named sector s∈{1,…,6}. Each contributes G0(w hi−s/7)−G0(w lo−s/7), where G0(y)=6y/7 for 0<=y<1/7 and (1−y)/7 otherwise, periodized. An endpoint a/d in lowest terms, d|7e for some e≤14, contributes a table depending ONLY on w mod d. In integer units 7D, put r=[w a(D/d)−s(D/7)] mod D; its numerator is 6r if r<D/7, D−r otherwise. Merge signed identical endpoints and discard zero coefficients. This is exact, including endpoints 0 and 1.

## Factor graph with two central clocks

By CRT represent w mod D with its prime-power residues at 7,2,3,5,11,13, omitting absent factors (domain size1). For every endpoint d|7e, its prime support outside {2,7} contains AT MOST ONE prime, because e<=14 and the product of any two distinct members of {3,5,11,13} is at least15. Consequently after fixing residues at 7 and 2, the complete endpoint sum is

S_B(w)=C(r_7,r_2) + sum_{p in {3,5,11,13}} F_p(r_7,r_2,r_p),

where terms with no leaf go into C, and each one-leaf term goes into F_p. Every residue vector is independently realizable by CRT; no phase approximations and no independence assumption about physical runners. Thus

max_w S_B(w)=max_{r_7,r_2}[ C(r_7,r_2)+sum_p max_{r_p} F_p(r_7,r_2,r_p) ],

and likewise min with all maxima replaced by minima. Save maximizing local residues and CRT reconstruct a genuine maximizing integer class. This is a star-shaped finite weighted factor graph, not an arithmetic heuristic. Even if the nominal complete period is much larger than necessary the computation remains exact.

The largest possible D is 7*lcm(1,…,14)=2,522,520, with prime-power domains 49,8,9,5,11,13. At most 49*8*(1+9+5+11+13)=15,288 grouped-function evaluations suffice, compared to a full scan of 2,522,520 residue classes (these are group-evaluation counts, not a wall-time or operation-count claim). With endpoint tables compiled by their actual reduced denominators, the leaf scans never need to form the complete CRT product.

For a given nonconsecutive base and margin M=cap−Phi(B)>0, let S_max be this computed exact maximum. If S_max/w_min<M the entire w>=w_min ray is certified. Otherwise only the finite head w_min<=w<=floor(S_max/M) can fail strictness, and it can be tested with the literal endpoint sum. This handles every fixed bounded base without a full residue-product scan. The proof does not certify the unknown near-cap reduction or enumerate every nonconsecutive target base.

## Exact regression

Use denominators D and grouped integer G0 numerators above. All five source consecutive bases give exactly the stored maxima:
k=8: D=420, max S=1;
k=9: D=2940, max S=43/49;
k=10: D=5880, max S=1007/980;
k=11: D=17640, max S=1289/980;
k=12: D=17640, max S=2034/1715.

In 17 total regression calls (including repeated shapes and nonconsecutive subsets, not 17 distinct), both max and min agreed exactly with explicit full residue scans of D<=17640. For example B=(0,1,2,4,5,6,7,8,9), D=17640, merged endpoint count 82, maximum numerator over denominator 7D=193230/123480, minimum=-221064/123480. This checks the implementation as well as the CRT separation.

Reproduction pseudocode:
1. Partition on all j/(7e), assign each interval's hit mask by an interior midpoint, retain intervals having exactly one nonzero sector missing.
2. For each end retain (reduced a,d,missing s, sign), sum equal packet entries.
3. For each pair (r_7,r_2) evaluate central terms and, separately, each possible prime-power leaf coordinate. Reconstruct any compatible full w by CRT for evaluating the packet table; absent leaf coordinates can be assigned zero. Packet value is independent of them.
4. Sum the four local maxima/minima, take global extreme over (r_7,r_2), divide by 7D. 
5. Optionally scan every w in [0,D) as a regression and use the finite head test above when margin certificate requires it.

The abstract analogy to the recent two-state marked Hamilton tail constructor is bounded interface width rather than equality of the objects. Here the central registers are two prime-power clocks; exact compatible assignments factor across the four leaves once these are pinned. No claim about integer count realization or unrestricted LRC.
