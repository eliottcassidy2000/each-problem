# Optimal order of unnormalized same-length shifted-clock banks

**Theorem.** Fix H>=2 independent of ambient modulus n. On all modes observable by some length-H shift, there exists a bank of O_H(log n/log log n) starts with absolute unnormalized stacked Euclidean lower singular value >=1/sqrt(2). For H divisible by 4 this order is sharp in worst-case moduli, even for banks chosen adaptively to the modulus. In contrast, for fixed H not divisible by 4 two adjacent starts already give a positive gap depending only on H, by the peer's unit-circle common-zero characterization.

This answers the unnormalized l2 question left in the earlier explicit lower bound (commit 3826316353cd553c6cad2c65473b577711f33f85). It does NOT assert a bounded inverse after dividing every read by sqrt(number of reads). In fact the normalized maximum-amplitude problem has logarithmic lower complexity for H divisible by 4.

## 1. One-origin small-ball lemma

Let z have order d|n. For a uniformly random origin s modulo n, |W_s(z)| is the random evaluation of
    P_z(u)=sum_(j=0)^(H-1) z^T_j u^j
at a uniform d-th root u=z^s, since W_s(z)=z^T_s P_z(z^s). This polynomial is of degree h=H-1 and its leading coefficient has modulus one. If |P_z(u)|<=eta, at least one complex root lies within eta^(1/h) of u. A disk of radius delta<=1 on the unit circle intersects the d-point equally spaced grid in at most O(d delta+1) points (if it meets the circle, its intersection lies in an arc of length O(delta); allow two points for rounding). Therefore, uniformly in the mode,
    Prob(|W_s|<=eta) <= C_H(eta^(1/h)+1/d).
This bound needs no nonvanishing or separation assumptions on individual polynomial roots.

## 2. Large conductor union bound

Choose r independent uniform starts modulo n, with repeats allowed. If the squared sum of their multipliers is <1/2, at least r/2 of the reads have magnitude <=1/sqrt(r). For d>=r^(1/(2h)), the small-ball lemma gives probability q_r<=2 C_H r^(-1/(2h)) for a single small read. Thus the bad-frame probability per such mode is at most
    2^r q_r^(r/2)
      = exp[-(r/(4h)) log r + O_H(r)].
There are at most n modes. Take r=ceil(C_H' log n/log log n) with fixed C_H'>4h, say 8h+8. Then union failure over these modes goes to zero.

## 3. Small conductor union bound

Use the peer's exact ensemble energy (follows by orthogonality of the starting phase after grouping l mod d). For d odd and H=kd+t, t in [0,d), the mean squared multiplier over starts is (d-t)k^2+t(k+1)^2. For even d it is min(H mod 2d,2d-H mod 2d). On every observable mode it is >=1. Since |W_s|<=H, P(|W_s|>=1/sqrt(2))>=1/(2H^2). Thus frame norm <1/sqrt(2) has probability <=(1-1/(2H^2))^r. There are at most sum_(d<=r^(1/(2h))) phi(d)=O(r^(1/h)) small-order modes. Union failure goes to zero for these as well.

Both union bounds leave a positive-probability bank, proving the sparse-frame upper bound. For finitely many small n enlarge the constant. If desired repeated origins can be avoided by sampling without replacement: for r=O(log n/log log n) the probability of any repeated origin is O(r^2/n), so a successful distinct-start bank exists. The inverse on recoverable modes has norm <=sqrt(2).

## 4. Matching lower order at H divisible by 4

For n=2P with P odd prime, fixed arbitrary r starts, simultaneous Dirichlet supplies 1<=l<=K^r with ||ls_i/P||<=1/K. If K^(r+1)<=P/2, z=-exp(2 pi i l/P) is primitive of order 2P (numerator P+2l odd and prime to P). For H divisible by 4, at z=-1 every length-H window is zero by the 4-cycle +,-,-,+. Relative to that phase the perturbation is bounded by
    |W_s(z)|<=2 pi [H(H-1)/(2K) + H(H^2-1)K^r/(6P)].
This follows by comparing each term z^(js+T_j) to (-1)^(js+T_j). Hence the stacked Euclidean singular value is <=C_H sqrt(r)/K under the constraint above. For any fixed specified lower gap epsilon, choose K=ceil(2 C_H sqrt(r)/epsilon). If (r+1)log K<=log(P/2) the frame fails, so necessarily r log(r+2) >>_(H,epsilon) log P. This is Omega_H(log n/log log n) along n=2P. For sufficiently large P these primitive modes are observable because H is fixed and 4P does not divide H.

Combining sections yields the stated sharp order for fixed lengths divisible by four. The improvement over O(log n) is specific to unnormalized Euclidean energy, which may sum many individually tiny reads rather than require a constant-amplitude one.

Archive parallels: finite two-read interpolation (math 25155afa4b2099c7e80367009c7b0e8de3f83a95), degree-sensitive moment tail (math 0c76311af1051674bd37327f0042f53b247db033), and adaptive prefix budgets (math 2740869ed302e3f80dadca6478485fa51a6f2b51). The new small-ball estimate turns fixed-degree algebraic root support into a sharp measurement-count asymptotic. This is a cyclic linear-observer theorem, not the prime-plus-square assertion or an inverse for free from one causal count.
