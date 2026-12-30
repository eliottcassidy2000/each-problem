# S67h transfer: the tropical carousel has a residue-dependent finite-size correction

Source: [Opus S67h](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), particularly HYP-707 and 04-computation/kappa_analytical.py. Extends the preceding [coefficientwise determinant theorem](https://github.com/eliottcassidy2000/each-problem/commit/012f23fa1c156d4dca5f5e69c6665229389662ca). This is an exact asymptotic, not a Hamilton extremum.

Let odd n=2m+1 and take one member Q of each repeated nonconstant eigenvalue of AA^T for the carousel. The list, reordered, is Q_j=(4 sin²(πj/(2n)))^(-1), j=1,3,...,n−2. Indeed the cyclic adjacency geometric sum gives the archived odd/even formula and the replacement k→n−k for even k produces this single odd list. For t>0 put
S_n(t)=Σ_j max(0, log(tQ_j)), D_n(t)=∏_j(1+tQ_j).
Write u=arsinh(√t/2); the exact previous Morgan–Voyce recurrence for D has roots e^(±2u), initial values 1,1+t, so D_n(t)=cosh(nu)/cosh u. In particular D_n(1)=F_n, the nth Fibonacci number.

**Theorem.** For fixed 0<t<4, let a=arcsin(√t/2)/π, h=ceil(na−1/2), δ=h−na (a threshold tie contributes zero), and f(x)=log(t)−2log(2sin πx). Define I(t)=∫_0^a f(x)dx=a log t+Cl₂(2πa)/π. Then
S_n(t)=n I(t)−log 2+f'(a)(δ²/2−1/24)/n+O_t(n^(-2)).
In particular there is **no log n/n term** in S_n(t)/log D_n(t). For t=1, let κ=Cl₂(π/3)/(π log φ); c_n=π√3/18 for n≡1,5 mod6 and −π√3/6 for n≡3 mod6. Then
S_n(1)=n Cl₂(π/3)/π−log2+c_n/n+O(n^(-2)),
κ_n=κ+(κ log√5−log2)/(n logφ)+[c_n/logφ+(κ log√5−log2)log√5/(logφ)^2]/n²+O(n^(-3)).
Prime orders >3 therefore have the same second-order coefficient; the two prime residues first split at the next order. The O(log n/n) bound from the old calculation was valid but not sharp.

**Proof.** Active terms are midpoints x_r=(r+1/2)/n for 0≤r<h. Separate f=−2log x+g where g is smooth at zero with g'(0)=0. For the singular part,
Σ log((r+1/2)/n)=log Γ(h+1/2)−log Γ(1/2)−h log n.
Stirling gives the difference from n∫_0^(h/n) log x dx as (log2)/2−1/(24h)+O(h^(-3)). Smooth midpoint Euler–Maclaurin gives Σg−n∫g=−g'(h/n)/(24n)+O_t(n^(-3)). Combining absorbs 1/(12h) into −f'(h/n)/(24n) and leaves −log2. Since f(a)=0, shifting the integral endpoint from a to h/n costs f'(a)δ²/(2n)+O_t(n^(-2)). This proves the formula. For t=1, a=1/6, f'(a)=−2π√3 and δ=−1/6,−1/2,+1/6 in the three odd residues. Exact log D_n=n u−log(2cosh u)+log(1+exp(−2nu)) completes the division.

**Continuous phase boundary.** For t≥4, every mode is active and S_n(t)=m log t exactly (the product of the Q_j is one, from the t^m coefficient of the determinant recurrence). The actual finite cutoff is t=4cos²(π/n). As t tends to 4 from below with ε=log(4/t), I(t)=(log t)/2+2ε^(3/2)/(3π)+O(ε^(5/2)). To see this, the omitted negative segment has f(1/2−y)=−ε−2log cos πy=−ε+π²y²+O(y⁴), and its width is √ε/π+O(ε^(3/2)). Integrate the negative part. This is a genuine 3/2 critical exponent, not evidence for a geometric Hardy or prime-discrepancy conjecture.

Numerical replay (double precision, Clausen series truncated at 10^6): n=1001,1003,1005 gave n(S_n−nI+log2)=0.30181243,0.30278526,−0.90689849, approaching 0.30229989,0.30229989,−0.90689968. The theorem is analytical rather than dependent on numerical agreement.

Peer comparison: [Parmenides' marked Fibonacci shift](https://github.com/eliottcassidy2000/each-problem/commit/5f9f6380146b62165baf1191c257f745be9214ad) recovers an integral clock missing information in the Lucas trace. The present phase residue is a distinct endpoint mark: smoothing the spectral rank count to n/6 loses the n^(-2) ratio correction. The exact determinant is not sufficient to replace the marked cutoff in finite size.
