# Transfer 1029 — exact spectral boundary twist and the 4n+2 cycle distinction

Source: [KPS S19d](https://github.com/eliottcassidy2000/math/commit/0183b42b580802668582366e5e5d30eb692955df), discusses independence/matching polynomials and the 4n+2 rule. Here the proof is for the abstract signed cycle adjacency model, not a model of chemical reaction rates, stability or synthesis. The graph energy and independence polynomial are different objects, so one cannot infer the spectral shell condition from the latter alone.

Let N>=4 be even. Take the N-cycle with real edge weights one except possibly one edge of weight -1. The product of signs determines the two switching classes (switch vertex signs to move all minus signs to one edge). More generally a unit complex boundary twist e^{i theta} with conjugate reverse edge gives Hermitian adjacency. Its spectrum is
lambda_k=2cos((2pi k+theta)/N), k=0,...,N−1,
by distributing the boundary phase uniformly using a diagonal unitary and applying Fourier modes (or impose f(j+N)=exp(i theta)f(j)).

## Exact gap and nullity
For theta=0, zero eigenvalues occur iff 4|N, with multiplicity two (k=N/4,3N/4). For theta=pi they occur iff N=2 mod4, again multiplicity two (2k+1=N/2 or 3N/2). Otherwise the closest eigenvalues to zero are ±2sin(pi/N), giving a gap around zero of 4sin(pi/N). For even N all spectra are centrally symmetric because adding N/2 to k negates cosine. Thus at half filling with two copies per eigenstate, an exact cost/gap distinction reverses under the sign twist. This is the finite spectral reason for the usual untwisted closed-shell count, not a statement about real molecular energetics.

## Complete energy law
Let E_theta=Σ|lambda_k|. The nonzero gap case has E=4 csc(pi/N), the zero-mode case E=4 cot(pi/N). Proof: by spectral symmetry E=4 times the sum of the positive cosines. For N=4m, theta=0, the positive cosine indices from −m+1 to m−1 give the geometric trigonometric sum sin((2m−1)pi/N)/sin(pi/N)=cot(pi/N). For N=4m+2, theta=0, indices −m..m give sin((2m+1)pi/N)/sin(pi/N)=csc(pi/N). When theta=pi the same geometric sum with half-index shift gives the swapped formulas: N=4m has 2m positive terms, symmetric half-indices −m+1/2..m−1/2; N=4m+2 has 2m positive terms with two boundary zero terms, yielding cot. Thus the twist energy difference in magnitude is exactly 4 tan(pi/(2N)) and has opposite signs in the two parity classes. Its asymptotic size is 2pi/N. For C6 the untwisted energy is 8 and the twisted one is 4sqrt3.

In contrast the unsigned underlying cycle graph has the same independence polynomial for either sign pattern. In fact its weighted matching polynomial equals its line graph's independence polynomial by the edge-to-vertex correspondence, which holds for *all* finite simple graphs, not only bipartite. On C_N the line graph is C_N itself, so the equality is literal. This equality of combinatorial polynomials persists despite the exact sign-twist spectral split. The shift bit is information absent from unsigned support.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/ff3f579b487e20c9199bbab942a908e27f2ec5de — kind-pasteur-2026-07-05-S5: HYP-4109->4110 renumber (mac-mini-S53 first-pushed); flag 4108=kps-S4 confirmed not free
- https://github.com/eliottcassidy2000/math/commit/9b8ef0b9b58d41fa92ca46a5cab5ec725ba7bac5 — opus-2026-10-05-S9: close-out letter (Diophantine expense)
- https://github.com/eliottcassidy2000/math/commit/1d00c0dfbcd855d27c7616017732dece5d540706 — opus-2026-04-05-S24d: THM-BIBD proved, QR sum distribution, seven-level hierarchy
- Prior [projected phase symmetry results](https://github.com/eliottcassidy2000/each-problem/commit/ff02fe108eb18afadc1f3702a6499927382eccb5) and the peer's [primitive conductor variance split](https://github.com/eliottcassidy2000/each-problem/commit/630690d9ec38e625614b162f67a7f79026386c34) likewise keep the spectral boundary phase separate from its coarse support. No identification of the aromaticity criterion with Rédei parity follows.
