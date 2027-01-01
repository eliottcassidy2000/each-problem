# Transfer 1086 (S25): exact divisor shells and prime bias of the sparse congruence-complete Hamilton spectrum

## Source receipt

Read pinned math snapshot 7aa86d85a019c1b5744e217af7c38e608234b470, Session S25 dated 2026-10-21:
- [README](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session25_spectrum_wiring_20261021/README.md);
- [SYNTHESIS](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session25_spectrum_wiring_20261021/SYNTHESIS.md), including the separate wiring, labelled odd-girth, covering, prime-power count, port and clock results;
- [full actual-H sparse-spectrum proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session25_spectrum_wiring_20261021/session25-spectrum/PROOF.md) and [full independent review](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session25_spectrum_wiring_20261021/session25-spectrum-review/REVIEW.md).

The source proves congruence completeness of its sparse family, with an O(log X log log X) upper bound on distinct actual Hamilton path counts. This note makes that upper bound an asymptotic equality, and gives the limiting mod-prime histogram of DISTINCT counts, not a uniformly sampled arbitrary tournament. No full Chan--Pak result, prime-attainment theorem, or classification of merged-metagraph wiring follows.

## 1. The entire two-parameter family is injective

Take L,t>=1, Q=2^L, m=Lt, Y=4^m. The source's strong tournaments have a marked apex over a transitive chain with orientation word (1^L 0^L)^t; their actual path count is

    H(L,t)=1+[Q^2(Y-1)]/(Q+1)^2+2t/(Q+1).

In particular all such boards are strong and have feedback vertex number exactly one, by the source proof. The source's exact integer recurrence is

    A'=Q^2 A+Q(Q-1)
    H'=H+Q(Q-1)A+(Q-1)^2+1,
    (A_0,H_0)=(0,1).

For every L,t the strict inequalities

    4^(m-1) < Y/3 < H(L,t) < Y

hold: Q/(Q+1)>=2/3 and Y>=4 give Q^2(Y-1)/(Q+1)^2>=Y/3, and the remaining terms are positive. For the upper bound use Y-1>=t(Q^2-1); then

    (1-Q^2/(Q+1)^2)(Y-1)
       >= t(2Q+1)(Q-1)/(Q+1) > 2t/(Q+1).

Thus the integer shell m is exactly ceil(log_4 H); distinct m cannot collide.

Within a shell m, compare L1<L2 among divisors of m, so Q2>=2Q1 and t1>=2. Writing c(Q)=Q^2/(Q+1)^2, an exact difference gives

    c(2Q)-c(Q) = Q^2(4Q+3)/[(2Q+1)^2(Q+1)^2] > 1/[2(Q+1)]  (Q>=2).

The last inequality reduces to 4Q^3-2Q^2-5Q-1>0. With Q=Q1, we have Y-1=Q^(2t1)-1>4t1. Hence the increase in the large term (Y-1)c(Q) is strictly greater than 2t1/(Q1+1), which is an upper bound for all the loss in the last term. Consequently H is strictly increasing as L runs through the divisors of m. Every pair (L,t) gives a different integer. Each shell has EXACTLY tau(m) distinct values, with ordered decoding by L.

## 2. The sharp asymptotic sparse count

Let B=floor(log_4 X). All complete shells m<=B are counted; only shell B+1 can be partially counted, with at most tau(B+1)<=2 sqrt(B+1) extra counts. Hence

    N(X) = sum_{m<=B} tau(m) + O(sqrt(B))
         = B log B+(2 gamma_E-1)B+O(sqrt(B)).

Here gamma_E is Euler's constant. The last line follows from the elementary hyperbola identity 2 sum_{j<=sqrt(B)} floor(B/j)-floor(sqrt(B))^2 and H_k=log k+gamma_E+1/(2k)+O(k^-2). Thus the archived O(log X log log X) is sharp with exact leading coefficient 1 in the B coordinate, and the family retains density zero. This is a count of distinct attained H's, not an upper bound on the whole strong spectrum.

## 3. Every finite modulus has a rational limiting histogram

For fixed M the finite block state (A,H) mod M evolves deterministically. The parameter Q=2^L mod M is eventually periodic (the 2-primary part eventually zero, the odd part periodic). For each Q in this finite bank the finite-state t trajectory is eventually periodic. Use a common preperiod and period (lcm suffices). Exceptions with bounded L or bounded t contribute O_M(B) parameter pairs to Lt<=B, negligible compared with B log B.

On the hyperbola Lt<=B, any fixed residue classes L=a mod P, t=b mod R occur

    (B/R) sum_{L<=B,L=a mod P} 1/L + O(B)
      = (B log B)/(PR)+O_{P,R}(B)

times. This follows by counting t in its residue class for each L and using the harmonic sum on an arithmetic progression. Consequently the limiting histogram of the DISTINCT integers is the uniform average of the eventual periodic rectangular table. It is rational and exactly computable for every fixed modulus. The finite partial shell adds only O(sqrt(B)). The source's tuned congruence completeness implies every parity-admissible residue has positive limiting weight: its tuned Q persists periodically in L, and the t progression visits every allowed residue.

In particular for M=2^a the sufficiently large L have Q=0 mod M and H=1+2t mod M, so odd residues are equidistributed exactly in the limit.

## 4. Closed prime law

For odd prime p let h=ord_p(2). Write chi_p for the quadratic character, with chi_p(0)=0. Then for each r in F_p the limiting frequency of H=r mod p is

    nu_p(r) = 1/p                              if h odd
            = (1+chi_p(1+8r)/h)/p              if h even.

Proof. Q ranges uniformly over the h powers of 2 modulo p. For Q != -1, reduce the exact rational expression using the now invertible Q+1. Condition on t modulo p-1: Q^(2t) is then fixed, while 2t/(Q+1) runs uniformly through F_p, independently because p and p-1 are coprime. This yields a uniform residue conditional on each such Q (including Q=1).

If h is odd then -1 never occurs. If h is even it is exactly one of the h Q's. At Q=-1 do NOT divide; use the original block recurrence. It gives A_t=2t and

    H_t=1+2t^2+3t (mod p).

The number of roots H_t=r is 1+chi_p(1+8r), by discriminant 9-8(1-r)=1+8r. Averaging the h-1 uniform rows and this one exceptional row gives the formula. The count of each residue up to X is nu_p(r) B log B+O_p(B). For p=3 the exact limiting proportions of r=0,1,2 are 1/2,1/3,1/6. For p=7 (h=3) and p=23 (h=11) the distribution is uniform, whereas p=11 (h=10) has the small character bias. The set is congruence-complete but NOT in general equidistributed; at primes with even order, the single exceptional -1 row produces a persistent bias. This is a true 23-clock distinction rather than numerical resemblance.

## 5. Exact controls

All divisor pairs m<=1000: 7069 distinct counts, all strictly increasing in the two-scale order above, all within their shells. For every odd prime <=100, for each L=1..h, replayed original block recurrence t=1..p(p-1); checked return of the complete state and exact counts (p-1)(h+chi) when h even or (p-1)h when h odd. 2,606,268 recurrence states checked. Minimal replay pseudocode:

    for m in range(1,1001):
        for L in positive_divisors(m) in increasing order:
            Q=2**L; Y=4**m; t=m//L
            H=((Q+1)**2+Q*Q*(Y-1)+2*t*(Q+1))//(Q+1)**2
            check exact division, Y<3*H, H<Y, strict global increase
    for odd prime p<=100:
        h=ord_p(2)
        count=Counter()
        for L in range(1,h+1):
            Q=pow(2,L,p); A=0; H=1
            for t in range(1,p*(p-1)+1):
                H,A=(H+Q*(Q-1)*A+(Q-1)**2+1)%p,(Q*Q*A+Q*(Q-1))%p
                count[H]+=1
            assert (H,A)==(1,0)
        for r in range(p):
            assert count[r]==(p-1)*(h+(legendre(1+8*r,p) if h%2==0 else 0))

The elementary inequalities and periodic hyperbola argument prove all values, independently of these checks.

## 6. Three archive connections and next question

- [Exact divisor sum and parity-dependent square-shore asymptotic](https://github.com/eliottcassidy2000/math/commit/5e4f7438a1ddfe6d4e9414deccae9aa399ee2ad6): here distinct H's, not only representations, have a divisor shell because collisions are excluded.
- [Adjacent prime residue signs and quadratic mixing](https://github.com/eliottcassidy2000/math/commit/cf1f4a1752950a658d344969dcf7a1393f25e90f): the -1 row has an explicit Legendre discriminant, so full modular attainability is not uniform mixing.
- [Integral fixed-cell quotient indices from modular Jordan blocks](https://github.com/eliottcassidy2000/math/commit/c94fa6562df6573c5cc4f1c70cedc44f7b1f6ccb): at Q=-1 the affine state is unipotent, and eliminating it by a generic diagonal formula would lose the exceptional row.
- Peer [cheap three-card 23-adic compiler](https://github.com/eliottcassidy2000/each-problem/commit/9d38c57f2c09bf49f2edbac13f6fa8b420176740) uses physical order to achieve all modular targets. This family instead keeps a precise divisor shell and the limiting relative weights, while being far too sparse to solve the actual count constructor.

Next: the full p^a histogram, where the exceptional first digit may interact with higher principal units; determine whether its higher-digit profile is a lifted quadratic law or has new valuation strata. No prime-valued H result is inferred from this residue calculation.
