# The tension-pair tournament: exact hyperplane register and same-orbit collision (S538o)

Transfer 1828: [Oracle S538o](https://github.com/eliottcassidy2000/math/commit/fedd941bd0f25af834d1da823288bd414f45a3d9). Source code lrc_complex_vertex_objects_s538.py also read at that commit. Independent audit arithmetic_bridges; exact form counts and labeled collision verified at n=3..14. This is a restriction theorem and a counterexample to a proposed observer read, not an LRC counterexample.

## Exact comparator register

Fix n indexed positions x_0=0,x_1,...,x_(n−1) in [0,1), and let the pair objects be e=(i,j), i<j, with phase u_e=x_i−x_j mod1. The archive directs e→f iff 0<{u_f−u_e}<1/2; ties at 0 and 1/2 are missing arcs before tie-breaking. Each comparator is governed by a linear form L=u_e−u_f before reduction mod1.

Distinct L up to sign number exactly
R_n=binom(n,2)−1+binom(n,3)+2binom(n,4) (n≥3).
Proof by endpoint overlap:
* Two roots sharing their first or last endpoint give a root e_i−e_j. Every pair except (0,n−1) has an outside index serving as the shared endpoint; the extreme pair has none.
* Sharing a middle endpoint produces e_a−2e_b+e_c for a<b<c, one per triple.
* Four distinct indices a<b<c<d give exactly two sign forms: e_a−e_b−e_c+e_d, arising both from ab/cd and ac/bd, and e_a−e_b+e_c−e_d, from ad/bc. There are no cross-type coincidences.
Removing coordinate0 introduces no new equality because each coefficient vector sums to zero. The first values R_3,...,R_8 are 3,11,29,64,125,223. The comparator bank at n=5 thus has 29 distinct forms, not 45 freely varying pair comparisons.

Each form ranges in (−2,2); the comparator boundaries are L=k/2 for k=−3,...,3. Put H=7R_n and d=n−1. Every labeled outcome, including ties or any fixed deterministic tie rule, is constant on faces of this finite affine arrangement. Its number of faces is ≤Σ_(s=0)^d 2^s binom(H,s): for a face of affine codimension j choose j independent defining hyperplanes, and bound regions of the remaining arrangement on that affine hull by Σ_(i=0)^(d−j) binom(H−j,i). Summing gives the stated bound. Restricting to the convex coordinate box does not split a face. Therefore log menu size is O(n log n), whereas the number of freely labeled tournaments on binom(n,2) nodes has log Θ(n⁴). This is an all-order bound, not an exact menu count inferred from the archive's random sample, which can contain ties and floating boundary errors.

Every open generic chamber is realizable by positive primitive integer speeds, and one bank saturates all such chambers simultaneously: choose a rational interior phase sample on a fresh sufficiently large prime grid per chamber, then combine coordinatewise with CRT. Choose distinct positive representatives, divide by gcd and rescale all witness times. As in [S535o](https://github.com/eliottcassidy2000/each-problem/commit/9852379e751a8cab8e06c2f1d315c7eff67c2a23), a highly restricted universal menu need not characterize a particular bank's trajectory.

## Same-bank, tie-free, fully labeled collision

For every n≥3 put δ=1/(n·2^(n+3)), x_0=0, x_i=1/n+δ·2^i for 1≤i<n. These are strictly safe observer phases: 1/n<x_i≤17/(16n)≤1−1/n.

All pair differences u_ij before reduction are negative and distinct. Observer pairs have magnitude ≥1/n, internal pairs magnitude <1/(16n). Internal differences of powers of two are distinct by their exact 2-adic valuation followed by the odd factor; observer differences are manifestly distinct. All comparison differences L have |L|<17/(16n)<1/2. Scaling the entire x vector by 1/2 preserves every sign and therefore every half-turn comparison, without introducing any tie; but each new observer phase is <1/n and fails loneliness. Clear denominators to a bank of distinct integer speeds and divide by their gcd. The two configurations occur at times t and t/2 in the *same primitive bank*, with every pair label unchanged. In particular no arbitrary tie rule, graph isomorphism convention, or observer-star marking rescues this read. One must retain information about absolute threshold position, not just relative pair phases.

A related gap warning: with n=4, points 0,1/4,1/2,7/8 have gaps (1/4,1/4,3/8,1/8); the point0 is not lonely, while point1/4 is. Root at either point without changing the gap multiset. The marked observer needs both incident gaps at least 1/n, not merely a large global gap.

## Connections

S535o native-threshold proper-interval cut, S536o exact marked sector collision, and S537o sharp half-period synchronization show three different resources (absolute metric, ordinal occupancy, and signed temporal correlation). The pair cocycle gives a hard dimension restriction, but even its full generic labeled orientation forgets the observer's metric threshold. This distinction survives within one orbit, not only across different banks.
