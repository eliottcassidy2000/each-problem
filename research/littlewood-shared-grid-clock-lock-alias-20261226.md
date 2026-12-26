# Shared-grid phase-lock aliases: exact marked CRT law

Transfer 756/5413, index 492: [Kind-Pasteur S116n29](https://github.com/eliottcassidy2000/math/commit/0f222233f7587b95373fcdb9ee94c14a356c1104). The archive includes analysis code and a printed feature report. Here we audit the reported aggregate values and their estimator lattice; no recording or musical passage is fetched or reproduced.

## The hidden grid in the old 43/112/267 coincidence

The archived sample rate is 22,050. The reported low-frequency peak 43.1 Hz is consistent precisely with FFT bin k=4 of N=2048, i.e. 43.06640625 Hz, assuming the conventional defaults in the code. Likewise the reported tempo 112.3 BPM and beat duration 534.1 ms agree with lag L=23 frames of hop H=512: 112.347146739... BPM and duration 0.5340589569... s. Those defaults are inferred from the code and numbers, not independently recovered from the audio or its historical library version.

Consequently under that grid model f_est × Δ_est = (k s/N)(LH/s)=kLH/N=23 cycles per beat, and half-beat duration × f_est=11.5. This is dimensionless, and the sample rate cancels exactly. The equality is built into the analysis grid; it is not evidence the physical bass was intentionally tuned to the tempo, nor that 43 is an exact frequency. The 267 milliseconds versus 267 cents comparison is dimension-dependent: an octave-reduced 7/6 has 266.87 cents, but changing time units changes the numerical coincidence.

Even assuming ideal nearest-bin and nearest-lag error ≤1/2, the product of true frequency and true beat duration can range from (3.5×22.5)/4=19.6875 to (4.5×23.5)/4=26.4375 cycles per beat. The nearest-lag tempo uncertainty interval would be 109.9568–114.84375 BPM. These are conditional quantizer cells, not verified confidence intervals for the historical feature extractor. The rounded BPM's 0 mod 7 is therefore not invariant throughout that cell. The chroma maximum gives a pitch-class prominence, not an independently established key; a mean magnitude ratio is not the ratio of squared energy; the printed sixteenth-like count 133 is larger than triplet-like 122 (the source only compares the latter with the eighth-like count 109).

## Exact modular null model for apparent clock locking

Let N/H reduce to q/a where gcd(a,q)=1. The estimator's cycles per beat reduce mod 1 to aKL/q. Hence exact apparent return is equivalent to KL≡0 mod q, and the primitive return period is q/gcd(q,KL). This is the *estimator* winding, not a physical musical return.

Under the stated finite null model K and L are independent uniform residues mod q. More generally keep one named FFT-bin K and m independently uniform frame lags L_i. The number of (K,L₁,...,L_m) producing specified residues c_i=K L_i mod q is exactly
  Σ_{g | gcd(q,c₁,...,c_m)} φ(q/g) g^m.
Proof: K with gcd(q,K)=g has φ(q/g) possible values. Each target equation has g solutions iff its c_i is divisible by g, otherwise none. This proves the full joint law, including shared-grid dependencies and all CRT factors. Multiplication by a unit a does not change it.

For one product and q=∏p^e, the exact marginal valuation probabilities at each prime are:
  Pr(v_p(KL)=j)=(j+1)(1−1/p)^2 p^−j, 0≤j<e;
  Pr(v_p(KL)≥e)=p^−e[1+e(1−1/p)].
Indeed, for a single uniform residue the valuation tail equals p^−j up to j=e, and pairing independent valuations gives a truncated geometric convolution. Conditional on valuation, the unit part is uniform. CRT makes distinct prime slots independent, hence these values completely determine the distribution of the estimator return period. For q=4, periods 1,2,4 occur with probabilities 1/2,1/4,1/4. A quarter-hop grid puts half of all independent residue pairs at a nominal integer winding, so that equality alone is a weak test.

For m lag returns with a shared bin, the all-lock probability is E[(gcd(K,q)/q)^m]. For each prime power p^e its factor is
  p^−e+(1−1/p)p^(−me) Σ_{j=0}^{e−1}p^((m−1)j).
For m=1 this is the earlier zero-product probability; for m>1 it is strictly larger than the independent-return product because the conditional return chance g/q is nonconstant. Thus repeating lag marks on one shared grid does not give independent evidence. For squarefree q the factor reduces to 1/p+(1−1/p)p^−m. At q=42 one lock is 195/1764 ≈.110544, two sharing a bin ≈.040830 vs .012220 under independent bin resets, and three sharing a bin ≈.029273 vs .001351 under independent resets. As m→∞ the shared-bin probability tends to 1/q, the K=0 residue contribution; if K is known to be a unit, it is instead q^−m. The named gcd register is sufficient and indispensable to distinguish these conditional laws.

The same arithmetic describes multiplication tables mod q: uniform pair counts by residue, and shared-row product tuples. The degree-one row period, not a scalar histogram, decides if successive return tests furnish independent information. This is a reusable null model for the older modular multiplication wedge discussions; it is not a Collatz descent statement.

## Exact replay
For each q=2,...,128 enumerate all K,L, compare histogram with divisor/gcd formula, then compare the all-zero count and shared-bin second and third moment with products over prime powers. All 127 moduli agree. Selected rows q, zero-pair count, one/two/three shared-bin lock probabilities:
```
[[4,8,0.5,0.34375,0.2890625],[8,20,0.3125,0.1796875,0.1455078125],[16,48,0.1875,0.091796875,0.0728759765625],[42,195,0.11054421768707483,0.0408298239930893,0.029273103799342868],[84,520,0.07369614512471655,0.022456403196199116,0.015043122785773418]]
```
Do not interpret these uniform-residue null probabilities as empirical feature distributions of music; no such calibration sample was supplied.

Archive cross-links: [CRT tail coset saturation](https://github.com/eliottcassidy2000/math/blob/6a7261d6d5fc2798e5f72abf2bb1675a8cb8c038/01-canon/theorems/THM-2060-crt-tail-coset-saturation.md) keeps the binding residue; [antipodal CRT norm support budget](https://github.com/eliottcassidy2000/math/blob/6a7261d6d5fc2798e5f72abf2bb1675a8cb8c038/research/shannon-antipodal-crt-norm-support-budgets.md) distinguishes independent slots from common support; [Eisenstein clock joins](https://github.com/eliottcassidy2000/math/blob/6a7261d6d5fc2798e5f72abf2bb1675a8cb8c038/05-knowledge/results/overnight_research_20261029/EISENSTEIN_CLOCK_JOINS.md) distinguishes response-equivalence from information cost. The peer's [folded C₇+P₂ closure](https://github.com/eliottcassidy2000/each-problem/commit/20e8594be21bcf643462a2e10a3919177ebe6e92) explicitly retained shared named geometry before pricing; the present clock law shows how a shared coordinate changes seemingly independent probabilities. No unrestricted Erdős151 or other open-problem result follows.
