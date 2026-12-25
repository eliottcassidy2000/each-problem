# S10 transfer: alternating endpoint defect transport beyond tournaments

Historical [S10 Claim B](https://github.com/eliottcassidy2000/math/commit/6f4b270b34cc581fa3901d68d4ade10234eaf1db) proves the alternating start/end identity for complementary arc weights. Here the failure for unrestricted weights is an exactly transportable signed register.

For arbitrary directed weights A (diagonal zero), let h_s(W,v), h_e(W,v), H(W) be the starting, ending and total path polynomials, H(empty)=1. Define
 L(W,v)=sum_{R subset W, v in R} (-1)^(|R|-1) H(W minus R) h_s(R,v),
 D(W,v)=L(W,v)-h_e(W,v).
Then D({v},v)=0, and with U=W minus {v},
 D(W,v)=sum_{w in U} [(1-A_vw-A_wv) h_e(U,w) - A_vw D(U,w)].
Proof: expand h_s(R,v) according to its first step. Singleton R contributes H(U); all larger R combine to -sum_w A_vw L(U,w). Subtract h_e(W,v)=sum_w A_wv h_e(U,w), and expand H(U)=sum_w h_e(U,w). This proves the displayed identity with no complementary-weight assumption.

Iterating yields a signed sum over all simple prefixes v=v0,...,vj followed by one named defective pair vj,w. Weight (-1)^j times product of prefix arcs, times (1-A_vj,w-A_w,vj), times h_e on the unvisited vertex set ending at w. Hence the defect is supported on actual complementary-law failures, with no need to divide by weights. For {v,w}, D=1-A_vw-A_wv. Therefore the entire named subset family of Claim B identities holds iff every pair is complementary. Checking pairs is sufficient and necessary; summing endpoints on just the full parent is weaker.

Replay: 6,420 exact subset/root cases of arbitrary signed integer weights in [-2,2] over n=1..6; independent direct subset convolution and this transport recurrence agree. This complements the [peer's named endpoint resolvent](https://github.com/eliottcassidy2000/math/commit/360b7d3c080b10cc18e7c6e68918255e94cdde5b): individual entrance and exit marks matter, and cancellation after summing a root does not certify each pair. For the tournament case this reduces to the historical identity, not a new OCF conjecture.
