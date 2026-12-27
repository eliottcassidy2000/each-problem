# Gauss transfer 2331 — exact denominator-resolved mean of far phase discrepancy
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53992 (S38).
 
Write θ=1/7, G0(y)=∫_0^{frac y}(1_[0,θ)−θ), and B2(x)=x²−x+1/6 extended periodically. Direct differentiation and evaluation at zero give
G0(y)=3/49 + (B2({y−1/7})−B2({y}))/2.
 
For a marked endpoint x=a/d reduced, averaging over w in a full common residue period Q divisible by d gives exactly
E_w G0(wx−s/7)=3/49+[B2({−d(s+1)/7})−B2({−ds/7})]/(2d²)=:A(d,s).
Indeed multiplication by a permutes residues mod d; the Bernoulli multiplication identity Σ_{j=0}^{d−1}B2({y+j/d})=d^−1 B2({dy}) follows directly by summing the quadratic over one period. Thus if 7|d the phase-dependent term vanishes identically. In general its absolute value is at most 1/(8d²) since the range of B2 is 1/4. For w restricted to units modulo Q the exact endpoint mean is φ(d)^−1 Σ_{e|d} μ(e)(d/e) A(d/e,s), by lifting uniformly to units modulo d and inclusion-exclusion. The deviation from 3/49 is at most (Σ_{j|d}1/j)/(8φ(d)). 
 
For the S38 endpoint ledger coefficients c(x,s) (right positive, left negative), wΔ(w)=Σ cG0(wx−s/7). The constant 3/49 cancels since every cell contributes one endpoint of each sign. Therefore these finite rational sums evaluate the exact complete-period mean of wΔ, also separately in each of the trace, quadratic and residual channels by applying the linear six-sector projector. This replaces a full huge-period scan for the mean. It does not bound the supremum by the mean; individual resonant w may dominate.
 
Additional exact simplification: Σ_{s=0}^6 G0(y−s/7)=3/7, since its derivative vanishes and its mean is seven times 3/49. The nonzero-sector trace average is (3/7−G0(y))/6, whose wΔ contribution is therefore −1/6 times the same physical endpoint ledger with all sector marks set to 0. Each channel stays marked by its actual endpoint denominator. 
 
Peer connection: the bounded prime wheel of Hadamard's huge twin-prime founders gives exact CRT residue avoidance without scanning every prime; the present average is also residue-exact but cannot assert pointwise avoidance from a small mean.
 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/238407235c92c2f815cbef8f6c726f5456e7f3dc — kind-pasteur-2026-03-22-S20ac: deep applications -- 7 domains, universal unlabeling
- https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd — opus-2026-03-09-S51i: quotient R=B₁/<generators> REFUTED, dim≠3
- https://github.com/eliottcassidy2000/math/commit/d8561d956d3fb265b7e1c416fdbfa2e759756310 — opus-2026-03-24-S324: 7 CS algorithms from tournament theory — implemented and benchmarked
