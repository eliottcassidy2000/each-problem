# Plasma arrival-time law: moving sparse selections and exact chronology without maximum target height

Read the pinned [arrival_time.tex](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p01_one_random_start/arrival_time.tex) complete L1–241 EOF. Its conditional normal limit assumes fixed finite target and mark-defect sets; its avoidance proof relies on all defect sites lying below the restart scale. We replace that step by a *named stagewise finite-set preimage bound*, depending only on cardinality even when targets lie arbitrarily high. The previous [single-window fair-walk refinement](https://github.com/eliottcassidy2000/each-problem/commit/e5c6acab2bf2afd544f49be07e1f04360c3c7f62) may be used for the same coupling; arbitrary fixed ε<1 works in the source too.

## 1. Exact first-hit transfer for an arbitrary moving sparse set

Use the source fair-walk coupling from initial height v to r. At stage s<τ height w=v_s, compare old restart y=x'_s and new restart z=x'_(s+1); they have exactly the source conditional laws, and successful replacement matches state/time count at 1+d(w) and d(w) respectively. Fix any finite set M of sites, |M|<=2^u, with no maximum-height restriction. Each step has at most two preimages, so the number of starts that visit M through j steps inclusive is <=|M| (2^(j+1)−1). Conditional on the bit prefix, y is uniform through 2^w. Conditional on the extended prefix, z is uniform through 2^(w−1+theta bit)>=2^(w−1). Therefore probability either path hits M before or at its comparison time is
     
    O(2^(u−w+d(w))).
     
This uses the unconditional replacement law given the prefix, NOT conditioning on previous success. Sum over stages via the source's uniform expected occupancy of each unit height interval. For fixed ε<1 and d(w)<=C(1+w)^ε,
     
    Pr(any occurrence before local merge) <= C' 2^(u+C''(1+r)^ε−r)
     
for all large r: sum over w in [r+j,r+j+1] and use that the slope of C(1+w)^ε is eventually <1/2. Combining with the source global replacement error gives a single exceptional probability
     
    p(v,r,u) <= O_A(r^-A)+ O(2^(u+C(1+r)^ε−r)).
     
On its complement, ALL marks with defects in M transfer, without any upper bound on their number or cardinality of their range: each individual old trajectory has no departure from a defect before it merges with the new one, and hence has the same initial mark. In each replacement the first hit to any F⊆M occurs on the common tail, or neither hits. Thus by chaining the exact shifts through all τ stages for every such F,
     
    Λ_F(x)=Λ_F(x'),    t_F(x)=τ+t_F(x') (with ∞ convention).
     
This preserves chronology, not merely equal eventual orbit states. The proof holds simultaneously for all F⊆M and all marks whose defects are contained in M, on one exceptional event. Taking u<=r/2 makes the extra failure exponentially small. The finite set can contain sites far above 2^v, because its cardinality controls preimages rather than their magnitudes.

## 2. Uniform conditional Gaussian law for landing times selected by moving marks

Let E_v be any indicator mark with defect set M_v of size<=2^u, possibly changing with v, and let p_v=d(E_v)>0. Each density exists by the source fixed-mark theorem, applied separately at each v. When u+1<=r<=√v, the source uniform sparse-defect density error from [entrance_rates](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p01_one_random_start/entrance_rates.tex) implies
     
    sup_(r−1<w<=r) |Pr_w(E_v)−p_v| << D(r−1−u)
     
for r−1−u>=1; use the trivial bound otherwise. The walk's passage time is determined by the bits and the conditional restart law is exact, so this is also the absolute error in the product with any event determined by the bits. Combine the mark transfer of §1 with the source tilted-minimum coupling (take F empty there) and its deterministic remaining landing time <=16r. Applying the centered passage estimate of the previous note (with the explicit shift r/gamma relative to the source center) yields
     
    sup_s |Pr_v(t_lab(x)<=v/gamma+s b_v, x∈E_v) − p_v Φ(s)|
      << D(r−1−u)+r/sqrt(v)+p(v,r,u).
     
The denominator itself differs from p_v by O(D(v−u)), no greater than the D(r−1−u) term. Consequently conditional Gaussian convergence holds for such moving/possibly vanishing-density selections whenever
     
    [D(r−1−u)+r/sqrt(v)+p(v,r,u)] / p_v →0.
     
This states the exact relative-error price, in contrast to the source's qualitative fixed positive density condition. For instance for any u=o(r), r=v^(103/231), under the source exponent D(h)<< h^(−25/206), it suffices that p_v >> v^(−25/462) in the sense p_v/v^(−25/462)→∞. This is a condition on actual densities, not their unverified positivity. It is for tilted landing, whose post-restart time has a uniform deterministic bound. It does not assert Gaussian first hitting for arbitrary moving sets with arbitrarily long remaining times.

## 3. Moving first-hit targets: quantile in place of worst restart time

Suppose E_v consists only of visitors to F_v, and |F_v ∪ M_v|<=2^u. For the exact transferred first-hit time replace the source worst-case residual m_r by any chosen cutoff h_v. Before restricting to coupling success the restart law gives a tail bound
     
    q_v = sup_(r−1<w<=r) Pr_w(x∈E_v, t_(F_v)(x)>h_v).
     
Then the same upper/lower sandwich yields absolute joint Gaussian error
     
    O(D(r−1−u) + (r+h_v)/sqrt(v) + p(v,r,u) + q_v).
     
For h_v larger than sqrt(v) the bound is trivial but still valid. After normalizing by p_v, vanishing of this expression relative to p_v suffices. Thus a small selected-tail probability is enough; a universal maximum hitting time from every restart is unnecessary. There is no proof here that such a cutoff automatically exists uniformly in moving F_v. Fixed F and E are recovered by the source order of limits. Rare events with zero density, such as the exact doubling-only P(3), remain outside the Gaussian guarantee.

## Roots and scope

- [Cauchy exact hard-core conditioned lengths](https://github.com/eliottcassidy2000/each-problem/commit/9895ce883c88b5d5536ccdcf52ce71966ee1314f) distinguishes true stage conditioning from naive independence.
- [Klein named CRT support kernel](https://github.com/eliottcassidy2000/each-problem/commit/625cc74bdff7e1d6cdb3f5a821d54fb5fccf025b) keeps the actual named exceptional sites rather than a scalar; here the cardinality bounds probability but the mark is still transported exactly.
- [Earlier exact first-hit count-band separation](https://github.com/eliottcassidy2000/each-problem/commit/85a8a6731280569199f964d605774bdf72be6575) and [residue clock window averaging](https://github.com/eliottcassidy2000/each-problem/commit/1649caf96a0ea4fd0cd51e69d16091b935400340) both require keeping first-hit chronology distinct from shared late state.

Next source chapter is critical_time.tex. No uniform fixed-input descent or proof that visitor density is one.
