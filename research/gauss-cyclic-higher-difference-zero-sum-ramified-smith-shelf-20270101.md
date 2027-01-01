# All-order cyclic higher-difference restriction and first ramified Smith shelf
2027-01-01. Generalizes Euler's high-dyadic period-four Schur-complement argument (Slack https://app.slack.com/archives/C0CR5PHT4LR/p1798807230471849). The proof is about the actual cyclic boundary lattice, not a conjectural global Smith profile.

Let n>=2, p prime, ell=p^{v_p(n)}, C the cyclic shift on F_p^n, A=(C-I)^r C^j with r>=1 and arbitrary integer shift j (invertible). Let W be the zero-sum hyperplane. For the bilinear matrix of A restricted to W in both variables, the exact rank is

    rank(A|W×W)= n-r-2   if r<=ell-2;
                 n-ell   if r>=ell-1.

Here if ell=1 the second case gives n-1, as expected. In particular an integer cycle Laplacian raised to d-th power has the same rank with r=2d, since it differs from (C-I)^(2d) by an invertible shift and unit sign.

## Proof
Identify F_p^n with R=F_p[x]/(x^n-1); C is multiplication by x. Write n=ell*m, p∤m, so x^n-1=(x^m-1)^ell. The local primary factor at x=1 has dimension ell and coordinate u=x-1; all other factors are invertible for multiplication by u^r x^j. The hyperplane W is the augmentation ideal, so in the local factor it is uF_p[u]/u^ell, and on all other factors it is unrestricted.

The orthogonal complement W^perp for the ordinary dot product is the span of the all-ones vector. Its polynomial 1+x+...+x^(n-1) vanishes on all other factors, and on the local factor is a unit times u^(ell-1), because x^n-1 has exactly order ell at x=1. A right radical vector y∈W for the restricted bilinear form satisfies Ay∈W^perp. On each nonlocal factor this forces y=0. On the local factor write y=u v, with v mod u^(ell-1). The condition is u^r x^j y ∈ span(u^(ell-1)); x^j is a unit, so it does not change this preimage. Thus y must belong to the ideal u^{max(1,ell-1-r)} (interpret exponent at least 1 even if ell=1). The dimension is ell-max(1,ell-1-r); this equals r+1 if r<=ell-2, or ell-1 otherwise. Subtracting from dim W=n-1 gives the rank formula. This does not require A symmetric.

## First Smith shelf for large ramification
Let A now be the integral cyclic difference matrix above (or a Laplacian power). Consider M=aJ+bA over Z_p, with finite s=v_p(a), v=v_p(b)>s. In the unimodular basis (e_0,e_i-e_0, i>=1), congruence transforms J to a single 1 at the leading diagonal. Divide M by p^s and pivot its unit leading entry. The complementary Schur block is (b/p^s) times
    A_W - [b/(a+bA_00)] * (column cross)(row cross).
The bracket's second term vanishes modulo p since v>s. The displayed rank theorem therefore gives the EXACT number of elementary divisors of valuation v in this Schur block: n-r-2 if r<=ell-2, otherwise n-ell. The original M has precisely one elementary divisor of valuation s, no others below v, and the remaining exponents strictly exceed v (or are infinite). This is an all-order first-shelf statement, not a classification of the higher exponents.

For Euler's N/4=3J-(m/4)Delta², p=2, 8|m, use r=2, ell>=8; rank is m-4. This recovers the period-four exception as the first member of the general p-power local-coordinate law. If the exponent of the cyclic difference reaches ell-1 the rank saturates at n-ell: the whole augmentation ideal in the p-primary local block has become radical. The phenomenon depends on the full p-power dividing n, not simply on the prime or on matrix dimension.

Archive lenses: prime determinant order 58bd143224ce0b6775f90081dc01476b27f8619f; integer coimage f28d01d5cfee1140ab8e3a75453c9e9018528a21; Frobenius/gluing b01dd16e92e0953c8363628ba4082b7d0681c249.
