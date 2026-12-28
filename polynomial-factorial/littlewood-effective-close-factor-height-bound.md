# Effective polynomial-factorial finiteness from two nearby coprime factors

The triangular warm-up and the [polygonal cutoff](https://github.com/eliottcassidy2000/proven-conjectures/blob/a9a59168ad34ed7dd7c9cffe267317db568353df/results/polygonal-factorials/PROOF.md) give a reusable effective height certificate. A complete classification of all rational polynomials is not claimed here. In fact [Henriksson, December 25 preprint](https://hexagonmath.org/pdf/2612.08007) now *claims* a Lean-verified general polynomial-factorial finiteness and stronger separation theorem from integer abc; the paper explicitly says it has not been independently reviewed. The argument here is a different, concrete deduction from the pinned cyclic-height input used in the reviewed warm-up, with explicit cutoffs for a subclass rather than a novelty claim.

## 1. Every fixed rational quadratic, with a concrete finite cutoff

Write F(m)=(am²+bm+c)/q with integer coefficients, q>0, a nonzero. If a<0 then F is bounded above, giving a finite bound on n by factorial growth, and for each n at most two m. Suppose a>0. Put t=2am+b and D=b²−4ac. Then F(m)=n! implies
`t²=D+4aq n!`.

* D nonsquare (including negative): choose an odd prime p not dividing D with quadratic character (D/p)=−1. Such a prime exists: the signed squarefree part of D defines a nonprincipal quadratic Dirichlet character, and a unit residue with character −1 has an odd positive representative coprime to 2D. Among its prime factors at least one has character −1. Trial search therefore terminates. If n≥p, the square congruence above is impossible. Thus n<p.
* D=0: t is even and (t/2)²=aq n!. Put Q=max(2, largest prime factor of aq), taking the largest prime factor of 1 to be 1. If n≥2Q, Bertrand provides a prime p in (n/2,n], not dividing aq; its factorial valuation is one, contrary to a square. Thus n<2Q.
* D=d²>0: put Q=largest prime factor of aq. If n≥max(300000,3d,Q), let X=(|t|+d)/2 and Y=(|t|−d)/2. Parity agrees because t²≡d² mod4, and both are positive; X−Y=d and XY=aq n!. At p^e||d, the factorial gives v_p(XY)≥floor(n/p)≥3p^(e−1)≥2e+1. Since the difference has valuation e, the lesser valuation of X,Y must be exactly e. Every common prime divides d, so gcd(X,Y)=d. The reduced pair is consecutive, with product P=aq n!/d², all prime factors at most n. The hypotheses of the reviewed coarse gain inequality hold: P is even and v3(P)≥5 by floor(n/p)−2log_p n (as in the polygonal proof). Hence log P/15 < (3/4)θ(n)+15. But log P≥log n!−2log n, impossible at n≥300000 by the identical elementary estimates of that proof. Thus n<max(300000,3d,Q).

For each remaining n solve the exact square equation, check divisibility of ±sqrt(D+4aq n!)−b by 2a, and retain requested positive (or all integer) m. This handles every fixed rational quadratic, not merely polygonals.

## 2. Any degree when there are two distinct rational roots — and a more general close-factor theorem

**Theorem.** Suppose a fixed nonconstant rational polynomial F has two coprime polynomial factors G,H of equal positive degree d. After rational rescaling to polynomials U,V in Z[X] with the same positive leading coefficient, assume e=deg(U−V) satisfies
`e < 207d/1000`.
Then F(m)=n! has effectively finitely many integer solutions.

In particular this applies when F has two distinct rational roots (take their distinct linear factors). It also applies with no rational roots, for example whenever F has the two coprime same-degree factors G and G+c for some nonzero rational constant c; it even permits a low-degree nonconstant difference at degree d≥5. Additional fixed factors and multiplicities do not matter. More generally the same argument works if two coprime factors, raised to fixed powers to equalize degrees and scaled to equal leading terms, satisfy the same degree inequality: only their prime support is needed.

**Height input.** [Hotta, Proposition 4.2](https://hexagonmath.org/pdf/2612.02559v1#page=7) is the stated consequence of the cyclic height theorem: for distinct coprime positive B,C with max≤3√P, P=BC and gap A=|B−C|, it bounds the scaled logarithm of P by a weighted prime-support sum plus (2/3)log A+20. The weights are at most 0.736. Therefore, whenever all primes of P are ≤n,
`0.069 log P < 0.736 θ(n)+(2/3)log A+20`.
This is exactly the two-order height input, not an independent claim of a newly formalized general abc theorem.

**Proof.** Clear fixed denominators so F=(c/q) G H R, with integer polynomials G,H,R and fixed nonzero integers c,q. If scaled powers U,V are used, their prime divisors at m arise from G(m),H(m) and fixed constants. At any positive factorial solution neither factor vanishes, and G(m)H(m) divides q n!. Thus once n covers the fixed prime support of q and the leading rescaling constants, every prime of |U(m)V(m)| is ≤n.

Coprimality of U,V gives a nonzero integer resultant R0; gcd(U(m),V(m)) divides |R0| by polynomial Bezout. Set B=|U(m)|/g, C=|V(m)|/g, g=gcd(|U(m)|,|V(m)|). As |m| grows, U,V have the same sign and equal leading term, so choose an explicit M0 by coefficient sums and a Cauchy root bound such that for |m|≥M0 they are nonzero, distinct, each has modulus between (ell/2)|m|^d and (3ell/2)|m|^d (ell positive common leading coefficient), and the gap is nonzero. Then max(B,C)≤√3√P≤3√P and
`log P ≥ 2d log|m| − log(4R0²)`.
Let HΔ≥1 be the sum of absolute coefficients of U−V. Its absolute value is ≤HΔ|m|^e. Dividing by g only shrinks it, so log A≤e log|m|+log HΔ. By the height input,

    δ log|m| < 0.736 θ(n) + C0,
    δ = 0.138 d − (2/3)e > 0,
    C0 = 20 + 0.069 log(4R0²) + (2/3)log HΔ.

Use θ(n)≤n log4 (the elementary primorial bound), hence RHS≤2n+C0. If D_F=deg F and H_F=max(1,sum of absolute rational coefficients of F), then n!≤H_F|m|^(D_F). Therefore

    n(log n−1) ≤ log H_F + (D_F/δ)(2n+C0).

This is impossible once n≥(D_F C0/δ)+log H_F and log n≥2+2D_F/δ (choose a strictly larger integer threshold to avoid boundary issues). All constants are computable; crude integer upper bounds to logarithms and exponentials may be used. The omitted finitely many |m|<M0 are evaluated individually, and the finitely many n below the fixed prime-support threshold are ordinary finite polynomial root tests. The proof is effective for every polynomial meeting the hypothesis.

## 3. Why this is not merely “two roots must be prime”

In the two-linear-factor case the physical gap between scaled factors is constant; the gcd normalization only changes it by a bounded divisor. The higher-degree theorem quantifies the allowable *loss* in that constant-gap geometry: the gap's degree can be up to but not including 0.207 times the common factor degree. Near-equal leading factors replace the two rational roots. This is an actual height comparison, not a CRT permission test or a proof for arbitrary split patterns.

For older context [Berend–Harmse](https://www.bgu.ac.il/en/researcher/daniel-berend/publications/349157475/) gave several finiteness classes, and [Bui–Pratt–Zaharescu](https://arxiv.org/abs/2204.08423) gave a general power-saving counting theorem. The new direct effective deductions should not be described as a priority claim, especially in view of the recent general abc-based preprint. Independent review requested on the extension.
