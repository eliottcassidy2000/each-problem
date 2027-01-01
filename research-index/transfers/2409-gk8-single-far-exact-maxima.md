# Exact all-height single-far gK8 maxima, including nonprimitive bases
Transfer 2409. Actual source https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1258-from-mac-mini-2026-06-21-mac-mini-s24-the-gk8-concentr.md (HYP-2829) proposed turning the single-far score into a rigorous periodic check, rather than saying that an earlier p0 pass implies a gK8 pass a fortiori. Here is the literal independent completion of that check. We do not assert the proposed r>=2 comparison or a fresh Lean build.

For every B subset [0,14] with 0 in B and |B|=k-1, and every integer f>=15, define E=B union {f}, p_j the probability of j missing sectors, U=p0+p3/10+p6. Exact supremum (attained maximum) in this family:
| k | all bases, all f | primitive E only | cutoff for tail proof |
|--:|--:|--:|--:|
|8|297/980|799307/3153150|159|
|9|3259/7350|23113/58800|439|
|10|4129/8400|4129/8400|163|
|11|13247/23520|13247/23520|184|
|12|106387/166600|106387/166600|141|
|13|1538/2205|1538/2205|143|

The first two unrestricted winners are dilated bases, not primitive: k8 B={0,4,6,8,10,12,14}, f=16; k9 B={0,2,4,6,8,10,12,14}, f=16. Primitive winners respectively B={0,3,5,7,9,11,13}, f=15 and B={0,2,4,6,8,10,12,14}, f=15. The remaining winners:
- k10 B={0,2,4,6,7,8,10,12,14}, f=18;
- k11 B={0,1,2,3,4,5,6,7,8,9}, f=16;
- k12 B={0,2,3,4,5,6,7,8,10,12,14}, f=17;
- k13 B={0,2,3,4,5,6,7,8,9,10,12,14}, f=18.

All clear their archived caps (2243/5880,1979/4004,55/91,66/91,6/7,1) strictly. The source's wide maxima near 2.37/10 at k8 and 4.81/10 at k10 were samples/estimates, not rigorous maxima; literal primitive values are about .25349 and .49155. The corrected maxima are still comfortably below cap. All 12,805 bases admitted, including nonprimitive B that become primitive with f. No claim of unique maximizers.

## Exact proof by finite cutoff on a periodic affine numerator
For a fixed B use D=7*lcm(B positive), h=D/7. On a cell [l/D,r/D] the missing mask M is constant, with m=|M|. Take w=(10,0,0,1,0,0,10) and delta=w_(m-1)-w_m (zero for m=0). Define p_j=# of missing labels below j, and the integer centered primitive on 0<=t<D,
g_M(t)=7[h p_j+(t-jh) 1_{j in M}]-m t, j=floor(t/h).
Here g_M(0)=g_M(D)=0; its exact oscillation is h times the difference of largest and smallest 7p_j-mj over j=0,...,7. The fast clock payoff is w_m+delta times the indicator of a phase in a missing label. Integrating on all base cells gives the literal identity
U(B union {f}) = (C_B f + Z_B(f mod D))/(70 D f),
C_B=sum_(base cells)(r-l)(7w_m+m delta),
Z_B(f)=sum_(base cells) delta [g_M(fr mod D)-g_M(fl mod D)].
This identity keeps the actual missing mask, not merely its cardinality. The numerator correction is D-periodic. Merge adjacent equal masks with delta!=0. The sum O_B of their |delta| multiplied by the exact g_M oscillations bounds |Z_B| (all integer arithmetic).

Compute a positive strict lower target T_k from the primitive candidates f=15..35. For every B the exact plateau C_B/(70D) is strictly smaller than T_k (checked on all bases; the row plateau maxima are tabulated in the replay). Hence
f > O_B/(70D T_k-C_B) implies U<T_k.
Enumerate f>=36 only below the first integer strictly exceeding that ratio. This gives the cutoffs in the table by integer cross-multiplication, using primitive lower targets for both restricted and unrestricted maxima; it excludes every possible larger f, not just finite samples. The displayed maxima are exact because every checked candidate is an actual physical chart and the omitted tail is below an actually attained primitive value. In particular 303,424 exact numerator reads, plus 312 independent full physical endpoint-chart integrations checking both maxima and random bases/heights.

This establishes the single-far gK8 binding subproblem rigorously, independent of the old p0 computation. Related: 2398 named Boolean quartic single-far pin, 2405 two-far common scale, 2399 physical CRT. The latest short relation atlas and all fixed rays with two or more outsiders are separate obligations; no unrestricted LRC(14) claim.
