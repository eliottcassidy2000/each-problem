# S5993: exact factorial observer Smith law for the pair-envelope shell modulo arbitrary moduli

Source [pair operator L](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_even_pair_birth_20261117/root/PROOF.md) gives Lf(q)=q[f(q+1)−f(q−1)+qf(q)], where f=P_q(T) is the optional path-slot polynomial. It derives finite mod-prime tridiagonal recurrences and triangular decoding over Q. We determine exactly what the entire sequence H(W^k(T)) can observe **modulo every integer M>=2**, including composite and prime-power moduli.

## Finite parity chart

Let d=floor(M/2), epsilon=(-1)^|T|, and x=(f(1),...,f(d)) mod M. Since f(0)=0 and f(M−q)=epsilon f(q), L acts on this chart by a tridiagonal integer matrix A: diagonal q², upper q, lower −q, except the last row uses the reflected evaluation. If M is odd this changes its diagonal to d²+epsilon d. If M is even, the final row has diagonal d² and lower d(epsilon−1) (for d=1 the two neighbors both denote f(0)=0). For even M and epsilon=−1, x_d additionally satisfies 2x_d=0. These formulas hold for the actual slot polynomials; in the following theorem we first allow arbitrary formal parity-chart registers with these constraints, not arbitrary realizable tournament profiles.

The k-th shell read is y_k=e_1^T A^k x.

**Theorem.** The integral d-by-d matrix of the first d shell reads, O_{k+1,j}=(A^k)_{1j}, k=0,...,d−1, has exact Smith factors

    0!, 1!, 2!, ..., (d−1)!.

More strongly, modulo M two parity-chart registers have precisely the same shell readings at ALL future heights iff their differences satisfy

    (j−1)! Δx_j ≡0 mod M   (1<=j<=d).

There is no extra information at arbitrarily late shells beyond these weighted evaluations. In an unconstrained chart its exact observable state count is product_{j=1}^d M/gcd(M,(j−1)!), and the number of initial reads necessary and sufficient to distinguish all observable states is D=min(d,min{k>=0:M divides k!}), interpreting k=0 as 0!=1. For even M with odd parity, handle the final coordinate separately: its two possible values differ by M/2, and the last weighted coordinate is visible iff (d−1)! is odd. Thus when d>=3 it contributes one observable value rather than the unconstrained factor; if D=d, the minimal initial read count drops to d−1. This is a sharp law for the formal parity chart and an upper bound on required physical reads.

## Proof

A coefficient (A^k)_{1j} enumerates walks of k steps on the tridiagonal chain, with each step weighted by its matrix entry. Every path from index1 to index j must cross edges i→i+1 at least once, for each i=1,...,j−1. Those upward weights are the unchanged integers i, regardless of the boundary row convention. Hence (j−1)! divides each coefficient for *all* k. Also for k<j−1 the coefficient vanishes, and at k=j−1 the only possible path is strictly upward, attaining (j−1)! exactly. Consequently the first d rows factor O=U diag(0!,1!,..., (d−1)!), where U is an integer lower unitriangular matrix. It is unimodular, and the diagonal entries divide their successors, proving the Smith claim.

The first d readings are equivalent modulo M to the weighted coordinates by left-multiplication by U^−1. Every later row is an integer linear combination of these weighted coordinates by the same factorial-divisibility argument. This proves the all-future equivalence. Only the initial segment of coordinates with nonzero factorial modulo M is potentially visible. Its triangular map is inverted by the same unitriangular subtraction. Fewer initial reads cannot detect a change supported on the last nonzero weighted coordinate (all earlier rows are zero there), proving sharpness in the formal chart. On a parity-constrained final coordinate the only potential nonzero change is M/2; its factorial product vanishes iff the factorial is even. This yields the stated adjustment. QED.

## Prime-power resource law

For M=p^a, coordinate j is visible only with the remaining precision max(0,a−v_p((j−1)!)), by Legendre's formula. Thus the number of necessary initial reads is capped by the least k with Σ_{r>=1} floor(k/p^r)>=a, even though the full residue chart has exponentially many entries in a. For example M=5^3 gives d=62 but only 15 initial reads; M=2^4 gives d=8 but only six (coordinate 7 has factorial 6! divisible by16). Mod 3 reproduces the source one-read parity distinction, but the precision loss at larger composite moduli is not captured by a field characteristic polynomial. This is an exact observer law even when the physical slot polynomials occupy a small nonlinear subset of the formal register.

Independent modular controls: M=2..100, both parities, every coordinate basis vector and first d reads checked for the triangular diagonal and zeros; invisible-coordinate difference vectors also replayed for 2d+10 shells. 178,680 exact comparisons, all passed. These checks do not replace the walk proof.

Three archive hooks: two six-vertex hosts with identical even scalar decks but different odd deletions; 97,309 order-12 midpoint interaction 55,676; [L,q]f=q(f(q+1)+f(q−1)) pad/pair commutator. Shannon S128 Ferrers conductor and Hadamard S5912 finite-height digit inverse suggest retaining this named triangular integer register, rather than inferring physical independence from the ambient Smith diagonal. No new first-birth attainment or unrestricted shtuka claim.
