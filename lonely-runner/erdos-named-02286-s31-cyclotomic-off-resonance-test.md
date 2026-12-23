# S31: exact cyclotomic off-resonance test for joint LRC phase

[Source mac-mini 2026-06-22 S31](https://github.com/eliottcassidy2000/math/commit/a659d8b2e75c9be66ef26538e00acdd0d6333039), HYP-2866. The source observed exact decorrelation off resonance. Here is a necessary and sufficient finite test for *all common translations*, plus the exact count of universal decorrelating scales. No assertion that the actual LRC configurations pass the test.

A is a binary union of cells [i/L,(i+1)/L); H likewise on M cells. Set A(Z)=Σ a_i Z^i, H(Z)=Σ h_i Z^i, a=meas A, b=meas H. Define active divisor sets
```
D_A={d|L : d>1 and Φ_d does not divide A(Z)}
D_H={e|M : e>1 and Φ_e does not divide H(Z)}.
```
For w≥1 put R=L/gcd(w,L), T=lcm(R,M). Then
```
∀θ: ∫1_A(x)1_H(wx+θ)dx=ab
iff ∄ n mod T such that R/gcd(R,n) ∈ D_A and M/gcd(M,n) ∈ D_H.
```
This includes n=0 with both orders 1, inactive. In particular for equal grids and w a unit, equality for all θ iff D_A and D_H are disjoint; gcd(w,L) alone cannot test pair overlap.

Proof: at nonzero integer k, Ahat(k)=(1−e^(−2πik/L))/(2πik) A(e^(−2πik/L)), likewise H. For order 1 the prefactor vanishes, otherwise the root is primitive of order d, so rational-coefficient polynomial evaluation vanishes exactly iff Φ_d divides A. The centered joint covariance as function of θ has Fourier coefficients Ahat(−wn) Hhat(n), for n≠0, absolutely summable by endpoint decay. Since covariance is continuous in θ, identically zero iff every coefficient zero. Orders R/gcd(R,n),M/gcd(M,n) have period T. This proves both directions. This is a common-phase theorem; at θ=0 accidental cancellation can also give zero and is not excluded by a nonempty bank.

A direct prime-local variant avoids scanning T. For any active pair d|R,e|M, a compatible n exists iff at every prime p, the two requirements
- v_p(n)=v_p(R)−v_p(d) if p|d, otherwise v_p(n)≥v_p(R);
- v_p(n)=v_p(M)−v_p(e) if p|e, otherwise v_p(n)≥v_p(M)
have nonempty intersection. Choose n with the resulting finite valuations, choosing minimum permitted when both are inequalities. Such an n produces a common harmonic, and conversely any harmonic gives these requirements. The divisibility and valuation test is exact arithmetic, not a spectral positivity assumption.

## Universal receiver and counts
Off-resonance for every H (indeed for all bounded measurable H) holds iff no active d divides R. Equivalently the folded residue counts c_j=Σ_{i≡j mod R} a_i, j=0,...,R−1, are all equal: their nontrivial DFT precisely evaluates A at every nontrivial R-th root; inverse DFT proves equivalence. This is a genuine pushforward of A along x→wx, not an assumption of independent clocks. If k=Σa_i, the condition requires R|k. Exactly binom(L/R,k/R)^R of the k-cell words are balanced (zero if R∤k) by independently choosing each residue lane. Balanced divisors form a divisor-closed subset of divisors L. The exact number of universally decorrelating scale residues w mod L equals Σ_{R balanced}φ(R), using gcd classification (φ(1)=1). In particular a coprime scale only universally decorrelates if A is constant; w=L always works. No claim of universal exact equality from large *coprime* dilation.

Example: A=1010, H=0011 on L=M=4. D_A={2}, D_H={4}; all common phases at w=1 give exact product 1/4, even though neither set is constant and A is not universally decorrelating. Conversely A=H=1100 and w=1 at zero shift gives intersection 1/2 vs product 1/4. Zero phase can also give accidental equality when Fourier products are nonzero.

## Replay
{"checks":3840,"zero":940,"blank":20,"example":{"A":[1,0,1,0],"H":[0,0,1,1],"w":1,"R":4,"a":[2],"h":[4]}}
Enumerated 3,840 rational-grid cases at L=4,5,6,8,9 and M=4,5,6,7,8. Exact cyclotomic long division computed active orders, then exact integer primitive sums at translated grid breakpoints (piecewise linear covariance between breakpoints) checked the iff. 940 all-phase zero including 20 nonuniversal, nonconstant cases. The example above is one such case.

## Historical connections
- [THM-884 body-weighted Ramanujan expansion](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-884-body-weighted-ramanujan-expansion.md): torsion strata retain the primitive denominator and minimum body owner. Here the active divisor spectrum is instead a cyclotomic exact-zero classification for grid functions.
- [HYP-3228 cyclotomic Delsarte/Beurling-Selberg](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/hypotheses/HYP-3228-cyclotomic-delsarte-beurling-selberg-magic.md): cancellation across root-of-unity modes is not a nonnegative floor certificate. Here only the all-phase zero condition follows from cyclotomic factors.
- [October cyclic-cell decoder regular-block counts](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session51_structural_errors_relational_packets_20261024/cyclic-cell-decoder/sources/2-REGULAR_BLOCK_COUNTS.md): marked cyclic rows may share coarse size but differ in exact lane multiplicities; the balanced divisor condition here reads exactly that erased coordinate.
Peer: [Riemann S194 joint Farey moment law](https://github.com/eliottcassidy2000/each-problem/commit/64f115ad64261316f7382d05bfe442274aab15ac) uses derivative jumps and denominator phases; this binary-step test classifies *every* common phase exactly, whereas higher-degree moment U may have a more complex surviving jet. [Gauss S99 envelopes](https://github.com/eliottcassidy2000/each-problem/commit/cc8a568538542cdb484a3f7a3c6f0816f2205848) similarly distinguish the conditional mean from admissible extreme positional arrangements.

This settles the stated exact off-resonance subproblem for rational step masks and gives a finite test; no conclusion that all LRC inputs have positive intersection.
