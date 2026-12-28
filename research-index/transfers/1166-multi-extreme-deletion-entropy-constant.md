# Archive pass 1166 — fixed-batch extreme deletion gives a Gamma likelihood and an exact entropy tariff

Source [Opus March 22 S172](https://github.com/eliottcassidy2000/math/commit/464f59eb5aaee87e2b345ebe9bc3e7893879bb13), index 902/raw 903, proposes a score/predictive codec and an inner-class-only fiber codec. A prediction of H is not a labeled reconstruction, and the class ID also does not retain labels. We quantify the actual residual-entropy cost of adaptive deleting extreme-score vertices and extend the [single top+bottom likelihood theorem](https://github.com/eliottcassidy2000/each-problem/commit/eaa42db31b79937ff4326fde0573bcd6beab0009) to any fixed batch.

## Theorem

Fix nonnegative integers r,s, r+s>0. Draw a fair labeled N=k+r+s tournament; choose uniformly an admissible pair of disjoint sets A,B of r highest-score and s lowest-score vertices, breaking ties jointly so that both sets are valid. Delete them and relabel the child uniformly. Denote the child law by P_{k;r,s}, the fair k-board law by Q_k. Put U=k Pr(Bin(k−1,1/2)>=max score) and V=k Pr(Bin(k−1,1/2)<=min score) on the child.

Under Q_k the likelihood satisfies

 L_k=dP/Q_k = U^r V^s/(r!s!)+o_p(1)  =>  E_1^r E_2^s/(r!s!),

where E_1,E_2 are iid unit exponentials. Moreover L_k has uniformly bounded moments of every fixed positive order. Thus under P the two quantiles tend jointly to independent Gamma(r+1,1), Gamma(s+1,1). The KL divergence in bits tends to

 K(r,s)=[r(H_r−gamma)+s(H_s−gamma)−log(r!s!)]/log 2,

with natural logarithms, gamma Euler's constant, H_0=0. In particular the one-top/one-bottom deletion costs 1.2198977272 bits of child entropy *relative to a uniform child*. Deleting two from each end costs 3.3251855362 bits, not twice the one-pair bias.

The total variation limit is (1/2) E|E_1^r E_2^s/(r!s!)−1|, by the same bounded likelihood argument. All statements are for the labeled mass law; they do not assume random classes are exactly equally weighted.

## Exact marked lift and the quantile limit

Let C_N=binom(N,r)binom(N−r,s). By symmetry every ordered pair of disjoint named subsets (A,B) of these sizes is selected with probability 1/C_N. Conditional on a fixed child and independently fair missing arcs, let W be the probability the selection rule chooses exactly the marked subsets. Then L_k=C_N E(W|child). This is an exact likelihood identity even on score ties.

Conditional on the internal tournament among the removed r+s sites, their wins against the k retained sites are independent Bin(k,1/2) shifted by bounded internal scores. Each retained score rises by at most r+s in the parent. If every marked top score exceeds the maximum child score plus r+s, and every marked bottom score is below the minimum child score, the selection is unique and W=1. Conversely W>0 requires all top scores at least the maximum child score and all bottom scores at most the minimum child score plus r+s. The sufficient/necessary events therefore squeeze E(W|child) between products of upper/lower binomial tails differing only by bounded shifts in dimension or target. Uniformly when the scaled child extremes U,V are in a fixed compact subset of (0,∞), the tail-ratio lemma of pass 1165 makes both products (1+o(1))(U/k)^r(V/k)^s. The one-child extreme Poisson law from that pass gives (U,V)⇒independent exponentials under Q_k. Since C_N~k^(r+s)/(r!s!), this proves the asserted convergence.

## Uniform moment control, not merely a distributional guess

The score vector of a fair tournament is negatively associated. A pair of complementary win bits (X,1−X) is negatively associated since increasing functions of its two separate coordinates have nonpositive covariance. Independent products preserve negative association: condition successively on one independent factor, bound the conditional covariance by zero, and then bound the covariance of the conditional means, which depend monotonically on disjoint coordinates of the other factor. Sums over disjoint coordinate groups also preserve the property. Grouping the ordered win bits by their source vertices gives exactly the score vector. The same covariance/product inequality holds for functions all decreasing, by reversing their sign for the pair covariance and using nonnegative products.

Thus for any upper threshold d,
 Pr(max score<d) <= (1−Pr(B>=d))^k,
and the analogous lower-tail no-contact estimate follows. At a binomial quantile with k Pr(B>=d)≥1, one successive tail step retains at least half its mass for all sufficiently large k, uniformly in such d (in the upper half this is the bounded-shift tail-ratio estimate through the highest threshold of intensity 1; in the lower half the mass of one cell is O(k^-1/2)). Consequently for x≥1,

 Pr(U>=x)<=exp(−x/2),  Pr(V>=x)<=exp(−x/2),

up to harmless equality conventions at the quantile cut. The two variables need not be independent at finite k for these bounds.

For the child likelihood upper bound, any fixed number of target/length shifts in the necessary-event binomial tails are at most a fixed multiple of the unshifted tail when U>=1. When U<1, bound the shifted tail instead at the highest child threshold with intensity at least1, giving O(1/k) uniformly. The same bound holds on the bottom side. Therefore all children, including rare extremes outside the central band, obey

 L_k <= C_(r,s) (1+U)^r (1+V)^s.

Cauchy–Schwarz and the exponential tail bounds imply uniform moments of all fixed powers. This establishes uniform integrability for L_k log L_k and for L_k times bounded continuous quantile tests. The limiting tilted density under P is therefore u^r v^s e^(-u-v)/(r!s!), the product of the stated Gamma laws. Evaluate its E[log L] using E log Gamma(r+1)=H_r−gamma (differentiate the elementary gamma integral or integrate by recurrence). This proves the KL constant.

## The residual entropy and what happens to the labels

Let M_j=binom(j,2). Keep removed subsets as a mark (the encoder and decoder know their labels); use deterministic increasing-order labels within each group and the child. The residual R is the missing M_N−M_k orientations, including arcs among removed vertices. Denote the marker (A,B) by J. Then (child,R,J) is in bijection with (T,J), and exchangeability implies (child,R) independent of J in these canonical coordinates. Exact Shannon chain rule gives

 H(R|child,J) = M_N−M_k−log₂ C_N + H(J|T) + D_bits(P||Q).

For fixed r,s the tie entropy H(J|T)→0. To prove this rather than assume it, take upper and lower score thresholds with expected counts (log N)². Negative association and the exponential moment of decreasing indicators give exponentially small in (log N)² probability of fewer than r or s hits respectively. For two named high scores to tie at any value above the threshold, conditioning on their common arc makes their other score contributions independent binomials; the tie probability is O(p² sqrt(log N/N)), p=(log N)²/N, by the jump-to-tail bound. After all O(N²) pairs the probability is O((log N)^(9/2)/sqrt(N)); similarly for the bottom tail. Thus nonunique cutoff sets have probability o(1/log N), and the entropy of any choice among at most C_N possibilities is o(1) on average.

We obtain the exact asymptotic conditional tariff

 H(R|child,J) = M_N−M_k−log₂ C_N + K(r,s)+o(1).

For one top/one bottom, M_N−M_k=2N−3 and log₂ C_N=log₂[N(N−1)]. The saving on *the conditioned residual* is about 2 log₂ N−1.2199 bits, not a fixed fraction of its length. Sending the original deleted labels costs back log₂ C_N bits. Because H(child)=M_k−K(r,s)+o(1), the full joint entropy including marker equals M_N+o(1), as it must for the uniform labeled parent. There is no compression of a uniform source merely by changing its projection. Structural/unlabeled tasks may discard the labels intentionally; that is a different fidelity contract. A class/score/H fingerprint does not by itself preserve label assignment.

## Finite verification and constants

For N=4..6, r=s=1, enumerate parent words and calculate marker entropy plus child KL using exact selection weights. Measured bits:
[{"N":4,"markH":1.146240625180289,"kl":3.2034265038149176e-16,"residual":2.5612781244591334},{"N":5,"markH":0.9282453850927632,"kl":0.061776749302070014,"residual":3.668094039507471},{"N":6,"markH":1.0098783354369332,"kl":0.15948246883594866,"residual":5.262470208664363}]

The fixed-batch theoretical constants:
[{"r":0,"s":1,"klBits":0.6099488636120962},{"r":0,"s":2,"klBits":1.6625927681131563},{"r":0,"s":3,"klBits":2.8516216923375404},{"r":1,"s":1,"klBits":1.2198977272241924},{"r":1,"s":2,"klBits":2.272541631725252},{"r":1,"s":3,"klBits":3.461570555949637},{"r":2,"s":2,"klBits":3.3251855362263125},{"r":2,"s":3,"klBits":4.514214460450696},{"r":3,"s":3,"klBits":5.703243384675081}]

Fresh archive lenses: [distinct residuals vs conditional entropy](https://github.com/eliottcassidy2000/math/commit/c49f25f11b2fe4bb9f9cc32096eb0b1ed35877ad) motivates separating distinct-count from probability-weighted entropy; [multi-level tournament codec](https://github.com/eliottcassidy2000/math/commit/f7ff32e36084420157384eed73927d36ca01cb40) makes class fidelity vs label fidelity explicit; [eight-label switching entropy bank](https://github.com/eliottcassidy2000/math/commit/d0eae8e2331ad886d7d8c2337f6824d3751b6743) shows a finite named projection can have its own entropy rather than the full-source entropy. The prior [source/sink likelihood](https://github.com/eliottcassidy2000/each-problem/commit/eaa42db31b79937ff4326fde0573bcd6beab0009) gives the special r=s=1 total variation; the present argument adds all fixed batches and rigorous integrability for entropy. Peer's exact regular-prime paired-extension entropy lower bound is a complementary worst-case source count, not the conditional entropy of this adaptive deletion kernel. Next: growing batch r,s with n, where bounded tail shifts and fixed-order Poisson moments need replacement.
