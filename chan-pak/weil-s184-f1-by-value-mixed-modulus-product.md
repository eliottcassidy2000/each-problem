# F1 by-value mixed-modulus factorization: the dyadic and odd registers separate jointly

Chronological transfer 554/5415, index 5201, Opus S78, [original archival source](https://github.com/eliottcassidy2000/math/commit/9ba189fcca7cde461c18ce5d0bed965cb37d6da9). Followed the one-apex join line into the later, explicitly left-unwritten [HYP-9665(A)](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/hypotheses/HYP-9665-f1-densities-beyond-odd-moduli-even-moduli-single-values-primes-of-the-base.md). The result below is a proof of that fixed-mixed-modulus assertion using existing proved ingredients; no single-value claim or literature-priority claim.

## Definitions

Use the archived F1 parameterization of [THM-5134](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/01-canon/theorems/THM-5134-f1-local-densities-at-every-odd-modulus-prime-power-factor-and-the-four-square-singular-series.md):
    x(h)=g(2h), y(h)=2h+1,
    N=x(h1)x(h2)+2^s y(h1)y(h2)-[s=0],
where g is the literal one-apex Hamilton count with g(0)=1, g(2v+1)=g(v), g(2v)=g(v)+v+(v mod 2). Count ordered triples (h1,h2,s) of nonnegative integers with N<=X; head sheet s=0 and tail sheet s>=1. Define c_s=-[s=0]. Assign each off-diagonal triple the type d=gcd(x(h_min),y(h_min),m), m odd. Write D_sigma^(d)(X) for its count in each sheet, as in THM-5134.

**Theorem.** Fix M=2^j m, j>=1, m odd. There is theta_M>0 such that on either sheet, for every class c modulo M,
    #{N≡c, N<=X} =
      [c odd] 2^(1-j) sum_{d | gcd(m,c-c_s)} (d/m) D_sigma^(d)(X)
      + O_M(X^(1-theta_M)).
Consequently the limiting class factor is the flat dyadic factor times the full odd-modulus factor:
    Pr(N≡c mod M | N<=X, sheet sigma)
       -> [c odd] 2^(1-j) L_m(c-c_s)/m.
Here L_m(e)=sum_{d|gcd(m,e)} d^-1 prod_{p|m/d}(1-p^-2) is the established odd local law. In particular the two branches of the CRT are asymptotically independent in the literal by-value triple census. The exact same first-order type weights as in the odd law survive.

## 1. Joint cell mixing, not multiplication of separate marginal laws

The [S193 universal exterior bank](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/session193_triangulated_proof_20261105/modular_sync/PROOF.md), Theorem 1, has T=M/2 words of length L, each with A(v_t)=0 mod M and g(u v_t w) running through all odd residues once for ANY fixed exterior words u,w (including leading zeros). More explicitly choose ell>=max(1,j) with 2^ell≡1 mod m, B=1^ell 0^ell, L=2 ell T and v_t=B^t 0^(2 ell(T-t)), 1<=t<=T. Their binary addresses agree mod M and the Hamilton response increments by ((2^ell-1)^2+1) per t, a generator of the even subgroup modulo M.

Inside arbitrary fixed prefix and suffix, let r unbiased free bits vary. Divide those r bits into length-L blocks. Condition on the first block belonging to the bank, then on every bit outside it; its member is uniform and its address modulo M is constant. On the success event g mod M is exactly uniform on odd classes independently of the final address A mod M, not merely marginally uniform. The probability of no such block is eta=(1-T/2^L)^floor(r/L). Therefore (g mod M,A mod M) is within eta in total variation of independent uniform odd g and the ACTUAL address. For a fixed low b-bit suffix with b>=j, A mod 2^j is fixed; A mod m, as the free middle runs through 0..2^r-1 with invertible stride 2^b, is within m/2^r of uniform. In that cell the joint read is thus within eta+m/2^r of independent uniform g mod M and uniform A mod m, with named dyadic A retained.

Independent modular recurrence replay: 21,472 bank-member/exterior combinations for M=2..42 and 32 exterior pairs per modulus; address constant and every g residue distinct.

## 2. Controlling the literal height cutoff

Fix smaller h1 and s. Put a=x(h1), B=2^s y(h1), Y=(X+1)/B. Consider h2>h1 and v=2h2; the output is a g(v)+B(v+1)+c_s. Necessarily v+1<=Y. Also a<=B: g(v)<=v+1 by induction (for odd v, g(v)<=v, except v=1 where equality also holds). If Y bounded there is nothing to prove.

Choose n with 2^n comparable to Y, 2^n>=Y, and represent v by n bits allowing leading zeros and fixing its last bit 0. This does not alter g. For a binary word w let A be its value, C the reverse complement value. Directly summing the recurrence's increments gives
    g(w)=1+sum_{i<l} w_i (1-w_l) 2^(l-i-1) + # adjacent 10.
Since AC/2^n sums the same terms together with i>=l terms whose total is at most n, the uniform error g(w)=AC/2^n+O(n) follows. A high prefix of length t and low suffix of length t therefore determine approximations u=A/2^n and z=C/2^n to within 2^-t; g/2^n is approximated by their product to O(2^-t+n2^-n).

Take t=floor(n/4), with bounded small n treated separately so t>=j. For each fixed low suffix, the normalized join value divided by B 2^n is approximated, on each high prefix cell, by
    u(1+(a/B)z) + (B+c_s)/(B 2^n).
This is increasing in u with slope between 1 and 2. Thus the physical height cutoff and h2>h1 can each be ambiguous in only O(1) high-prefix cells per low suffix. Their total size O(2^(n-t)) is a valid absolute error. Every remaining cell lies entirely inside or outside the target region. No assertion of uniformity at a single height is used.

In each included cell apply §1 with r=n-2t. The named suffix fixes v mod 2^j; a is odd, and the independent uniform odd g(v) makes N uniform over all odd residues mod 2^j (because 2^s y1(v+1)+c_s is even). In the odd factor (g(v),v mod m) is uniform in (Z/m)^2, so the affine form a g(v)+B(v+1)+c_s has uniform distribution on c_s+d Z/m, where d=gcd(a,B,m)=gcd(x1,y1,m). The dyadic coordinate of g is independent of its odd coordinate by uniformity and CRT. Hence the joint cell factor is [c odd] 2^(1-j)[d|(c-c_s)] d/m, with the explicit TV error in §1.

After summing included cells and the boundary errors, the fixed-source count equals this factor times the exact admissible h2 count, plus O_M(Y^(1-delta_M)) for some delta_M>0. Indeed eta decreases exponentially in r, t~n/4, and m/2^r decreases exponentially. This uses only the weak fixed-modulus bank rate; no hidden uniformity in M.

## 3. Summation and limiting law

Since h2>h1, y(h1)^2 2^s <= X+1. Sum the error from §2 over h1 up to O(sqrt((X+1)/2^s)); for 0<delta_M<1 this costs O_M(((X+1)/2^s)^(1-delta_M/2)). Sum geometrically over s; doubling for opposite ordering is harmless. Diagonal triples number O(sqrt X) in total and may be absorbed. This proves the first-order statement with theta_M=delta_M/2.

Now use the type shares D_sigma^(d)/#T_sigma -> d^-2 prod_{p|m/d}(1-p^-2) from THM-5134(C) (for m=1 trivial). Multiplication by d and division by m yields the stated limiting law, including the prime-power valuation factors. The type-share logarithmic correction from THM-5134(D) likewise transfers to the mixed bank unchanged up to the uniform dyadic factor.

## Scope and bridges
This writes out the mixed product law HYP-9665(A); it neither proves a uniform modulus rate nor an estimate for a particular N. In particular 7 and 21 retain positive fixed local densities despite being absent from the literal support. The S78 finite F1+F2 coverage cannot be turned into an exact theorem by citing this limit.

The [archived binary selector](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/session193_triangulated_proof_20261105/modular_sync/PROOF.md) supplies the actual same-address residue bank; the [four-square singular series](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/01-canon/theorems/THM-5134-f1-local-densities-at-every-odd-modulus-prime-power-factor-and-the-four-square-singular-series.md) supplies the odd type shares; the [finite one-apex join coverage](https://github.com/eliottcassidy2000/math/blob/9ba189fcca7cde461c18ce5d0bed965cb37d6da9/05-knowledge/results/old_mark_bound_lorentzian_gadgets_one_apex_join_coverage_20261104.md) motivates the full-height region. Compare the peer's [mod-nine generator-dependent packing checksum](https://github.com/eliottcassidy2000/each-problem/commit/e68a65159fe504fa0c35b526b94a7ee86a74ea7b): a named higher residue can split an aggregate that a lower read misses; here the mixed-class factorization required keeping that named address, not multiplying separate marginals.
