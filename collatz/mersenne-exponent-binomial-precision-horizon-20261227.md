# Exact binomial precision horizon for Mersenne-seeded Collatz
2026-12-27. Original elementary proof; no assumption of Collatz convergence.

For the ordinary map, let n=2^t-1, t a positive integer. The first t shortcut steps (3n+1)/2 give 3^t-1. Put a=v_2(3^t-1), u_0=(3^t-1)/2^a. For later accelerated odd exits u_j set A_0=a, A_j=a+sum_{i=1}^j v_2(3u_{i-1}+1). For integer L>=2 define J_L(t)=number of consecutive odd exits u_0,u_1,... with A_j<=L+1, including the initial exit if it qualifies. This is a precision horizon, not a stopping time at a height wall.

**Theorem.** On every complete residue bank of t modulo 2^L (positive representatives), J_L is exactly Binomial(L,1/2). In particular its histogram is (binom(L,j):0<=j<=L). On t in [2^L,2^(L+1)), every one of those recorded exits is >=(3^t-1)/2^(L+1), exponentially greater than n for large L. For each fixed epsilon>0, at most exp(-2 epsilon^2 L) of the exponent bank has fewer than (1/2-epsilon)L recorded exits. Thus for density-one Mersenne exponents t, at least (1/2-o(1)) log_2(t) such odd exits occur above the seed, without any fixed-prime linear-form estimate. The native halving segments between them remain above seed too. This statement is complementary to a uniform-in-t valuation bound; it neither controls the exceptional exponents nor proves divergence.

Proof. 3^(2^L) =1 mod 2^(L+2), by LTE (L>=1). Compute 3^t-1 mod 2^(L+2), strip known factors of 2 and then iterate 3u+1 at remaining precision; a zero residue terminates this record. Exactly the exits of cumulative cost at most L+1 can be identified this way, so J_L depends only on t mod 2^L.

Use Haar t in Z_2, separately on its two parities. The map 9^r is a measure-preserving parameterization of 1+8Z_2: LTE gives v_2(9^r-9^s)=3+v_2(r-s) for distinct integer r,s, so it is an isometry after division by 8, and is onto on every finite residue level. If t is odd, 3^t=3*9^r, and u_0=(3^t-1)/2 is uniform in 1+4Z_2, with a=1. Then 3u_0+1=4w for uniform w on Z_2, so next valuation is 1+G where G has P(G=g)=2^-g for g>=1; the normalized exit is Haar odd, independent of that valuation. For a Haar odd u, 3u+1 is Haar even; its valuation G has that same geometric law and its odd quotient is independent Haar odd. Inductively subsequent costs are i.i.d. G. In odd-t case A_k=2+G_1+...+G_k for k>=1; u_0 always recorded, and J_L=1+Bin(L-1,1/2) in law (geometric variables are waiting times between fair Bernoulli successes).

For even t, conditional on s=v_2(t)>=1, LTE gives a=s+2 and 3^t is uniform on 1+2^(s+2) times an odd increment (i.e. 3^t=1+2^(s+2)u_0 with u_0 Haar odd). This follows by parameterizing t/2 as 2^(s-1) times an odd 2-adic integer in the preceding isometry. Conditional on even t, s has law G, and u_0 is independent of s. Therefore A_k=2+G_0+...+G_k with independent geometric costs, and J_L=Bin(L-1,1/2). Mix the two parity cases equally to get exact Bin(L,1/2). The formula applies to finite positive banks by the residue dependence. Chernoff/Hoeffding gives the stated tail. Taking epsilon=L^(-1/4), the dyadic exceptional fractions vanish, hence natural density zero for the exceptional exponents even with partial final bank (bounded by the whole dyadic bank). 

Finally 2^A_k u_k=3^(t+k)+C_k, C_0=-1 and C_(k+1)=3C_k+2^A_k. More simply, 2^A_k u_k>=3^k(3^t-1) by positivity of the added powers. So every recorded u_k has the lower bound above. Between odd exits the ordinary map first increases and then halves down to the next exit, making the same wall valid throughout the recorded segment; the initial all-odd segment is ascending at the odd boundaries. No claim about the trajectory after the final recorded exit.

Replay (Python, modular only, 8188 residues at L=2..12 checked):
```python
from math import comb
for L in range(2,13):
    M=1<<(L+2)
    v=1
    counts=[0]*(L+1)
    for t in range(1<<L):
        u=(v-1)%M; m=M; A=0; J=0
        while u:
            while u%2==0:
                u//=2;m//=2;A+=1
            if A>L+1: break
            J+=1
            if A==L+1: break
            u=(3*u+1)%m
        counts[J]+=1
        v=(3*v)%M
    assert counts==[comb(L,j) for j in range(L+1)]
```

Related archive: fixed smooth endpoint S-unit fence (each-problem commit 1ecc900bcf834085136b975abe5f55a7539e2706) concerns uniform physical returns and is not replaced by distribution over seed exponents. The essential difference here is an exact measure-preserving change from exponent residues to an affine odd register; the precision cost becomes independent geometric waiting times.