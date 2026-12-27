# Transfer 1869 — exact minimax sieve-cover budget by named LCM partitions

Source: https://github.com/eliottcassidy2000/math/commit/e4cec6635e20c7a2971ca09554cc1de75d6a22ec (S554o/HYP-2060). Many counterexample-necessary conditions are overlapping; isolate the denominator-sieve part and solve its finite optimization exactly.

For target 1/n, a hypothetical counterexample must have a speed divisible by every q=2,...,n. Equivalently, it must cover the divisibility-maximal atoms
`A_n={floor(n/2)+1,...,n}.`
Every smaller denominator divides some maximal atom (take the largest multiple not exceeding n). Consider at most k *selected covering speeds*, not the full n−1 family. The minimum possible largest selected speed is
`B_k(n)=min_(partition P of A_n into <=k blocks) max_(B∈P) lcm(B).`
Proof: every cover assigns each atom to a speed divisible by it; nonempty fibers give a partition and each speed is at least the block LCM. Conversely use those LCMs (coincident LCMs may be merged). This also permits arbitrary spectator speeds; adding speed1 gives primitive gcd whenever there is an available spare slot.

**Exact finite compiler.** For mask S and k slots use f(∅,k)=0,f(S,0)=∞ for S≠∅, and
`f(S,k)=min_(B⊆S containing its smallest named atom) max(lcm(B), f(S\B,k−1)).`
The smallest-atom convention avoids duplicate partition orders. If some actual core speeds already cover atoms, delete their atoms first; the same recurrence is the optimum for the remaining covering speeds, with any lower speed bound on the remaining names handled by rounding each LCM upward to its first allowed multiple. (If distinctness of additional slots is required, merging identical values preserves the at-most-k guarantee.) The recurrence is O(k*3^|A|).

Exact thresholds for n14, k=1,...,7:
`360360, 910, 143, 72, 40, 24, 14.`
A three-speed optimal cover is {120,126,143}; four-speed cover {72,70,11,13}; five-speed {40,36,11,13,14}. At max height <=70 at least five selected names are needed, and at height <=39 at least six. These are exact *sieve* lower bounds, not loneliness results.
For n16: 720720,1680,180,112,70,36,30,16.
For n18: 12252240,5040,630,180,132,90,36,30,18.
For n22: 232792560,38896,2288,323,221,176,90,60,42,36,22.
For n26: 26771144400,277200,7429,1386,391,306,255,154,80,60,48,42,26.
All computed by the integer subset recurrence, with attaining partitions retained. At n14 if a six-small core lies in 1..12, both 13 and 14 are uncovered; one outside speed covering both is necessarily >=182, otherwise at least two outside names are spent. This is a simple physical port budget for the seven-exterior residual, not a claim that the rest of the 26 conditions become incompatible. In particular high pairwise resonance energy in the source is a proxy, not a necessary full-energy bound, and the CRT classes need only some class block at each t, not every class simultaneously.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/75815b10bf39d4f0ff0a878302971845b779ac5d — mac-mini-2026-06-20-S6: LRC(14) sector cover is irreducibly aggregate (consec max measS7 via no sub-structure); slow/fast 7-band trade mechanism; HYP-2704 + reflection
- https://github.com/eliottcassidy2000/math/commit/20704eb6db9d47890ca1865064d0c8ed5d336aed — mac-mini-2026-06-18-S7-angleB: THM-536 Sturmian partial-sum reframe of seven-sector cover (Angle B) + HYP index + reflection + session log + adversarial THM-534 confirmation
- https://github.com/eliottcassidy2000/math/commit/3ae73bbea01af53d10bd03d7b3ef426ce710d1fa — kind-pasteur-2026-03-16-S116l: Pisano and agents
The sector cover and Sturmian partial-sum work both show why the aggregate matters, and the Pisano source's divisibility-period perspective motivates LCM rather than counting duplicated divisor conditions. The named atom assignment is a Ferrers/packing-style exact compression, with no unjustified equivalence to a proof of LRC.
