# Positive-second-carry plus adjacent Catalan differences proves 8/31

AI-assisted elementary argument. It builds on the exact [global second-carry sign gate](https://github.com/eliottcassidy2000/each-problem/commit/1d3c5105ed01ac08f62d49bd181e60be2135c721) and the actual [explicit 6/23 proof](https://github.com/eliottcassidy2000/each-problem/commit/a001f0e55645c06be66a3319f67d17d78c869849) read in full. The new argument uses the signs of adjacent Catalan differences THEMSELVES to shrink the small port, rather than merely using them to eliminate negative individual remainders. It does not require the later 7/27 result as input.

**Theorem.** For each fixed odd noncube k>=3, every prime p dividing a composite term N=k2^n+1 satisfies
    31 h <= 8n + O_k(1),  h=v2(p-1).
The leading coefficient 8/31=0.2580645... is strictly below 7/27. The O_k(1) here is effective in terms of the finite Catalan-tail constants (no ABC assumption), but is not optimized. No prime witness.

Proof. As in the preceding work, set d=n-3h, r=h-d, T=2^r, U=2^d, P=TU. We seek to exclude d<=7r-D for a sufficiently large constant D(k), r tending to infinity. The published 6/23 theorem implies d>=5r-O_k(1); in particular for large r, d>4r. If h<=n/4 the result is immediate; in the contrary band r grows with n. The exact factor identities are x²=z+Pc, xz=kU+c, cz²<4k²U/T, with x,z,c positive odd. The new sign lemma implies q=(c²-z³)/U>0, hence
    z² <= 4k² sqrt(U)/T.                                  (*)
This is the initial joint bound, valid without a d/r cutoff.

Let C_m=Cat_m be the Catalan numbers, F(X)=(1-sqrt(1-4X))/2, A=k/(Tz²), B=1/(T²U²z). As in the 6/23 proof, exact quadratic-root expansion gives R_i=P_i-E_i, where
    R_i=c z^(2i) - sum_{m=1}^i C_m k^(m+1) (U/T^m) z^(2i-2m),
    P_i= [k^(i+2) U/(T^(i+1) z²)] sum_{l>=0} C_(i+1+l) A^l,
    E_i = z^(2i) E_0,    0<=E_0<=2z/(TU).
All arguments are in [0,1/8] for large T. The constant bound follows from F'<2, and the pure tail converges absolutely by C_m<=4^m.

For p>=1 define adjacent difference
    D_p=C_(p+2) k R_p - C_(p+1) T R_(p+1).
Its pure part is
    Q_p = [k^(p+3) U/(T^(p+1)z²)] sum_{l>=0}
       [C_(p+2) C_(p+1+l) - C_(p+1) C_(p+2+l)] A^l .
The l=0 coefficient is zero, and ALL l>=1 coefficients are strictly negative because C_(m+1)/C_m=4-6/(m+2) strictly increases. Therefore
    -K_(p,k) U/(T^(p+2)z^4) <= Q_p <0.
The exact difference D_p-Q_p equals z^(2p)E_0(C_(p+1)T z²-C_(p+2)k), nonnegative for sufficiently large T, bounded above by K'_(p,k) z^(2p+3)/U. If that error is <1 and D_p is a nonzero integer, then D_p<=-1 and
    z² <= sqrt(K_(p,k)) sqrt(U)/T^((p+2)/2).            (**)
Crucially this conclusion does not assume R_p or R_(p+1) positive.

Apply this for p=1,2,3,4,5 successively. At each stage the previous bound (initial (*) at p=1) is z²<=C sqrt(U)/T^((p+1)/2). Hence
    error <= C' U^((2p-1)/4)/T^((p+1)(2p+3)/4).
Under U<=T^7 2^-D the exponents of T after substitution, for p=1..5, are respectively -3/4,0,-1/4,-3/2,-15/4. They are all negative except p=2, where choosing D large in terms of k ensures error<1. Thus (**) iterates.

Integrality/nonzero audit: since d>=5r-O_k(1), for sufficiently large r, all R_i with i<=4 are odd integers. For p=1,2,3 the valuation of the first term of D_p is exactly v2(C_(p+2)), while the second term has strictly larger valuation (r large). For p=4, R_4 is odd; T R_5 is an integer with valuation at least min(r,d-4r), which tends to infinity. Thus D_4 is also a nonzero integer. Applying (**) at p=4 gives z²<=C sqrt(U)/T³, impossible if d<=5r for sufficiently large r. Hence d>5r. Then R_5 is odd, and T R_6 is an even integer (d-5r>=1); Cat_7=429 is odd, so D_5 is odd. This handles the bounded-denominator cases rather than assuming R_6 individually integral.

At p=5 the bound is z²<=C sqrt(U)/T^(7/2)<=C 2^(-D/2)<1 if D is sufficiently large. This contradicts positive integer z. Hence d>7r-O_k(1), exactly 31h<8n+O_k(1) on substituting d=n-3h,r=4h-n. No prime assumption about the factors was needed beyond their original factor-height chart.

The new sign method uses the monotone Catalan ratios at every adjacent pair, not an empirical Padé table. Its present bottleneck at U~T^8 is p=2's perturbation estimate, so this proof does not automatically iterate indefinitely toward the conditional 1/4 limit. The earlier global sign gate may help find a higher signed minor. No actual Fermat return or prime witness for any lane is demonstrated.
