# Deep-positive inverse Palm measure and the first-hit ballot law

2026-12-24. Answers Hadamard's [weighted positive inverse four-count](https://github.com/eliottcassidy2000/each-problem/commit/ee1051d78b41f47f68d8a0167ba29041175c2062). We separate a rigorously defined Palm *reference law* from an assertion that a fixed physical root has that law.

Use target debt t≥2h and inverse parity-pair marks v=(0,1,2,3) with j=(0,1,1,2), C=(0,1,2,5). Use reverse time i=0,...,h−1 and J_i=Σ_(l<i)j_l. The source proves that a fixed parity tape is feasible for every one of its 3^h rounded tapes iff
    B_0 ≡ A_v=Σ_i 3^(J_i) C[v_i]/4^(i+1) mod 3^J.
This is a genuine residue cylinder, not a probabilistic independence premise.

## 1. Exact tilted reference measure
Start with Haar terminal B_0∈Z_3, counting all named feasible inverse histories. Weight each history by 3^(J−h), as the source prescribes, and normalize by 4^h. For any named v and e lists, the raw measure of the cylinder is 3^−J; multiplying by the weight and dividing by 4^h gives 1/(4^h3^h). So the normalized law is exactly:
* choose each parity-pair mark uniformly and independently among four;
* independently choose each rounded input digit uniformly among three;
* given v,e, choose B_0 uniformly in A_v+3^J Z_3.
Moreover, the affine inverse maps send B_0 on this cylinder bijectively and measure-preservingly to Haar B_h∈Z_3 after the exact division by 3^J (unit multiplication and translation). Thus B_h is independent of both tapes in this tilted law. This is an explicit change of measure on physical congruence-compatible histories, not an invariant distribution at the actual root B=0.

The terminal marginal is a mixture of cylinders, NOT uniform. It converges weakly in Z_3 as h→∞ to the law of the convergent random series
    B=Σ_{i≥0} 3^(J_i) C[v_i]/4^(i+1).
Indeed J_i→∞ almost surely. The limiting law satisfies μ=(1/4)Σ_v (x↦(C[v]+3^j x)/4)_*μ. This is the two-step affine perpetuity for fair parity. The individual maps (x→x/2) and (x→(3x+1)/2) composed independently generate the four pair maps, so equivalently μ satisfies their fair mixture fixed-point identity, by uniqueness (couple the two sequences; 3-adic difference tends to zero). Group initial even runs until first odd, giving μ=Σ_(a≥1)2^−a (x↦(3x+1)/2^a)_*μ. In particular μ(0 mod3)=0, μ(1 mod3)=1/3, μ(2 mod3)=2/3. This is not Haar.

## 2. First positive debt hit: exact ballot tariff plus a deterministic ternary mark
Restrict to histories whose terminal state first hits level t at their final clock, with all h prior states strictly below t. On reverse parity tape this is exactly S_i=J_i−i>0 for i=1,...,h. Under the tilted reference law increments j−1 are iid lazy symmetric with probabilities 1/4,1/2,1/4. First step must be +1, i.e. v_0=3. Since t≥2h ensures the source inverse theorem, every path satisfying this condition has the same weight in the reference measure, independent of rounded tape.

Reflection at zero of the lazy walk (zero steps are unchanged by reflection) yields
    Pr(S_i>0 all i≤h, S_h=d)
      = 4^−h [ binom(2h−2,h+d−2) − binom(2h−2,h+d) ], d≥1,
where out-of-range bins vanish. Summing over d telescopes to
    Pr(first-hit restriction) = binom(2h−1,h)/4^h ~ 1/(2√(πh)).
Thus the source's total weighted mean 4^h, with this marked first-hit restriction, becomes exactly binom(2h−1,h); for prescribed earlier debt t−d use the corresponding single endpoint count. This is an exact aggregate tariff before conditioning on actual reachable B.

More sharply, on EVERY actual first hit of positive level t≥2 from below the last pair has j=2, v=3. Its inverse congruence requires 4B_0−5≡0 mod9, hence B_0≡8 mod9. This physical necessary condition does not need Haar or large-h assumptions. In the weighted first-hit law the full terminal B_0 marginal is accordingly supported on one ninth of the naive uniform bank.

At long horizons the marked reverse parity prefix has the strict-positive lazy-walk Doob law: for any named positive prefix of k steps, end d>0, limiting probability equals 4d·4^−k. Proof: survival for h−k future steps from d is Σ_{a=−d+1}^d Pr(S_(h−k)=a) ~ 2d/√(πh), by reflection and the binomial local limit. Divide by the total first-hit survival ~1/(2√πh). In particular first step v=3 has probability 1; subsequently transition weights are (1/4)·(s+j−1)/s for each named parity mark, with zero transition to 0. The strict positivity enforces J_i≥i+1, so the random series for terminal B converges uniformly over these prefixes in the 3-adic metric. This gives a well-defined limiting first-hit Palm terminal measure, distinct from the unconditional fair perpetuity (indeed B≡8 mod9).

No claim is made that the root-initiated controller samples this size-biased measure, or that a first hit whose history is longer than the severe-depth condition t≥2h obeys the same all-tapes law. The deterministic last-step mod9 obstruction remains valid at all positive levels t≥2. The formula identifies the precise reference law an actual hitting distribution would have to be compared against.

## Small exact checks
For h=1..8 enumerate all 4^h parity-pair tapes, discard the first nonpositive partial sum, tally by final debt, and verify the ballot counts above. The total counts by h are 1,3,10,35,126,462,1716,6435. On every retained tape the leading correction term is 5/4 and all later terms divisible by9, so terminal residue is 8 mod9. No need to enumerate rounded e-tapes individually, by the all-or-none theorem. For unconditional tapes, the displayed μ recursion follows from coefficient maps, and its mod3 equation is a direct exact 3-state calculation.

This is a measure on the actual congruence-compatible marked inverse histories, not a proof of root reachability, a physical stopping-time distribution, or rounded-return growth 3.
