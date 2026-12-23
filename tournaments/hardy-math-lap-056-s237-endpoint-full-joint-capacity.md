# S237 continuation: exact joint endpoint/full-count capacity and canonical endpoint fibers

Source [S237 endpoint slack proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session237_chanpak_synthesis_20261109/endpoint_slack/PROOF.md) identifies the physical apex family E(m)=m-Q(m), H(m)=1+2m-Q(m). The [modular endpoint observer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session237_chanpak_synthesis_20261109/arithmetic_states/ENDPOINT_OBSERVER.md) gives exact digit recurrences. Here we retain both integer heights rather than just modular memory.

## Fiber identity and smallest word in each ray
Q(2u)=Q(u), Q(2u+1)=Q(u)+u+(u mod2). Thus E(2u)=H(u)-1. If m is odd, write m=2^r(2u)+(2^r-1), r≥1 exactly its run of trailing ones (u=0 permitted). Its prefix 2u is even; appending the first 1 increases E by one, and every subsequent 1 preserves E by the inherited recurrence. Hence E(m)=H(u). Consequently the exact endpoint spectrum of THIS fixed apex family is the union of pairs {H(u)-1,H(u)} over u≥0. It misses odd endpoints 7 and21 and even endpoints 6 and20, notwithstanding universal endpoints in the broader tournament class. Each positive odd endpoint realized in this family has infinitely many word parameters; for a prescribed odd endpoint N, the smallest m is 4u+1 with u minimal among H(u)=N. The smallest even m for N is 2u with u minimal among H(u)=N+1. Since H(m)=1+m+E(m), these are also the minimum full counts at these endpoint fibers within the family.

## Exact size-weighted two-height capacity
For fixed t>0 let C_t(X)=#{m≥0:E(m)≤X,H(m)≤tX}, counting canonical nonnegative integer words, NOT distinct endpoints or tournaments. Then
C_t(X)=X c(t)+O_t(sqrt X),
where c(t)=t log2 for 0<t≤2, and c(t)=log(t-1)+t log(t/(t-1)) for t>2. Log is natural.

Proof. V(m)=sum b_i 2^(-i-1), where m=sum b_i2^i, is the reversed binary fraction. The KPS S19 pair estimate gives Q=m V+O(log(2+m)), hence E=m(1-V)+O(log(2+m)), H=m(2-V)+O(log(2+m)). Exact H=1+m+E≥m+1 bounds m≤tX for counted words. Let 2^k=B∼sqrt X. On each residue r modulo B the V coordinate lies within 1/B of V(r). Thus on this bounded interval both heights differ from the corresponding linear functions of m by O_t(X/B+log X). The comparison cutoff is
m≤X F_t(V(r)), F_t(v)=min(1/(1-v),t/(2-v)),
using the second branch at v=1. This function is Lipschitz on [0,1] for fixed t: any active first branch has 1-v bounded below by a positive constant depending only on t, since the second is ≤t. Moving both height limits by O_t(X/B+log X) shifts the cutoff by the same order (the active slope is bounded away from zero). Counting each arithmetic progression in its interval and summing gives
(X/B) sum_r F_t(V(r))+O_t(B+X/B+log X).
Bit reversal permutes the uniform grid; replace its Riemann sum with the integral at error O_t(X/B). If t≤2 the second branch is smaller everywhere. If t>2, branches meet at v0=(t-2)/(t-1); integrate the first on [0,v0], second on [v0,1]. This gives exactly the displayed c(t). Note the transition at the universal half-bound ratio t=2, not a guessed statistical fit.

## Endpoint efficiency law
Among these parameter words conditioned on H≤X, the ratio E/H converges in distribution to a law on [0,1/2] with cumulative probability
Pr(E/H≤s) → -log(1-s)/log2 for 0≤s≤1/2.
Indeed the reversal V has limiting density [1/(2-v)]/log2 under the H cutoff by the same residue-cell Riemann sum. For m→∞, E/H=(1-V)/(2-V)+O(log m/m) uniformly; bounded m has vanishing relative mass. Therefore the event corresponds to v≥(1-2s)/(1-s), giving the CDF. Weak convergence at every threshold follows since the limiting density is continuous, including the endpoints. This measures the distribution of how far a canonical word falls below the optimal endpoint half-bound, not the optimum over all tournaments. The conditional density near the exact half-bound is finite, and exact saturation is a zero-density exceptional set, consistent with the inherited extremal theorem.

## Replay
800,000 integer word parameters verified the fiber identities. At X=100000 joint counts for t=1,2,3,4,8 are 69320,138632,190953,224936,301434, versus main terms approximately 69314.72,138629.44,190954.25,224934.06,301416.13. At H≤100000 proportions for s=.1,.2,.3,.4 are .1518609,.3219850,.5143681,.7368148, versus limits .1520031,.3219281,.5145732,.7369656. The proof gives asymptotics, no statistical extrapolation.

Connections: S237 physical endpoint slack, KPS S19 bit-reversal capacity, S231 two-context multiplicity. Cauchy S82 exact leading local mass factors and Neményi S132 wrapper CLT both condition on the actual physical population rather than uniform numeric labels; Littlewood S179 marked first-descent cylinders provide another exact height-conditioned population. No arbitrary H coverage; notably modular reachability cannot detect even the endpoint gaps of this fixed family.
