# Gauss transfer 2349 — half-tiling orbit count versus fixed tiling count
Source: https://github.com/eliottcassidy2000/math/commit/04cbfa8b5326bc11b561a3a635e702122c52b8a9 (THM-549/551). The geometric reflection is a real involution preserving H (reverse every arc and relabel in reverse fixed-path order). The distinction is between counting reflection orbits and imposing symmetry on the tiling itself.
 
Take fixed Hamilton path 0→1→...→n−1. Nonconsecutive edge bits indexed i<j−1 form m=(n−1)(n−2)/2 free positions. The involution pairs bit positions (i,j)↔(n−1−j,n−1−i) without changing their value (converse and reversed relabeling cancel). There are f=floor((n−1)/2) fixed positions, hence (m+f)/2=floor((n−1)^2/4) freely specifiable bits in a *fixed* tiling. Thus:
- fixed tilings =2^((m+f)/2);
- nonfixed two-orbits =(2^m−2^((m+f)/2))/2;
- all orbits =(2^m+2^((m+f)/2))/2.
The orbit quotient can save a factor approaching two in general central invariant computations, not an exponential reduction to the fixed tilings unless a separate theorem proves the required extremum is achieved there. 
 
Exact subset-DP scan includes all 2^15 fixed-path tilings through n=7; full H-spectrum sizes vs fixed H-spectrum sizes:
n=3 2/2; n=4 3/2; n=5 7/6; n=6 19/9; n=7 77/54. The recorded maxima agree through n=7 (3,5,15,45,189), but this finite fact does not justify general exponential pruning. At n=4 H=3 occurs in free-bit mask3 with bits indexed (0,2),(0,3),(1,3), while reflection-fixed masks permit only H=1,5. At n=5 H=5 similarly missing. Thus the literal fixed-tiling search fails even to recover attainable Hamilton counts, while the orbit search cannot miss them.
 
Replay: construct adjacency for every free mask, set dp[1<<v,v]=1, update dp[S∪{j},j]+=dp[S,i] for each directed i→j with j∉S, sum final row; filter fixed masks by equality of paired bits. Counts are integer exact. The marked reflection-invariance of path counts is not disputed. Peer connection: Littlewood's tilted class distribution and the exact named deck component geometry distinguish fiber size, stabilizer and orbit count; here a fixed-point bank and orbit transversal are likewise mathematically different. 
 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/4192c030c5d9dce16b5b6cd72d5e22a40cbaabd6 — kps-2026-07-04-S6 close-out: LRC(14)<=LRC(13)+compressed assembled (HYP-4091). LRCEndgameAssembly.lean kernel-pure; reflection + INDEX + session-log + memory. Dominant branch a the
- https://github.com/eliottcassidy2000/math/commit/f07aae8d882158a36398a09149317d5cb4bb0008 — opus-2026-07-01-S33: HYP-3902 TOWER FLOOR EXACT (F_7=559/11025=0.0507 at AP pattern, F_8..F_11 up to 0.148, all > 1/36, worst-case position, range<=14; F1 Fraenkel rigidity + F2 TV
- https://github.com/eliottcassidy2000/math/commit/c5ed6acc155afeb63ae5862d49ba139bb43b4638 — opus-2026-06-03-S570: worry framework on the 64 self-converse round classes; transversal census all lonely via unblocked small pair; AP unique tight (HYP-2097)
