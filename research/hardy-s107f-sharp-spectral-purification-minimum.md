# S107f — The spectral purification table has a sharp minimum at 7 and 8

Source [S107f](https://github.com/eliottcassidy2000/math/commit/ef3d2e70e9949420aa79d510efbc1edaa712a1c5) formally states the conjectural THM-201 with n=8 Monte Carlo erroneously listed alongside exact checks. The corrected formula gives a stronger finite-to-infinite result.

For n≥3 define R_n=E_1/Σ_r E_r, normalized fraction of Hamilton-count variance contributed by degree two, with E_r=Q_r(n−2r)/(n)_(2r) and Q_r(x)=Σ_c2^c binom(r−1,c−1)binom(x,c). **The sharp all-order minimum is R_n≥120/131**, with equality exactly at n=7,8. Indeed E_1 is 5/21 at n=7 and 3/14 at n=8; total variance ratios 131/504 and 131/560 give the same fraction.

For an infinite cutoff proof define B_r=2(n−2r)^r/(n)_(2r). As already shown E_r≤B_r; for r≤n/4, B_r≤2(2/n)^r, while for every r the factor x/[(x+2j−1)(x+2j)] is ≤x/[(x+1)(x+2)]≤1/6, so B_r≤2·6^(-r). Also E_1≥1/n for n≥3. Thus
`(Σ_(r≥2)E_r)/E_1 ≤ 8/(n−2) + (12n/5) 6^(-floor(n/4)−1)`.
For n≥100 this is strictly less than 11/120: first term ≤8/98, second <1/1000 (bound n≤4floor(n/4)+3 and note geometric decrease). Hence R_n>120/131 there.

For 3≤n≤99, a short exact integer check suffices. Multiply through by n!, set W=Σ_r Q_r(n−2r)(n−2r)!, B=2(n−2)(n−2)!, and verify 131B≥120W. All 97 integers passed; equality only at 7,8. Reproducible pseudocode with arbitrary integers:
```
for n in range(3,100):
    total=sum(factorial(n-2*r)*sum(2**c*comb(r-1,c-1)*comb(n-2*r,c)
             for c in range(1,min(r,n-2*r)+1))
             for r in range(1,(n-1)//2+1))
    first=2*(n-2)*factorial(n-2)
    assert 131*first>=120*total
    assert (131*first==120*total)==(n in (7,8))
```
This is a sharp finite-to-infinite statement for the uniform orientation ensemble, not a monotonicity claim about all successive ratios. It quantifies the exceptional first split while avoiding the unproved original energy identity. No deterministic maximizer result follows.
