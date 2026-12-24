# Rotation 355 — exact phase-blind sweep budget from named directed margins
Source [Boxeph S84 THM-1010](https://github.com/eliottcassidy2000/math/commit/f5e63c554a9256b47be7a3c758f2e2442b53d75d). It replaces the fixed base clearance by the actual kept maximum μ. Pass354 improved the uniform slope loss. Here one obtains the entire interval budget around one chosen witness by retaining all signed phases and allowing all unequal speeds.

Let kept speeds v_i, choose t0 at clearance μ>0, write x_i={v_i t0} ∈[μ,1−μ]. For target λ≤μ the connected component of the kept safe set containing t0 has left and right allowances
 L_- = min_i ((x_i−λ)/v_i),  L_+ = min_j ((1−x_j−λ)/v_j).
These are exact: the first endpoint in each direction is where a particular wave reaches its boundary. If w(L_-+L_+)≥2λ, their closed safe interval has enough length that it cannot fit inside any one open bad tooth of the added speed w, so a witness exists irrespective of w's starting phase. Conversely if the interval is shorter than 2λ/w, some arbitrary phase of w can cover it strictly with one tooth. This is exact phase-blind optimality for this particular interval, not a necessary condition for an actual zero-phase runner.

Eliminating the minima gives the closed sweep threshold
  T(t0)=min{ μ, min_{i,j} (x_i/v_i+(1−x_j)/v_j)/(1/v_i+1/v_j+2/w) }.
The true clearance after adjoining w is at least T(t0). This keeps the actual two active endpoint labels and requires no uniform largest-slope assumption. If one retains the actual w phase too, the exact one-interval test simply checks whether both endpoints and entire interval are inside the same open bad tooth.

## Exact difficult covering example
V={2,4,6,8,10,12,13,14,16,18,20,22,24}. Supplied S85 lists this compact primitive covering family where the old recursion, its tested best-deletion bound and measure route failed. Delete 24 and use t0=1/24; all twelve kept distances ≥1/12, µ witnessed exactly. Since every kept speed is <24, x_i/v_i=1/24. The minimum ordered-pair ratio occurs at i with v_i=2 and j with v_j=22:
  T = (1/22)/(1/2+1/22+2/24)=6/83>1/14.
The archive's uniform floor is 24/(46·12)=1/23<1/14. Thus a single named witness with the exact directional margin clears the difficult example. The interval itself is explicit; no numeric search. Similarly V=3{1,...,12}∪{182} has a witness at t0=1/39 and the exact pair-budget criterion exceeds 1/14, even though the uniform recursion is below target (see direct replay).

For general computation one can scan the earlier sum-only critical times of the kept family, maximize T(t0), and use exact rational arithmetic. This is a strictly stronger named-window test than the earlier uniform estimate in relevant cases; no global sufficiency claimed.

Archive lenses: [sharp phase-blind moment widths](https://github.com/eliottcassidy2000/math/commit/1d5b9c9cb50af8d9abaf0d1d9f7673ae639d6ade), [first-read sweep budget](https://github.com/eliottcassidy2000/math/commit/7d85ea56da3452c2815409cb45bfe013813c5997), [signed staircase slopes](https://github.com/eliottcassidy2000/math/commit/7e22ee3a26e1f02d4175c52243edb7fac3c8a493). The peer's [all-wrap lattice oracle](https://github.com/eliottcassidy2000/each-problem/commit/a255cd1d7cbb5b652bbddd9cecfeca2c00b7258d) handles multiple full wrap choices; this theorem prices one particular safe component without losing its two endpoint labels.