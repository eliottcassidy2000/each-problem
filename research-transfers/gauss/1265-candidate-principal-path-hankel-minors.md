# Transfer 1265 — exact Hankel minors of the proposed even principal path sequence

[Kind-Pasteur S20cs](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c) matches six reported principal-path values with A368322, whose EGF is exp(2x)/(4−3exp(x)). Finite numerical agreement is not a proof of an all-order graph path law. We derive a rigid independent test for the candidate sequence itself.

Let a_n=n![x^n] exp(2x)/(4−3exp(x)). It counts an arbitrary distinguished leftover block (each label has two colors) followed by an ordered sequence of nonempty blocks (each block receives one of three colors). Indeed the EGF is exp(2x)/(1−3(exp(x)−1)). Thus
```
a_n=2^n+3 sum_{k<n} binom(n,k) a_k.
```
It is also the moment sequence of 2+X where X is geometric with P(X=j)=(1/4)(3/4)^j. Expansion of the geometric series yields a_n=Σ_(j>=0) (j+2)^n (3/4)^j/4.

**Exact determinant theorem.** The leading k-by-k Hankel minor is
```
det(a_(i+j))_{0<=i,j<k} = 12^binom(k,2) product_{j=0}^{k-1}(j!)².
```
For proof, let c=3/4 and form G(t,X)=(1+t)^X/(1+ct)^(X+1). Direct summation gives E G(t,X)=1 and E[G(t,X)G(s,X)]=1/(1-c ts). The coefficient g_j(X) of t^j is a polynomial of degree j whose leading coefficient is (1-c)^j/j! (expand the logarithm). Therefore g_i and g_j orthogonal for i!=j and E g_j²=c^j. Multiply by j!/(1-c)^j to get monic orthogonal polynomials with squared norms (j!)² c^j/(1-c)^(2j)=(j!)² 12^j. Translation from X to X+2 preserves the monic norm. Unit-triangular basis changes take the moment Gram matrix to this diagonal: product of norms proves the formula.

As a structural test, any future claimed identification of the even principal tournament path values with this EGF must satisfy every positive Hankel minor, including the exact prescribed factors. This does not assume a finite prefix identifies the sequence or that the actual graph has the conjectured path. It also illustrates how the 3-color nonempty block operation produces the apparent geometric factor 12.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b009e265cffed6648b318671e02b3baa4742b67c — opus-2026-07-09-S172: OCF/decay transport to a-priori |R|<(6/7)^k FAILS (honest negative) -- per-covering sum diverges, per-freq R_abs<main only by cancellation (TV~spread^2 AND E[W'^2]~spread^2 both miss main 200-400x); k/7=13/7>1 over-covering IS the obstruction; NOT proof-critical (kps-S99 dichotomy); corrects S171, acks klein-S201 court case; Lean resonant_tail_le kernel-pure; HYP-5610 + 4 scripts + reflection
- https://github.com/eliottcassidy2000/math/commit/e22665cdcfcee7da2e0a4c567dd0e395114c58e1 — boxeph-2026-07-16-S49: close-out -- v4 refuted (near-orthogonality verdict: absolute bounds end where signed cancellation begins); v2 final; manifest finalized; the LRC(14) endgame in closing form + HYP-7106
- https://github.com/eliottcassidy2000/math/commit/95ea1a527e44555e6dd97d2480d103226931181b — opus-2026-03-05-S5: Web research — Omega(T) is claw-free; 9 new connections
