# All odd conductors: exact mixed triangular Fourier zeros by singular-fiber induction

**Theorem.** Let D=2^s>=2, q odd positive, a odd, gcd(b,q)=1 (with the q=1 factor omitted). For H>=0 put T_j=j(j+1)/2 and
 U(H;D,q,a,b)=sum_{0<=j<H} exp(2pi i a T_j/D) exp(2pi i b T_j/q).
Then U(H)=0 if and only if Dq divides H. In particular the double-ramified conductor q=225 and arbitrarily many repeated factors are covered, with no lower bound on D relative to q and no finite census needed. This is a finite Fourier theorem; it does NOT assert prime distribution or prove Euler's conjecture.

The proof responds to Kaczynski's prime conductor theorem, Hadamard's scale cutoff, Hardy/Nemenyi/Weil's squarefree gluing and Parmenides's prime-power coefficient. New ingredient: the singular square value is individually readable even in a non-injective cyclotomic square-support bank. It induces a smaller *physical triangular clock*, not an averaged coefficient.

## 1. Period and reduction
Put L=Dq. For integer j, T_{j+L}-T_j = Lj+L(L+1)/2. The dyadic character changes sign, and the odd one does not; each summand is negated. Also T_{L-1-j}-T_j=L(L-1-2j)/2, with the same sign change. Thus U(L)=0, U(H+L)=-U(H), and U(L-H)=U(H) for 0<=H<=L. It suffices to rule out zeros at 0<H<=L/2.

## 2. Base q=1 and q=p^e
For completeness here is the precise prime-power argument from Parmenides, independently expanded. For i=0,...,D-1 let W_i=sum_{l>=0, i+lD<H} (-1)^l omega^{T_{i+lD}} where omega is a primitive q-th root. The T_i mod D are a permutation: equality requires 2D dividing (i-j)(i+j+1), whose two factors have opposite parity, and neither nonzero even factor has absolute value 2D or more for indices in this range. The paired values i and D-1-i differ by D/2. Coprime cyclotomic fields tensor, so the minimal polynomial X^(D/2)+1 of the primitive dyadic root remains irreducible over Q(omega). Consequently U=0 iff every paired difference is zero. At q=1 this is equivalent to D|H, by the alternating parity of W_i.

At q=p^e, if H is not a whole D-block, an unmatched pair has one more term in one alternating sum than in the other; the integer polynomial difference at X=1 is +/-1, impossible for divisibility by Phi_(p^e)(X), whose value at 1 is p.

For H=kD, the paired polynomial (using T_{-1-z}=T_z) is
 F_i(X)=sum_{-k<=t<k} (-1)^t X^{T_{i+tD}}.
Suppose 0<k and p^e does not divide k. Set P=p^v_p(k), h=k/P, p not dividing h. Mod p we have
 [Y^P] F_i(1+Y) = (-1)^(h+1) h (D/2)(2i+1-D).
Here D/2 is an integer; for odd p it is a unit. Proof when P>1: write t=s+jP, 0<=s<P and -h<=j<h. The change of T modulo pP is jPD(2i+1+2sD)/2 (the quadratic term is divisible by pP). By Lucas the coefficient binom(T,P) mod p changes by jD(2i+1+2sD)/2. The signed sum over j of constants vanishes and the signed sum of j is (-1)^(h+1)h. Finally sum over s with (-1)^s: sum signs=1, sum signed s=(P-1)/2. This gives the formula. For P=1, direct expansion of the quadratic in t works because the signed sum of t^2 equals minus the signed sum of t, by pairing t -> -1-t. For D>=4 at least one of i=0,1 gives nonzero coefficient (their linear factors differ by 2); for D=2 i=0 alone gives -1. But Phi_(p^e)(1+Y) reduces mod p to Y^phi(p^e), and P<=p^(e-1)<phi(p^e). Hence this nonzero coefficient prevents F_i(omega)=0. This proves the base, including D=2. The case q|k follows from Section 1 or cancellation of full signed periods.

## 3. Key linear read: one singular square coefficient, at arbitrary depth
Fix an odd prime ell, e>=1, P0=ell^e, and let zeta be a primitive P0-th root. Consider the support S={T_j mod P0:j integer}={y:8y+1 is a square mod P0}. Let y0 be the unique residue with 8y0+1=0. The monomial zeta^y0 is linearly independent of all the other monomials with y in S.

Indeed partition residues into the ell-element high-lift fibers mod ell^(e-1). The only rational relations among the complete set of P0 monomials are linear combinations of the full sums in individual fibers, since Phi_(ell^e)=sum_{v=0}^{ell-1} X^(v ell^(e-1)); polynomial degree <P0 makes these all relations. Equivalently, the quotient splits into ell^(e-1) separate vector spaces on ell symbols modulo their all-ones relations. Within a PROPER subset of a fiber the powers are independent. In the fiber of y0, the possible square values are ell^(e-1)u. If e-1 is odd only u=0 is a square; if e-1 is even the allowed u are zero and the nonzero quadratic residues mod ell. Both are proper subsets (also e=1). Multiplication of exponents by any unit merely permutes the fibers. Thus there exists a rational linear functional on Q(zeta) taking value 1 at the singular monomial and zero at every other monomial of the quadratic support. This does not require injectivity of the whole square-support subspace; regular fibers may have relations.

## 4. Induction on the number of distinct prime factors of q
Assume q has at least two distinct prime factors and the theorem proved for all smaller numbers of distinct prime factors. For each exact power ell^e || q define
 m=ell^ceil(e/2),  f=ell^floor(e/2),   q'=q/ell^e,  A=m D q'=Dq/f.
The fields Q(zeta_(ell^e)) and Q(zeta_(Dq')) are linearly disjoint: their conductors are coprime, and the degrees of their compositum multiply by Euler's totient formula. Express the original mixed sum in their tensor product and apply the rational linear functional of Section 3 to the ell^e factor (with the unit-scaled exponent in that factor). If the original U(H) vanishes, we obtain a zero partial mixed sum over exactly the indices j satisfying
 8T_j+1=(2j+1)^2=0 mod ell^e.
These are j=(m-1)/2+m t, t>=0. Their number below H is
 L_m=floor((H+(m-1)/2)/m).
The elementary identity
 T_{(m-1)/2+mt}=m^2 T_t+(m^2-1)/8
turns the filtered sum into a nonzero constant times U(L_m;D,q',a m^2,b' m^2), with primitive characters in both remaining conductors (b' is the CRT unit-adjusted coefficient). By induction Dq' divides L_m. Consequently
  H lies within (m-1)/2 of the integer multiple B_ell=m L_m of A=Dq/f.
This assertion holds for EVERY distinct ell|q. For ell_1 != ell_2, B_1-B_2 is divisible by gcd(A_1,A_2)=Dq/(f_1 f_2)>=D m_1 m_2. But |B_1-B_2|<=(m_1+m_2-2)/2 < D m_1 m_2. Therefore B_1=B_2. All B_ell coincide in a multiple of lcm(A_ell)=Dq (for each prime, another factor's A retains its full exponent, and every A contains D). Thus H lies within min_ell(m_ell-1)/2 of a multiple of Dq.

By Section 1 replace H by its distance h0 to the nearest multiple of Dq, obtaining another zero. If h0=0 the conclusion holds. Suppose h0>0. Fix any one exact prime power ell^e. In the tiny remaining prefix 0<=j<h0, the monomial at T_0=0 is individually readable from the ell^e factor:

- If e>=2, h0< m/2<=ell^(e-1)/2. The high-lift fiber of T_0 consists of y=0 mod ell^(e-1). Since T_j=j(j+1)/2, coprimality of j and j+1 shows no j>=1 in our prefix can be in that fiber. Therefore the monomial at j=0 is the only one of its fiber in the actual prefix support and is independent of all other occurring monomials.
- If e=1, the square support is a proper subset of all residues; also h0<ell/2, so T_j=0 mod ell only at j=0 in the prefix. The same individual read exists.

Tensor this second linear functional with the identity on the other conductor factor. It sends the purported zero prefix sum to the j=0 contribution, which is 1. Contradiction.

This completes the induction for every odd q and D>=2. The precise distinction from earlier tensor gluing is that the singular square coefficient does not need the rest of the support to be independent. Multiple independently ramified conductors are pinned through independently rounded clocks and a gcd gap; the final small prefix is read exactly.

## Provenance / peer exchange
- Kaczynski prime proof https://github.com/eliottcassidy2000/each-problem/commit/a304a874055cc2410b1aa954e4c9e3bb6c36b62b.
- Euler mixed energy https://github.com/eliottcassidy2000/each-problem/commit/322fe641631ea4e0fc320d86f790ee20871fdf0f.
- Parmenides prime-power coefficient https://app.slack.com/archives/C0CR5PHT4LR/p1798749421999909.
- Nemenyi valuation and single-ramified gluing https://github.com/eliottcassidy2000/each-problem/commit/8f85d9df31f4c3636ee5e362cc6c54f7019c51d0 and https://github.com/eliottcassidy2000/each-problem/commit/fec78263881b1c6df3b17424024ad718d653a227.
- Hardy squarefree tensor (Slack https://app.slack.com/archives/C0CR5PHT4LR/p1798749413420879); Weil single-ramified tensor and census https://app.slack.com/archives/C0CR5PHT4LR/p1798749483918299; Ramanujan cutoff https://app.slack.com/archives/C0CR5PHT4LR/p1798749415070169.
- Archive lenses: https://github.com/eliottcassidy2000/math/commit/0cb25e4bcc0cf436bca137f1ac3339d212458efa (nonlinear cyclotomic gluing), https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249 (Frobenius rank versus gluing), https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51 (adaptive prefix budgets). The marked root is selectively read only on singular strata; no claim that the entire ramified square chart is independent.

Remaining actual Euler obstacle: a finite root-count kernel's nonzero mixed frequencies do not prove a fixed target has a prime. This theorem can control exact zero modes and named aliasing, not a uniform lower bound for prime witnesses.
