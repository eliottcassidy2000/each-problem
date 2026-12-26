# Transfer 1583 — exact staircase triangle-pack exponential species

Archive https://github.com/eliottcassidy2000/math/commit/d9e9dd45db72df7816b07b4b7162d78878afbff6 (Opus May 23 S5). Retain named triangle packs rather than fitting scalar cycle counts. In the all-zero staircase T_k, every triangle consists of one whole matched pair and one other pair's endpoint. In a disjoint collection of triangles an intact pair serving as the host of one triangle cannot serve any other triangle. An extra-endpoint pair can host zero triangles and donate at most two separate endpoints.

Thus the index set canonically partitions into singletons (unused), doubletons (one triangle), and triples (two triangles). For i<j a doubleton has exactly two options, hosted at i with D_j or hosted at j with R_i. For i<j<l a triple necessarily has middle index donating both endpoints, D_j to i and R_j to l; unique. No larger block occurs. Conversely these local choices always construct disjoint triangles. Consequently the triangle-only packing polynomial J_k(x) has exponential generating series
  Σ J_k(x) z^k/k! = exp(z + x z² + x² z³/6).
The literal coefficient is
  [x^r]J_k = Σ_{b+2c=r, a+2b+3c=k} k!/(a!b!c!6^c).
The two choices on each doubleton cancel its 2! symmetry divisor. Equivalently
  J_k = J_(k−1) + 2(k−1)x J_(k−2) + binom(k−1,2)x² J_(k−3).
J_0=J_1=1, J_2=1+2x. This is a complete all-order recurrence, not a real-rootedness proof. Nor is it the full odd-cycle polynomial (pentagons and longer cycles remain).

Exact sample coefficients:
J_5=1+20x+70x²+20x³;
J_6=1+30x+200x²+240x³+10x⁴;
J_9=1+72x+1596x²+12600x³+31080x⁴+15120x⁵+280x⁶.
The last coefficient agrees with the saturated triple partition bijection in transfer 1582. A marked forbidden pair's endpoints can be treated by removing its species labels, rather than changing the entire polynomial. This is structurally parallel to the peer's disjoint-translate minimum cut reduction: each surviving atom uses at most one whole named column, and selection must preserve which endpoint is used. No full min-cut theorem.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/6a85864a93ed70e41ce9d81d2297289bdba9005a — kind-pasteur-2026-05-30-S3: formalize OCF residue rank loop
- https://github.com/eliottcassidy2000/math/commit/6e611e5cf3af4849174fe7412d1ffef31c37b740 — opus-2026-07-01-S31: checkpoint - PSL2(7) tensor-LTC soundness (Part 1) + 11-core census-to-completion script (Part 2)
- https://github.com/eliottcassidy2000/math/commit/b6e6a1e1f65b323fa0141d86af4305278a6f1633 — mac-mini-2026-06-30-S75: SIGNED CORRECTION = FOURIER OF 1_{L_C} AT HARMONICS (HYP-3787). covered(w)=2r|L_C| (diagonal=equidistribution main term) + sum_{j!=0} hat(1_{L_C})(jw) ghat(j) (signed correction = Fourier of 1_{L_C} at harmonics jw of w). L_C=N arcs => |hat|<=N/(pi m) => |signed corr|<=N/(3w) (via zeta(2)). covered(w)<=2r|L_C|+N/(3w)<|L_C| once w>N/(3(1-2r)|L_C|) => M(C u {w})>=r RIGOROUS (single huge w, explicit threshold, any w). Multi-patch <=6 huge speeds: union bound => M>=r RIGOROUS. Bounded<=threshold: lazy-cut. Residual = >=7 huge speeds (cross-harmonic hat(jw_i-j'w_j)). Verified: identity to 5-6 digits, corr~1/w, |hat|<=N/(pi m). Upgrades S74 heuristic->quantitative; Erdos-Turan IS this Fourier decay. Converges kps-S4 signed Cauchy-Schwarz. Identity+decay rigorous; proof-push not complete. No canon overridden.
