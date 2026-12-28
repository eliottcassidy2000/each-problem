# Soft tournament packing identity, exact saddle and independence threshold

Transfer 910, [kind-pasteur S12](https://github.com/eliottcassidy2000/math/commit/c8882b3595da1e0857e9dc06bc9d5fee678b0ab6). This answers the archived soft OCF question mathematically, without attributing any predictive or performance claim to an attention model.

Let q_ij+q_ji=1 for i≠j, independently orient the pair i,j with probabilities q_ij, q_ji, and put x_ij=q_ij−q_ji, x_ji=−x_ij. The soft Hamilton path function H(q)=Σ_perm ∏_adj q_ij is exactly the expected Hamilton count.

**Exact weighted odd-cycle packing identity.** Give every named directed odd simple cycle γ weight w(γ)=2∏_(ij in γ)q_ij; sum over all collections of vertex-disjoint such cycles (empty collection included) the product of weights. This equals H(q) at every q, not just in a small-temperature limit. Apply the ordinary odd-cycle packing identity to each random tournament and average. Each pack uses distinct unordered edges, so its joint presence probability factors, regardless of how other potential cycles overlap. The conflict graph is on named potential directed odd cycles with literal vertex-overlap edges; this construction is not a graph of thresholded or averaged cycle counts. For tied logits the zero-temperature hard limit is a fair random edge on each tie; arbitrary deterministic tie-breaking need not give that same limit.

## Exact Hessian at the fair point

Normalize F(x)=H(q)/(n!/2^(n−1)). Then
```
F(x)=1+[2 Σ_(i<j) x_ij²−||x1||²]/[n(n−1)]+O(||x||⁴).
```
The argument is by the exact path-block expansion. Expand ∏_adj(1+x_ij) in the average over permutations. A selected edge set must be a vertex-disjoint collection of path blocks. Reversal of any odd-length block cancels its coefficient while preserving the other selected edges. Degree two therefore comes only from two consecutive edges, giving 2(n−2)!/n! per named wedge with the appropriate sign. At vertex j the sum over unordered neighbors i,k equals −(1/2)[(Σ_i x_ji)^2−Σ_i x_ji²]. Sum over j and obtain the displayed coefficient; all odd degrees vanish by total reversal.

Split the skew edge space orthogonally as cycle/zero-score space and gradient x_ij=t_i−t_j with Σt_i=0. For gradient, Σ x_ij²=nΣt_i² and ||x1||²=n²Σt_i²; for cycle the score vanishes. Consequently, in ordinary Euclidean free-edge coordinates, the Hessian has eigenvalue 4/[n(n−1)] with multiplicity binom(n−1,2), and 2(2−n)/[n(n−1)] with multiplicity n−1. Every n≥3 has a strict nondegenerate saddle at fair logits: small balanced perturbations increase the expected count, small score-gradient perturbations decrease it. This is neither a global extremizer theorem nor a statement about accuracy. It is a local structural diagnosis of the proposed soft objective.

## Sharp k-wise independence requirement

With D=2 floor((n−1)/2), D-wise independent fair orientations guarantee E H=n!/2^(n−1). For n≥3 this independence level is exact: for a fixed D-edge ordered path, condition a uniform tournament on the product of its edge signs being +1 or −1. Each resulting distribution is (D−1)-wise independent; the full path character is the only nonzero nonempty sign moment. The selected-path coefficient of F is exactly 2(n−D)!/n!, since the D+1 named vertices must be consecutive in forward or reverse order and D is even. Thus the two conditional distributions give F expectations 1±2(n−D)!/n! respectively. No lower independence order can uniformly justify replacing the correlated orientations by the product soft model.

To see the upper degree bound without relying on a truncation argument, use the path-block expansion above. Every selected component is an even-length path after cancellation. The total degree is even and at most n−1, giving D; the single D-path coefficient proves it is attained. The exact degree was already derived in the historical [path reversal proof](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203); the distributional threshold is the new interpretation. More generally D-wise independence with the specified marginal probabilities suffices for H(q) to equal the mean. It need not give independence of every cycle-pack presence event, but the signed path polynomial is sufficient.

## Independent coefficient checks

For n=3..7, explicitly enumerate all permutations and compute (i) the homogeneous degree-two coefficient evaluated at a fixed integer skew board, using x_ij=(3i+7j mod5)−2 for i<j and zero-based labels, (ii) the top coefficient counting permutations containing the named D-path 0,1,…,D. The raw sums before dividing by n! match:
```
{
  "checks": 5910,
  "out": [
    {
      "n": 3,
      "D": 2,
      "d2": 0,
      "expected": 0,
      "top": 2
    },
    {
      "n": 4,
      "D": 2,
      "d2": 16,
      "expected": 16,
      "top": 4
    },
    {
      "n": 5,
      "D": 4,
      "d2": 120,
      "expected": 120,
      "top": 2
    },
    {
      "n": 6,
      "D": 4,
      "d2": 960,
      "expected": 960,
      "top": 4
    },
    {
      "n": 7,
      "D": 6,
      "d2": 8400,
      "expected": 8400,
      "top": 2
    }
  ]
}
```

## Concept translation

The [source Cartan/soft OCF proposal](https://github.com/eliottcassidy2000/math/commit/c8882b3595da1e0857e9dc06bc9d5fee678b0ab6) motivates a provable relaxation rather than inferring a Lie algebra from dimensions. [The two root-system register](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa) separates score weights from skew geometry. [Previous finite-type skein expansion](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76) identifies the physical support on which the higher-degree parity alias lives. Hardy's extensive Walsh layer calculations show a related distinction between typical squared energy and worst-case deterministic higher-order terms; not inferred from this Hessian. The exact soft identity and sharp independence threshold establish which probabilistic assumptions are needed before interpreting an attention-derived soft tournament.
