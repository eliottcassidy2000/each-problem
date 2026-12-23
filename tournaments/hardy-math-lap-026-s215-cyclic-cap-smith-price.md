# S215: exact integral price of the cyclic-cap observer

[Archived S215 fixed-cap compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session215_exotic_composition_20261107/fixed-caps/PROOF.md) recovers a tournament's path-cover polynomial over Q by actual symmetric cyclic caps. Compare our [S210 nested gate receiver](https://github.com/eliottcassidy2000/each-problem/commit/a679d5accb7b149a02b825040c97db20a588aa7f). This pass determines the exact integral loss of the alternative physical observer, including all asymmetric caps of arbitrary sizes.

## Theorem

Fix core order n, e=1 if n odd and e=2 if n even, d=floor((n-1)/2). Subtract the known monic leading term of Q_T(q). The lattice of lower parity polynomials q^e Z[q²] of degree <=n-2 has d coordinates. Consider the observation bank of H(T)=Q_T(1) together with **all single** cyclic substitutions C3[A,T,C] for arbitrary nonempty tournament caps A,C. The Smith factors for this entire bank are

    cap_j = (j!)² (j+1)^(e-1) (2j+1)!,   j=0,...,d-1.

The first d reads, namely H and symmetric transitive caps of orders 1..d-1, achieve this full integral row lattice. No additional read by larger or asymmetric single caps can improve recovery over any modulus M. The image size of the full bank modulo M is exactly product_j M/gcd(M,cap_j) in the abstract lower-polynomial lattice.

The analogous nested two-vertex gate factors from S210 are gate_j=j! (j+1)^(e-1)(2j+1)!. Hence the cap row lattice is strictly contained in the gate row lattice from j>=2, with relative index product_(j<d) j! and quotient direct sum of Z/j!. Every single cap read is an integer linear combination of the first d nested gate reads (after the known leading term is removed). The reverse generally fails. This concerns two specific physical observer banks, not a claim about arbitrary substitutions, repeated capped contexts, or realized tournament-polynomial collisions.

## Proof

Use the integral unitriangular Newton basis

    b_j(q)=q^e product_(i=1)^j(q²-i²).

As in S210, for every integer z>=0 its value is divisible by A_j=(j+1)^(e-1)(2j+1)!, vanishes at z<=j, and equals A_j at z=j+1. For positive z the formula is

    b_j(z)=z^(e-1)(2j+1)! binom(z+j,2j+1).

When e=2, z binom(z+j,2j+1)/(j+1) is the sum of binom(z+j+1,2j+2) and binom(z+j,2j+2), an integer. Let F_b(k)=Delta^k b(0), i.e. the integer Newton difference representing the ordered cover coefficient functional. Every F_bj(k) is a multiple of A_j; it vanishes for k<=j and F_bj(j+1)=A_j.

The archived cyclic kernel for a core polynomial Q is the linear functional

    H(C3[A,T,C]) = sum_k c_k(A,C) F_T(k),
    c_k(A,C) = sum_(x,z) w(x,k,z) F_A(x) F_C(z),

where w=3 if all indices equal, w=1 if max-min=1, otherwise zero. For actual caps, F_A(x) is divisible by x!, F_C(z) by z!, since these count ordered nonempty covers. A nonzero kernel cell at core index k has x,z>=k-1. Thus c_k is divisible by ((k-1)!)² for every pair of caps, irrespective of their orders. Every nonzero contribution to the b_j column has k>=j+1, so every cap read has column content divisible by (j!)² A_j.

Take symmetric transitive caps TT_m. At m<j no live core term exists, since k<=m+1. At m=j the only possible core term k=j+1 has x=z=j and coefficient (j!)², since F_TTj(j)=j!. Thus the diagonal read equals cap_j. Include H(T) as row m=0, giving first diagonal 1. The square matrix factors U diag(cap_j) with U integral lower unitriangular. Every other cap row belongs to its integral row lattice by the divisibility just proved. The cap factors form a divisibility chain. This is the exact Smith normal form.

For S210 gate reads, the identical basis gives row lattice diag(gate_j) Z^d, so comparison is coordinatewise. The cap lattice indexes each gate coordinate by j!, giving the stated relative quotient, and an explicit no-repair theorem for arbitrary single caps. QED.

## Examples and consequences

Odd parity starts:
- gate 1,6,240,30240,8709120;
- cap 1,6,480,181440,209018880.

Even parity starts:
- gate 1,12,720,120960,43545600;
- cap 1,12,1440,725760,1045094400.

At d=3 and modulus32, odd-parity coordinate j=2 has effective image size 2 for the nested gate read but only 1 for every single cap read. Even though both determine Q over the rationals, the physically different observation banks have different 2-adic price. The prime-level ranks agree for both: p odd rank min(d,(p−1)/2), p=2 rank min(d,1); the difference appears at higher prime powers. At d=4 their relative index is 12, not a semantic distinction between the two physical operations.

## Exact control

I evaluated 4,972 read/column combinations with BigInt: both e, j=0..10, symmetric and asymmetric transitive caps of orders 1..15 plus plain H. The Newton differences came directly from integer binomial sums; cap profiles came from Stirling numbers; cyclic kernel applied exactly. All divisibility, triangular zeros and symmetric diagonal values pass. This tests the proof's engine independently of archived path counts; it is not a new enumeration of actual tournaments.

## Three crosswalks and next direction

- S210 nested-gate factorial shift reads and Hadamard's feedback-order conductor distinguish the two integral lattices, even with the same rational observer space. Relative defect j! is an exact additional local exponent budget.
- Prior Mac Lane triangle/pentagon coherence and S85 nerve gluing: two separate caps each impose an ordered path allocation, so the square of the factorial appears instead of the single factorial along one gate walk. This is a literal kernel count, not an identification of a topos or higher associator.
- The 4/3 matrix collar and S212 two-apex central-core bounds distinguish path multiplicity from geometric exterior width; cap size cannot repair a lost local digit even if it grows without bound.
- Shannon's S117 alternating skew-double transitive-subset polynomial likewise retains the actual number of compatible lifts under overlaps. Here every ordered cap allocation contributes a factorial divisor before averaging.

Next: mixed multi-stage cap composition and asymmetric internal marked ports, for which the present single-cap lattice inclusion need not apply. The actual realizable Q subset and unrestricted Chan-Pak are still open.
