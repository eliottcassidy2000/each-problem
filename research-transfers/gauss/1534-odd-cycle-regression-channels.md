# Transfer 1534 — Exact odd-cycle regression channels and asymptotic correlation

Source: https://github.com/eliottcassidy2000/math/commit/13df2d37c7a2b3444f40b270511363f1485eb05d (Opus April4 S23). It requests algebraic proof of coeff_3(n)=a(n−1), higher-length sum, and an asserted correlation limit 0.956. For the precise uniform labeled ensemble, the channel identity follows from OCF and the true asymptotic correlation is 1.

Fix distinguished new vertex v in random n-tournament, parent old n−1. By partitioning odd-cycle packs into those avoiding or containing v, exactly
    Delta H = Σ_{odd cycles C through v} 2·1_C·H(T−C).
Sum over possible named oriented simple cycles C (rotation fixed at v). This is the exact OCF identity; H(T−C) uses only complement edges, independent of the cycle event. For odd length ell≥3, number of possible cycles (n−1)_(ell−1), probability 2^−ell. Mean channel Y_ell =
    2 (n−1)_(ell−1) 2^−ell h_(n−ell)
    = (n−1)!/2^(n−2) if ell<n,
      (n−1)!/2^(n−1) if ell=n odd,
using h_j=j!/2^(j−1) for j≥1 and h_0=1. This proves equal mean on all lower odd lengths and a half-weight on the spanning odd cycle.

For each such possible cycle, its forced arcs contain exactly three shared-center wedges on triples containing v: the wedge at v between its two cycle neighbors, and one at each neighboring center. Each has product −1 in center-outgoing sign convention; every other wedge of Delta C3 has at least one unforced independent fair edge that is not an edge wholly in the complement. (If a new edge is forced, its old endpoint lies in the cycle, so its paired unforced edge is not wholly in the complement.) Thus Cov(Y_ell,Delta C3)=3/4 E Y_ell. Divide by Var Delta C3=3 binom(n−1,2)/16 as transfer1528, giving channel slope 4 E Y_ell/binom(n−1,2). Every ell<n has slope (n−3)!/2^(n−5)=a(n−1); the spanning odd length has half. The number of effective length channels is (n−2)/2; total recovers a(n)=(n−2)a(n−1)/2. In particular coeff3=a(n−1) for n≥4, other channels total (n−4)a(n−1)/2. This is exact conditional expectation of the cycle channel against the triangle regression, not an identity for every individual tournament.

For the separate correlation claim, normalize f=H/(n!/2^(n−1)). Its degree-2k Walsh shell consists exactly of linear forests with r nontrivial paths of even edge lengths and total 2k edges; every valid support has coefficient magnitude 2^r/(n)_(2k). Proof: expansion over Hamilton permutations as in transfer1517, contract chosen runs; any odd-length component cancels by orientation reversal, all-even orientations add. Count supports via compositions of k into r parts and ordering the 2k+r sites, divided by 2^r r!. Hence exact variance V=Σ_{k≥1} V_k, with
    V_k=Σ_{r=1}^min(k,n−2k) binom(k−1,r−1) 2^r(n−2k)_r/[r!(n)_(2k)].
In particular V1=2(n−2)/(n(n−1)). Since centered C3 is a positive scalar multiple of the degree2 projection of f, corr(C3,H)=sqrt(V1/V) exactly. No multiplication of unrelated correlations is valid in general.

Tail proof: (n)_(2k)≥(n/e)^(2k) because geometric mean of the largest 2k integers among1..n is at least that of the entire range, n!≥(n/e)^n. The numerator sum is ≤(4n)^k. Thus V_k≤(4e²/n)^k uniformly in k; k≥3 sum O(n^−3). Direct V2=2/n²+O(n^−3), V1=2/n−2/n²+O(n^−3). Therefore V=2/n+O(n^−3), and
    corr(C3,H)=1−1/(2n)+O(n^−2) → 1.
Exact finite formula numerical values:
[[4,0.3333333333333333,1],[5,0.31666666666666665,0.9733285267845753],[6,0.28888888888888886,0.9607689228305228],[7,0.2599206349206349,0.9570948408340446],[8,0.23392857142857143,0.9570948408340445],[10,0.1926543209876543,0.9606149904538511],[20,0.09927424425373278,0.9768798628942348],[50,0.03995936775596012,0.9902463955654605],[100,0.019995133736147627,0.9950577390283296]]
Indeed n7,8 correlation0.95709, close to the archive's extrapolation, then rises. The archived finite R² and thermal peaks are not universal limiting constants; this proof addresses only uniform labeled sampling and the specified adjacent-cycle regression. Other Gibbs or class-uniform measures require separate controls.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/cfc52d71ef381713206b053f857909abad2b2743 — opus-2026-07-17-S372: close-out -- THM-1095 THM-965 template does not extend to k=3 + recommendation to abandon the uniform ledger route + THM-1090 amended + 2 scripts + HYP-7550 + session log
- https://github.com/eliottcassidy2000/math/commit/e6a178cdb60188b58936567a58af8afaf5219657 — oracle-2026-06-01-S532b: independent pairs determine iso class iff n<=4; coupling gap (HYP-2013, complements S532)
- https://github.com/eliottcassidy2000/math/commit/4b861656d2f8ce879193ac46ca4add90bbb6d6cf — mac-mini-2026-07-09-S62 cont.: consolidate covering-case state + 4 good-period Lean cores sorry-free (add gap_split_pigeonhole) + own MISTAKE-128 (c<D3 broken, use LEM-013 actual-mu); session log
The failed template, independent-pair coupling gap and gap-split pigeonhole all separate an exact low-order decomposition from an unjustified asymptotic extrapolation. The full Walsh support proves the correlation tail here.
