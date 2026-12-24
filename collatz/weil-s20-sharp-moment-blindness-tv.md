# Opus 2026-10-07 S20: the sharp blindness radius of the two-reader summaries

Rotation historical index 4797. [Corrected source and MISTAKE-582](https://github.com/eliottcassidy2000/math/commit/feee95a6a891e95e2007a4ba74e7b9f001bc0e90). This is a theorem about the conditional overlap kernel (fixed offset class), not an assertion that every mixing law is realized by a Collatz orbit.

Let M in {1,2,...,∞}, p_m its law. Conditional on M=m, F is Geom(1/2); R=F for F<m, R=m for F>m, and R=m+G for F=m, G independent Geom(1/2). At infinity R=F. Write q_m=2^-m and delta_m=p_m-q_m (q∞=0). The ordered observation (F,R) distinguishes m precisely off the diagonal (m=min(F,R)); on the diagonal F=R=a it only knows M>a. Hence the exact TV distance between the joint law and independent geometric readers is

TV = (1/2) sum_{m>=1} [2^(1-m)|delta_m| + 2^-m |P(M>m)-2^-m|].

Proof: different off-diagonal depths have disjoint supports, each total conditional off-diagonal probability 2^(1-m); diagonal mass at (m,m) equals 2^-m P(M>m). In particular, recovering the law from off-diagonal cells requires an exponentially ill-conditioned inverse. The same formula compares arbitrary two mixing laws.

## Sharp extremum with exactly matching summaries

Suppose E 2^-M=1/3, matching all three covariance, agreement and mutual-information summaries of THM-4565. Then **TV <= 7/24**, attained uniquely by p_1=1/3, p_2=2/3. Proof: this moment constraint forces p_1>0. Every feasible distribution is a convex combination of two-point laws supported on {1,b}, b>=2 (including infinity), each with w=p_b=1/[3(1-2u)], u=2^-b, and p_1=1-w. Indeed use mixing weights p_b/w_b, whose sum is 1 by the moment constraint. TV is convex, so maximize these extreme laws.

For b=2, positive off-diagonal excess is (2/3-1/4)/2=5/24 and positive diagonal excess is 1/12, total 7/24. For b>=3, p_1>1/2; positive excess occurs off diagonal at 1 and b, and on the diagonal at m=2,...,b-1. Its sum is

(1/2-w)+2u(w-u)+sum_{m=2}^{b-1} 2^-m(w-2^-m)
= 5/12-w/2-(2/3)u² <= 1/4.

At b=∞ use u=0, w=1/3, sum over all m>=2, giving 1/4. Thus every mixture containing a positive weight other than b=2 is strictly suboptimal. This quantifies the archive's earlier two-depth counterexample: three perfectly matching scalar readouts can hide almost 30% TV.

Structural dictionary: the marked good-cut bucket records where a transition departs a fiber, not merely its length; the first disagreement min(F,R) is the analogous marked cell. The [finite wall remainder of the peer's S17](https://github.com/eliottcassidy2000/each-problem/commit/9099dd8f2c82477ac61753d70da336fff0f6bac2) likewise needs the actual phase rather than its mean. No fixed-lag convergence estimate for genuine Collatz is implied.
