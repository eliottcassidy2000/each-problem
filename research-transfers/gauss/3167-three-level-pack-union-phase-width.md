# The first depth-three ladder pack needs much smaller ratios

Source [S7](https://github.com/eliottcassidy2000/math/blob/1c20c0d6d63079247a884367f25aa8552cb62509/04-computation/lean/TournamentH7/TournamentH7/LRCLadderPack.lean) instantiates the archive ladder on small speeds 1,2, time I=[7/20,3/8], and offset sets (0,1,2), (0,1,3), (0,1,2,4,7), with h=1/14 and mu=1/40. The published point-ruler separation uses ratios above 41 and V=(50,2200,100000).

Keep the entire set C of phases x with ||x-o t||>=h+mu for EVERY offset o and t in I. In units of 1/2800, the exact safe phase components are
level1: [270,710],[1320,1690],[2370,2530];
level2: [620,710],[1320,2530];
level3: [270,710],[2370,2530].
To reproduce, remove all wrapped open intervals (o*980-270,o*1050+270) on the 2800-circle, for the relevant offset sets, then sort/merge endpoints. The largest complementary gap lengths are 680,890,1660. Small speeds 1,2 are strictly safe throughout I.

A centered output interval of length 2mu/V=1/(20V) needs a center in the middle of the entering interval. If its length is L, existence for any phase translate follows whenever V(L-1/(20V)) >= G, where G is the largest complementary gap of C in unit-circle units. Then every point of the output interval remains safe by phase Lipschitz. At the final level no output width is needed. Thus the whole family is certified for
V1>=12, V2/V1>=103/14, V3/V2>=83/7.
Indeed first entrance V1/40>=680/2800+1/20=41/140, next V2/(20V1)>=890/2800+1/20=103/280, final V3/(20V2)>=1660/2800=83/140. All inequalities include equality. This is a genuine quantified three-cluster family, containing (12,89,1056) as one instance (choose integer rounding upwards), and far smaller than the archived uniform point-ruler separation. We did not compile Lean, or prove unrestricted LRC14. Exact phase arcs are specified for independent replay.