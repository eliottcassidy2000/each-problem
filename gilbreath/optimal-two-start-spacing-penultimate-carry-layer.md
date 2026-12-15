# The exact optimal spacing of two Gilbreath outputs at the penultimate carry layer

The [counterexample](https://github.com/eliottcassidy2000/each-problem/blob/fbeeb7f955e62142d4492d63a9fbe820e1660060/gilbreath/narrow-pair-penultimate-carry-address-counterexample.md) (independently obtained in [this parallel calculation](https://github.com/eliottcassidy2000/math/blob/3f5a2d48e40797df5a46269c712d52edc1b35f2b/research/gilbreath_narrow_scattered_address_layer_counterexample_20261215.md)) compares gaps one and two. Here is the exact minimizer over **every** positive separation: at depth N=2^k, k≥2, in the penultimate borrow layer b=k−2, the unique best gap is 1 if k≤7 and 2 if k≥8. The statement is about distinct correction addresses at that layer; summed bits and control of prime signs are separate.

Put M=N/4. Denote by U(d)=Σ_(0≤u<N) [(u+1)+min(d,u+1)] the terminal-layer count for starts 0,d, before removing any high-borrow holes. At the penultimate layer the missing offsets are odd. They occur in row u=N/2+2w and have v=2s+1 with 0≤w,s<M, w a submask of s. Thus the number of holes in the left single-coverage fringe across rows is
```
 E(d) = Σ_(0≤s<M, 2s+1<d) 2^popcount(s).
```
The right fringe has the same count by symmetry v↔u−v. If d is odd the two sets of holes cannot meet in the overlap, so the exact address count is U(d)−2E(d).

If d=2e, overlap holes are precisely pairs of supermasks of w differing by e. Complement their high bits in M−1; then s is a supermask of w iff its complement is a submask of the complement of w. The number of overlap holes is therefore H_(k−2)(e), where H is the [mod-4 submask overlap Laurent coefficient](https://github.com/eliottcassidy2000/math/blob/36475cab44cd11c0de184b8786861f671b634b66/research/weil_gilbreath_mod4_dyadic_stride_and_pair_carry_banks_20261215.md). Hence
```
 C_(k−2)({0,d}) = U(d) − 2E(d) − [d even] H_(k−2)(d/2).
```
The subtraction is once per overlap site, not once per generating offset.

The common base U(d)−2E(d) strictly increases up to d=N and is flat thereafter. In fact U(d+1)−U(d)=N−d for 1≤d<N. The only positive fringe jumps occur at d=2s+1≤2M−1 and cost 2·2^popcount(s)≤2M, whereas N−d≥2M+1. The odd-gap minimizer is therefore uniquely 1. Among even gaps the strictly smallest base is at d=2, and H_(k−2)(e) is maximized at e=1 for positive e by the submask overlap result (for k=2 it vanishes for all such e). So the even-gap minimizer is uniquely 2.

Comparing the two classes gives the signed difference (2^(k+1)−5−3^(k−2))/2, positive for k≤7 and negative for k≥8. The separate usual mod-4 optimization and the terminal optimization remain intact. The new statement rules out larger skips improving the winning high-precision address count for two outputs. It gives no estimate for the dependent correction signs at the wall from 2.
