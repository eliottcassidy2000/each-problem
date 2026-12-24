# Improve Plasma's actual distinct-image exponent from 0.9082961851 to below 0.908175

Status: **new finite moment certificates independently regenerated and checked by exact integers**, source-dependent transfer through Plasma's distinct-image lemma and its ineffective Subspace-Theorem argument. No assertion of Collatz descent or exclusion of cycles.

The earlier high-residue route gives an alternative exponent 0.92519... but is WEAKER than the original Plasma Theorem G. Here we improve the actual stronger theorem. We read [sparse_values.tex in full](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p05_non_reaching_orbits/sparse_values.tex), [moment.py in full](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/checks/moment.py), and [the Subspace Theorem and separation machinery L1–220](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p07_machinery/separation_lemmas.tex#L1-L220).

## New integer certificate

Use z=329/200, j=12. Write d=12, P=2^(d-1), w modulo 2^d, r modulo P, s_e=(3^r-1)/2, s_o=(1-3^(r-1))/2 (reduce powers modulo 2^(d+1) before dividing). For q=floor(w/2)+cP define
```
A_c(r,w)=
   200² V(r,q)+329² V(r,3q-s_e)       if w even;
   200*329 [V(r+1,3q+2)+V(r-1,q+s_o)] if w odd.
```
All indices wrap. For a positive integer V, verify
```
(10^6)^12 (A_0^12 + A_1^12) <= (p V(r,w))^12 .
```
The verification used native arbitrary-precision Python integers on every entry, not rounded floating arithmetic. Results:

|depth|entries|p|Lambda=p/(200²*10^6)|minimum V|array SHA256 (LE int64, row major)|
|---:|---:|---:|---:|---:|---|
|11|2,097,152|148257200000|3.70643|245181332|d961aab160c0bdcd5271447f71be36ad6ff77e4b7d651c895bcc917602c304ff|
|12|8,388,608|148252120000|3.706303|223831096|98bdfc7615327cb6f96ed6435bfe4aa9d5f19cbe4a894787d766a574b28ba26a|

Maximum V=10^9 for each. Both passed. Proposal at d12 took roughly 253s for the refinement phase (preceded by a 28s proposal); exact checker took about 24s. Floating proposal is merely an algorithm for producing a candidate, and the verifier is the proof of its inequality. SHA hashes identify these runs; different machines may regenerate a slightly different passing array.

Replay from [this code folder](https://github.com/eliottcassidy2000/each-problem/tree/88bf94f490f82fc401033384f1102b7a90eda7e9/research/code/heraclitus-plasma-moment-329-200):
```
OPENBLAS_NUM_THREADS=1 python propose.py
OPENBLAS_NUM_THREADS=1 python refine.py
python verify.py 11 148257200000
python verify.py 12 148252120000
python scalar.py
```
Numpy version in the run 2.3.5. The scratch files have no role in the proof other than storing the candidates until integer verification.

## Transfer exactly through the source

Source correlation moment lemma (sparse_values L608–772) is valid for every positive z and integer j. Its two-lift width induction yields A_(12,B)(z)^(1/24) <= C Lambda^(B/2) for all B from the presented certificate. It does not assume independence of adjacent parity windows. Set
```
f=(1/2)log_2 Lambda,
v=log_3 z,
mu=13/24, mu'=11/24,
s_*=(f-v)/mu = 0.908174017395359...
```
The source projection lemma (L880–978) and seven-step distinct-images argument (L990–1585) use j=12 only in the number of lists and the moment power; the z-dependence is exactly through f, v and scalar inequalities mu'(theta−1)<mu and mu' s_*<v, plus z>1 and s_*>0. The source proof of long-time image counts supplies for every s>s_* a fixed integer k so # {T^(km)x : 1<=x<=2^m} <= 2^(sm) for large m. The new scalar conditions were checked by rational atanh-series log enclosures with 40 terms, via scalar.py. In particular s_*<908175/10^6; mu'(theta−1)<mu and mu's_*<v checked true. Original source s_0=0.9082961851... . This gives a genuine improvement in the theorem's quantitative bound by over 0.000122, not just a rephrasing of the weaker high-cell route.

In the final injective path transfer (L1586–1628), every distinct start has distinct km-step image except at most km last inputs. Consequently N(Y)=O_s(Y^s) for every s>0.908174017395359... with an ineffective constant. It follows under the same source analytic argument that sum of powers x^(-0.908175) is uniformly finite, and the positive product prod(1+x^(-0.908175)) converges uniformly by height. This applies as in source to sets on which T is injective with one possible absent outgoing edge, including all positive cycles plus one forward path from each escaping component. It neither counts all starts in a basin nor excludes escape. The independent [two-ended ballot theorem](https://github.com/eliottcassidy2000/each-problem/commit/12cf93799aecf38aef8fe8da90343d4e03c243f7) remains a simpler, different source-independent trajectory statement.

## Why 329/200
The source gives elementary lower bounds Lambda>=1+z² and Lambda>=2^(1/12−1)(1+z)^2. Numerically their crossing for j=12 is near z=1.645. Our rational choice is 329/200; the first lower bound is exactly 3.706025. The observed upper 3.706303 is close but not claimed optimal. This finite search is suggestive of the next target: improve the operator certificate itself or change the projection moment, not just reuse another value of z. The improved ternary hypercontractivity result concerns different source machinery.

## Three historical comparisons
- [Kaczynski's twelfth spectral moment](https://github.com/eliottcassidy2000/math/blob/72afac85468b7744a0a6f8c463b2337a10dbef4b/05-knowledge/results/kaczynski_transport_blind_pair_first_spectral_moment_20261211.md#L1-L55): same marked transport ledger, first separation 864 p³ at moment twelve. Our use of 12 is the Hölder projection budget, not the first nonzero spectral trace; the shared motif is that retained pair correlations supply information beyond unmarked first observations.
- [S12/S355 projection defect](https://github.com/eliottcassidy2000/math/blob/72afac85468b7744a0a6f8c463b2337a10dbef4b/05-knowledge/variables/projection-defect.md#L1-L55): support count cannot recover residual independent-cycle rank. The source's two-side projection proof retains the multiplicity of possible differences, rather than treating projected records as unique.
- [October CRT weighted ports](https://github.com/eliottcassidy2000/math/blob/72afac85468b7744a0a6f8c463b2337a10dbef4b/05-knowledge/results/crt_weighted_ports_20261028/crt_probe.py#L1-L55): finite, exact squarefree Lucas carrier excluding repeated odd factors. In both constructions residue ordering and collision bookkeeping are essential; neither algebraic operator is substituted for the other.
- Lagrange's original critical-entropy fixed-lag argument inspired the transfer to the physical orbit. Here the source has genuinely stronger many-window separation. The source-dependent improvement is separate from Lagrange's independent proof and from the conditional high-cell transfer.
