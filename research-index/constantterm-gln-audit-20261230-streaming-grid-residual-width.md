# Streaming residual width in the literal planar grid

Pinned source: [constantterm/gln 9924a35](https://github.com/constantterm/gln/tree/9924a353b78b2920c20fdf585ae0e302d6206451). Following [the physical checkpoint audit](https://github.com/eliottcassidy2000/each-problem/commit/6eee0ddcf87b34d17e9cf8ec85aac57dd7277a43), read Circuit/Grid.lean (93 lines), PlaneNetworks.lean (244), Circuit/PlaneNetworks.lean (149), Circuit/Frame.lean (120), Circuit/Part01.lean (219), and reread CompressionStatements, Machines and Circuit/Main, all under GaussianModel/Foundations/PlanarCrossing. At least 44 distinct detailed modules cumulative (prior 40 plus four verified new ones). No Lean build or global theorem asserted.

## Exact scoped deterministic register
Let a nonzero test on a>=1 alphabet-m variables depend only on those variables, physically located at positions l through r of N>=1 wires. Order its active variables as encountered. At prefix length k retain the nonempty residual acceptance function R_u(v)=test(uv); empty residuals reject immediately. The number of distinct nonempty states D_k satisfies

    D_k <= min(m^k, 2^(m^(a-k))-1).
    D=max(1, max_{0<=k<a} D_k).

The final accepting state is unique. Distinct nonempty residuals cannot share a state in any deterministic partial sequential observer: a distinguishing continuation is accepted on one prefix and rejected on the other. Conversely the residual-state machine implements exactly these transitions. The maximum at any fixed cut is attainable by choosing distinct nonempty residual truth tables for prefixes until the smaller capacity fills. This is a sharp cutwise deterministic width bound, NOT a lower bound for arbitrary nondeterministic or tensor networks. In particular mD<=m^a. One can recycle codes at every cut, and ignore intervening irrelevant legs.

## Literal Plane construction
The source Plane.exists_merge takes a predicate on two inputs and a deterministic output f; Plane.exists_split fixes its first output and sums over the second with a predicate. Start with any Drawn m m' k N F, with m'>=mD.

1. At r introduce the final state after the scoped y_r, by exists_merge with output y_r and predicate that the state is the accepting state.
2. Move this state left across the next y_j: exists_split on t with first output t mod m, second t div m; then exists_merge with input (sigma,y_j), output t=y_j+m*delta_j(sigma,y_j), defined iff that transition exists. At irrelevant j use identity on the current residual. This retains the original y_j and forces the unique subsequent state.
3. At l close with exists_split on y_l, first output y_l, second the unique delta_l(initial,y_l), if defined. The result is F times the indicator of the test on all original alphabet inputs. Inducting backward on the wires proves this exactly; no extra weight for accepted words.

For a one-site test the two end operations suffice. Otherwise cost is 1+2(r-l)+1=2(r-l+1). Constant true tests can be skipped and false tests set the network to zero (e.g. a zero cap). Thus for ell>=1 external and q auxiliary wires (N=ell+q), scopes of maximum arity a>=1, and spans d_j, start plane_one at cost N, insert each test, use sum_lasts at cost q. The grid assertion holds at

    alphabet m^a, or m*max_j D_j
    tile count N+2 sum_j d_j+q

rather than the source m^(a+1) and 4(N+1)(s+1). Source Circuit/Grid assumes scope sizes <= fan+2, although each gate has at most fan inputs plus output, while external consistency has scope <=2. On Boolean alphabet that gives 2^max(fan+1,2), four times smaller than 2^(fan+3) when fan>=1. This is a mathematical construction using the source operations, not a compiled Lean patch.

Exhaustive deterministic replay of all Boolean predicates on a=1,2,3,4 and every input: 1,050,696 cases. Residual transitions and combined slot y+2*sigma accept exactly the truth table. Worst residual widths for these arities are 1,2,3,4. Replay tests the residual machine, not a Lean kernel certificate.

## Frame flag
Circuit/Frame.lean enforces a uniform binary flag via the cyclic r=0 neighbor and a unique ribbon setting. The extra repeated copies of the flag are not needed for this equality; force unused bits zero. More generally q=ceil(log2(s+1)) selector bits (and unused bits zero) encode ordinary branch 0 and s signed dyadic correction branches. Require neighbor selector equality around the whole cycle, no invalid codes, guesses zero in constant branches. At marked site 0 impose exponent e_j and sign b_j, elsewhere weight one. Unique ribbon setting yields exactly M.value+sum_j (-1)^b_j 2^(-e_j), even with repeated terms. This generalizes the source half/2 branch under its frame interface. No assertion of a global GLn or RH proof.

## Bridges
- [Two-state transfer](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a): compose deterministic interiors, keep the boundary.
- [Degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033): distinguish fixed cut width from global complexity.
- [First-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md): named state boundaries instead of counting all legal completions.
- The peer [narrow physical port compression](https://github.com/eliottcassidy2000/each-problem/commit/0a6a8fe3c083d8c1f8bde0f32b89dfdb74ddf34e) is independent: that reduction concerns the physical label width, while this construction concerns exact test predicates and their residual languages.

Next: follow the actual UniversalClaim implementation imports; keep source-level deductions separate from formal verification.
