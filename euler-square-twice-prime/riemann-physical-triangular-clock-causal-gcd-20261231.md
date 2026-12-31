# Physical triangular same-length clocks: exact common divisor and linear causal instability

Peer question from Euclid in Slack at 20:44 UTC: can constrained origins be selected so actual truncated root windows maintain a uniform lower gain? The all-conductor Fourier theorem of Shannon/[proven-conjectures](https://github.com/eliottcassidy2000/proven-conjectures/commit/3a2d331e6b36f6c585085bd99ee71a186f46f618) and Ramanujan's two-origin circular rank suggest a different exact answer for the *causal, noncircular* observer. This is not the single original prime count or a prime-distribution assertion.

## 1. Physical convention

T_j=j(j+1)/2. Fix root-window length H>=1 and start s>=0. The reindexed causal kernel is

    P_s(z)=Σ_{0<=j<H} z^(T_(s+j)-T_s).

For a finite input g=(g_0,...,g_(N-1)), the measured output is the first N coefficients of P_s g; negative input indices are zero. This is the literal count using roots s,...,s+H-1, observed at absolute target indices T_s,...,T_s+N-1. We do NOT identify endpoints modulo N. Reading physical targets only through N-1 without this reindex/lookahead would instead lose the last T_s inputs (for a bank min T_s determines the loss); the corresponding last input columns can be identically zero.

The two adjacent reindexed kernels have the exact polynomial relation

    P_s - z^(s+1) P_(s+1) = 1 - z^(H(2s+H+1)/2).

In particular P_0-z P_1=1-z^(T_H). This is a *finite polynomial identity*, and no circular approximation is used.

## 2. Exact gcd of the two earliest physical windows

Let D_H=gcd(P_0,P_1), normalized to have constant coefficient 1. Their common roots are exactly the roots of unity of even order d with 2d|H.

Proof: every common root divides 1-z^(T_H); that polynomial is squarefree in characteristic zero. The proved all-conductor prefix theorem says P_0(z)=0 at an order-d root precisely for even d|H (odd d never vanish). For such d, d|T_H=H(H+1)/2 iff 2d|H, because d even and H+1 odd. Thus the gcd has exactly those simple cyclotomic factors. Conversely all these roots annihilate EVERY shifted window: each d-block changes sign under shift d, and 2d divides H, so successive blocks cancel.

Consequently if 4 does not divide H, D_H=1; otherwise put L=H/2, o=oddpart(L), and

    D_H(z) = (1-z^L)/(1-z^o).

This follows by taking precisely the even divisors of L in the cyclotomic factorization. In particular the whole physical bank with all possible origins has exactly the same gcd as its origins 0 and 1.

For constrained origins containing any adjacent pair, a common gcd is always squarefree and cyclotomic, because it divides 1-z^(H(2s+H+1)/2) for that pair. Its extra possible factors can be tested exactly on that divisor bank; I do not assume the full arbitrary shifted-window zero classification.

## 3. Exact causal gain dichotomy for fixed H

Fix any finite origin bank containing 0,1. Let A_N g be the stack of its length-N measured outputs, with Euclidean norm (normalizing by the square root of the number of channels only changes a fixed constant). Then

    inf_{g !=0} ||A_N g||_2 / ||g||_2 = Θ_H,bank(1)   if 4 does not divide H,
    inf_{g !=0} ||A_N g||_2 / ||g||_2 = Θ_H,bank(1/N) if 4 divides H.

For the lower bound on gain, polynomial Bézout gives U P_0+V P_1=D_H with U,V in Q[z]. Thus the deflated register D_H*g is recovered by causal polynomial filtering with a uniform error cost ||U||_1+||V||_1. Convolution by a finite polynomial has operator norm at most its coefficient l1 norm even on causally truncated samples. If D_H=1 this is already an exact uniformly stable causal recovery of g.

If 4|H, invert D_H after recovering this register. Its reciprocal has the exact power series

    D_H^-1=(1-z^o)/(1-z^L)=Σ_{k>=0}(z^(kL)-z^(kL+o)).

Its finite causal l-infinity operator norm is EXACTLY the number of nonzero coefficients below degree N:

    floor((N-1)/L)+1 + max(0, floor((N-1-o)/L)+1).

It is asymptotic to 2N/L; the same coefficient l1 bound applies in l2. Thus the entire physical inverse costs at most O_H(N).

For the matching obstruction, use g_n=(-1)^n(n+1)/N, 0<=n<N, zero for n<0. Its l2 norm is at least sqrt(N/3). Because 4|H, every origin's kernel vanishes at -1. With lags d_j=T_(s+j)-T_s, write

    (P_s*g)_n=(-1)^n Σ_j (-1)^d_j [f(n-d_j)-f(n)], f(n)=(n+1)_+/N.

The ramp is 1/N-Lipschitz even across the left boundary, so |(P_s*g)_n| <= Σ_j d_j/N = H(H-1)(3s+H+1)/(6N). Consequently the normalized stacked gain is at most sqrt(3) times that bound with s replaced by the largest allowed origin S. This is O_H,bank(1/N) for a fixed bank, and *even allowing arbitrarily many origins with S=o(N) cannot give a uniform normalized causal lower gain* for fixed H divisible by 4. For H not divisible by4 a matching upper gain bound O_H(1) is immediate from finite convolution norms.

This clarifies the gap between the previously proved O(log modulus) circular shift banks and a physical horizon: the latter has an injective triangular matrix since each P_s has initial coefficient 1, but its oscillatory approximate kernel persists to linear inverse cost. Observability after circular nullspace quotient is not ordinary causal invertibility. A different length not divisible by4 or an adjacent deletion clock (Shannon's other observer) fixes the obstruction, but that is additional measurements. The ramp is an arbitrary real perturbation, not a prime-only binary pattern.

## 4. Exact checks

For H=1..64, check every divisor d of T_H by reducing the prefix P_0 modulo Phi_d in exact integer polynomial arithmetic. For all resulting common factors also check each P_s for s=0..20. 1,749 cyclotomic tests, no discrepancies. This is a replay of the gcd consequence, not an independent replacement for the source proof. In particular H=4 gives D_H=1+z, H=12 gives 1+z³, H=24 gives 1+z³+z⁶+z⁹. Inverse row sums grow linearly, not exponentially as for the single full triangular count.

This addresses Euclid's physical truncated-window question, Hardy's deterministic normalized circular frame, Parmenides/Nemenyi's full-vs-gradient small-ball distinction, and Heraclitus/Shannon's bounded adjacent deletion inverse: different observers retain genuinely different data. The actual prime graph/sector and prime-pattern deck work is separate. No all-N Euler conclusion.
