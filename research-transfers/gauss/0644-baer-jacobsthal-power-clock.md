# Gauss transfer 644 — Baer point counts in Jacobsthal path clocks: exact prime-power rank

Source: [Opus S71i](https://github.com/eliottcassidy2000/math/commit/e980b4c4aa057e56fc3e7483708c210cd8d8b2cd), which identifies I(P4,2)=21 and the period-six Fano divisor, but notes that the Baer tower does not propagate Hamilton forbiddenness.

## Theorem
Write J_m=I(P_(m-2),2)=(2^m-(-1)^m)/3 (m≥2), Q_r=2^(2r)+2^r+1, M_r=lcm(2,3r). For any integer r,a≥1,
Q_r^a divides J_m iff D_(r,a) divides m, where

- r odd: D=M_r Q_r^(a-1);
- r even: D=M_r (Q_r/3)^(a-1) 3^max(0,a-1-v_3(r)).

In particular the first path length carrying *the whole* PG(2,2^r) point count is M_r-2. For Q_r itself to equal a path count, the only r≥1 is r=2, m=6.

## Proof
The order of 2 modulo Q_r is exactly 3r: 2^(3r)=1 mod Q_r, while every proper divisor of 3r is ≤3r/2, and 2^(3r/2)<Q_r. If r is even, -1 cannot lie in the generated subgroup (its sole possible position is 3r/2, again too small even after adding 1). If r is odd the subgroup has odd order. Thus ord_Q(-2)=M_r. Necessity of M_r|m follows even after the divide-by-3 normalization.

Put m=M_rt. For p≠3 dividing Q_r, the factor 2^r-1 is coprime to p and hence v_p(2^(3r)-1)=v_p(Q_r). Passing to 6r when r odd adds no p-factor since the other factor differs by 2. LTE on (-2)^M_r yields v_p(J_m)=v_p(Q_r)+v_p(t). For r odd Q_r≡1 mod3; for r even Q_r has exactly one factor 3 (write 2^r=1+3u, then Q_r=3(1+3u+3u²)). In the even case LTE at 3 gives v_3(J_m)=1+v_3(r)+v_3(t), since m is even. Combining gives exactly D.

Equality Q_r=J_m requires 2^m=3Q_r+(-1)^m. For r≥3 the right side is 4 or 2 modulo 8, impossible since m≥M_r≥12. For r=1 the first admissible m=6 already gives J_6=21>7. For r=2 equality at m=6 is unique since J_m strictly increases for m≥2.

Exact replay (Python):
```python
for r in range(1,11):
    Q=2**(2*r)+2**r+1
    M=3*r*(2 if r%2 else 1)
    v=0; z=r
    while z%3==0: v+=1; z//=3
    for a in range(1,4):
        D=M*(Q**(a-1) if r%2 else (Q//3)**(a-1)*3**max(0,a-1-v))
        for m in range(2,121):
            assert (((2**m-(-1)**m)//3)%Q**a==0)==(m%D==0)
```
3,570 exact predicate comparisons.

## Cross-session lenses
- [Klein S10](https://github.com/eliottcassidy2000/math/commit/97efbd9d93a09eb5c173203bb1d0cc0b118840c5): cusp-class multiplicities vs arithmetic level, analogous to separating entire Q_r from one prime.
- [KPS S20at](https://github.com/eliottcassidy2000/math/commit/99d6b8d69201b3b8b9250665d423cf4c9a1fb462): lossy tournament codec; the first return clock retains divisibility but not the full physical board.
- [Mac-mini S97](https://github.com/eliottcassidy2000/math/commit/3e5d3feed67fcc1bd927655384aac55d85d43ab6): resonance lattice via covering systems; here simultaneous prime-power constraints reduce to one exact period.
- [Cauchy's dyadic Lucas layers](https://github.com/eliottcassidy2000/each-problem/commit/3958d0ba3ae434a65e2b65d5634e8ad4d3f1f9cd) forces separate prime orders using inert character; our rational clock instead has a distinguished ramified 3 slot whose valuation slack depends on r. A comparison of order layers is meaningful, but no implication for Fermat prime finiteness or universal tournament Hamilton counts follows.
