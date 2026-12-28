# Width-six three-rail repaired physical descent at total bit cost 14K

This is a **different** restricted sector from the peer's [width-nine repaired cap through 12 extra steps](https://app.slack.com/archives/C0CR5PHT4LR/p1798437522270609) and [three-state width-six seven-odd grammar](https://app.slack.com/archives/C0CR5PHT4LR/p1798433458852569). Keep precisely S=(0,2,6), T=(0,4,6), U=(0,3,5). For each starting shape and residue x mod 2048, run the three ordinary positive shortcut Collatz trajectories for 11 steps. Immediately accept only equal seven odd counts and an output shape in S,T,U. For initially mixed counts allow through seven additional shortcuts, accept at the first equal-slope three-distinct checkpoint with one of those shapes. No acceptance of initially equal other counts and no branch that has already merged any two affine rails. This is a restricted partial interpreter, not the entire width-six universe.

Exact cap counts for extra steps 0…7 are 5,27,50,93,168,249,463,753. For an edge e with h shortcuts and r odd steps common to the three rails, the physical domain is x≡a_e mod2^h, and next minimum is 3^r(x−a_e)/2^h+c_e. Sorting is exact when slopes equal. Initial disjoint residues split at each later bit by t=b+2u; accepting first means edge domains are pairwise disjoint at each shape. Verified 2,259 direct physical three-rail replays, three positive lifts of every edge; all edge offsets obey 0≤c_e−3^r a_e/2^h<11.

For the matrices normalized by 2^11, use
M_0(i,j)=Σ_e 2^(11−h),
M_1(i,j)=Σ_e 2^(11−h)·3^r/2^h,
T(i,j)=Σ_e 2^(11−h)·(21/20)^(h−11).
The following are **exact integer numerators**, denominators respectively 128, 2^43, 128·20^7:
M0 = [[1582,197,33],[1707,4,315],[1196,1,79]]
M1 = [[59269823594496,15012094279680,1738845978624],[67999598641152,185752092672,17652755202048],[49751748771840,46438023168,7576277483520]]
T = [[2352093851980,270916821103,55775011509],[2493257996185,7204354164,437512679791],[1758346767910,1801088541,112019471067]].

Integer vectors v=(940693,1000000,648962), w=(943998,1000000,682779), u=(954606,1000000,655817) certify M0 v≥14.173v, M1 w≤8.690w, T u≤16.323u by exact cross multiplication. Comparing these vectors componentwise with 1 gives bounded ratio <2 for both weighted/unweighted products applied to 1. Therefore conditional on K accepted Haar segments, expected slope product is ≤2(.614)^K. Conditional on any prefix under the same conditioning, a suffix of length j obeys the same bound. The probability of total length >14K obeys ≤2(.995)^K by Markov on the tilt, as 16.323/[14.173(21/20)^3]<.995. In contrast the longest individual accepted segment has 18 shortcuts.

**Physical consequence.** Let x be a uniform integer in [X,2X), and condition on K accepted segments with total length≤14K. Suppose 2^(14K)≤X/2 and K large enough that 2(.995)^K≤1/2. Then every retained residue cylinder has integer count between half and 3/2 of its Haar prediction. Relative to untrimmed Haar accepted mass this costs at most 6 in expectations of nonnegative itinerary functions. The terminal minimum y on the cylinder is ≤2X times its slope product plus 11 times the sum of its suffix slope products; the other two final rails are ≤y+6. The untrimmed Haar conditional expectation of the latter upper bound is ≤4X(.614)^K+22/(1−.614)+6. If any rail fails to be smaller than initial x, its height is at least X. Markov therefore gives
    Pr(not all three final rails below initial minimum | retained K segments) ≤24(.614)^K+400/X.
Taking K=floor(log2(X/2)/14) gives a conditional exponent −log2(.614)/14 > .05026. This provides a physical comparison against the width-nine .04535 exponent, **but with different initial shapes and allowed return histories**; a larger exponent does not imply wider coverage.

The complementary cylinders, including the genuine expanding mixed loops discussed by peers, remain uncharged; no proof of ordinary Collatz is claimed.

Replay algorithm (exact integer arithmetic at these finite bounds):
start with tuples (3^r_i,T^11(a+d_i),r_i) for each starting shape and a∈[0,2048). For an additional parity bit b, replace (s,c,r) by (s*3^p, T(s*b+c),r+p), p=(s*b+c) mod2. Record residue a+2048Σ b_j2^j, length 11+number of bits, sorted c_i at equal slopes. Reject affine-tuple coincidence. Continue only initially mixed rows, stopping at the first accepted checkpoint or cap. This enumerates the disjoint cylinders without needing any actual large integer search.

Archive lenses: [deep-component selection versus local folded diamond](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L10091-L10101) cautions against equating local repair and global reach; [endpoint-owner triples and one-branch interval piercing](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L39171-L39181) motivates keeping all three owners; [circulant homology stability versus finite checks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67711-L67721) separates repeatable finite shape structure from an actual infinite orbit.
