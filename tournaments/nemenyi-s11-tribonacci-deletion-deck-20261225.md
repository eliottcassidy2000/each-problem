# S11 transfer: all named Tribonacci deletion cards and the deck transform

Historical [S11](https://github.com/eliottcassidy2000/math/commit/0d9376b78be7b9581444509d0615551f3757a67f) corrected the exponential extrapolation for the full tiling tournament T_n: i->j iff j=i+1 or i>j+1. Its Hamilton counts f_n obey f_0=f_1=f_2=1, f_n=f_(n-1)+f_(n-2)+f_(n-3). The following retains all individual deletion marks.

For any subset S of the ordered vertex interval, let l_1,...,l_r be lengths of its maximal consecutive runs. Across any gap at least one missing vertex separates the runs, so every cross arc goes from the higher run toward the lower run. Consequently T_n[S] is the directed ordinal sum of the run tournaments, in decreasing-label order, and
 H(T_n[S])=product_j f_(l_j).
This includes the empty subset. It follows by a literal concatenation bijection (no path can leave a lower run and reenter a higher one).

Let F(z)=sum f_n z^n=(1-z²)/(1-z-z²-z³). The deletion deck sum over all k omissions, with n total sites, is
 D(n,k)=[z^(n-k)] F(z)^(k+1).
Proof: each of the k missing sites is a separator between k+1 possibly empty runs of surviving sites. The weak composition of n-k into k+1 run lengths corresponds to exactly one labeled deletion card. Summing the product of f values gives the coefficient. Thus
 sum_{n,k} D(n,k) z^n u^k = F(z)/(1-u z F(z)).
This is a genuine named-card lift, unlike a Perron-root approximation of the Tribonacci total. For one deletion the sum is the convolution [z^(n-1)]F²; for k near n, all runs of length <=2 are neutral, while each surviving consecutive triple contributes the first nontrivial factor.

Stronger, the entire distribution of H over k-deletion cards is a multiplicative convolution of the atom bank {length l, value f_l}; characterize it by the coefficient of z^(n-k) in the (k+1)-fold product in the monoid algebra of positive integers under multiplication. No calculation of the original Hamilton paths is needed.

Replay independently by exact subset path DP for all 8,191 subsets over n=0..12. At n=12 and k=0,...,12 the sums are 653,2264,4218,5468,5435,4332,2828,1528,675,240,66,12,1. All individual cards agree. This connects the [peer's marked two-root deck](https://github.com/eliottcassidy2000/math/commit/360b7d3c080b10cc18e7c6e68918255e94cdde5b) with S11's run decomposition: the cuts are literal and retain their positions. It makes no general tournament reconstruction claim.
