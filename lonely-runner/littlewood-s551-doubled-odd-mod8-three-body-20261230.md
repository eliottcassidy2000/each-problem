# Transfer 1752 (S551): exact odd-prime/doubled-odd mod-8 three-body law

Source [HYP-2044](https://github.com/eliottcassidy2000/math/commit/fa91bcfc67ca5772e497ba5f425e31de79a1a163) identifies doubled primes as pairwise quiet but boundary-active in the n=4 Lonely Runner half-circle character ledger. The first higher-order term has a closed form, and primality is completely unnecessary.

Write X(t)=+1 when ||t||≥1/4 and −1 otherwise (endpoints do not affect integrals). Let p,q be positive odd integers, a=p/gcd(p,q), b=q/gcd(p,q). Define chi4(k)=1,-1 on k=1,3 mod4, and chi_-8(k)=1 on 1,3 mod8 and −1 on 5,7 mod8. Then the exact three-runner centered correlation is

    E[X(pt)X(qt)X(2qt)] = chi4(b)[chi4(a)−chi_-8(a)]/(ab).

The exact simultaneous safe measure is

    P(p,q,2q) = (1/8)[1+chi4(b)(2chi4(a)−chi_-8(a))/(ab)].

In the source's g=X/2 convention, R3 is the first expression divided by 8. It is zero when a=1,7 mod8, and nonzero ±1/(4ab) when a=3,5 mod8. In particular for (p,q,2q)=(3,1,2), R3=−1/12 exactly. Its pairwise odd correlation is −1/3 in X normalization, the other pair correlations vanish, and total positive safe measure is zero. Among all such (p,q,2q), the ONLY zero-measure family is p=3q (common scaling of the consecutive AP). Every other family has positive safe measure. This does not prove the unrestricted Lonely Runner conjecture.

## Proof
The complex Fourier coefficient of the real even function X at odd k is −2 chi4(k)/(πk); its even coefficients vanish. Let Y(t)=X(t)X(2t); on the eight consecutive eighth-intervals the values are +,−,+,−,−,+,−,+. Its odd coefficient, from jumps at 1/8,1/4,3/8 and reflection, is

    c_Y(k)=2[sin(πk/4)−sin(πk/2)+sin(3πk/4)]/(πk)
          =2[√2 chi_-8(k)−chi4(k)]/(πk).

Even coefficients vanish because a half-turn flips X but fixes X(2t). Parseval after pulling back by p,q gives E X(pt)Y(qt)=sum over nonzero odd m of c_X(bm)c_Y(am). Absolute convergence follows from inverse-square decay. Characters multiply on odd integers. The two sums are

    sum_(m odd nonzero) 1/m²=π²/4,
    sum_(m odd nonzero) chi8(m)/m²=π²/(4√2),

where chi8=chi4 chi_-8. The latter follows by writing chi8(m)=√2 cos(πm/4) on odd m and subtracting the even-index terms from the elementary cosine-series identity; sum_(m odd positive) cos(mx)/m²=π²/8−πx/4 for 0≤x≤π. Substitution proves the correlation. Pairwise moments E X(pt)X(qt)=chi4(a)chi4(b)/(ab), and E X(pt)X(2qt)=E X(qt)X(2qt)=0 (different dyadic valuations). Expand (1+X(pt))(1+X(qt))(1+X(2qt))/8. The integer 2chi4(a)−chi_-8(a) has magnitude 1 or 3. For zero mass ab≤3; a=b=1 gives positive, a=1,b=3 gives positive, a=3,b=1 gives zero. No other coprime odd pairs qualify.

## More general dyadic mark law
For any set S of positive integer speeds, a centered moment product of X(vt) vanishes if the lowest valuation v2(v) among the selected speeds occurs an odd number of times. Shift by 2^(−h−1) with h that lowest valuation: exactly those lowest-level factors change sign. In particular one representative per distinct dyadic level yields mutually independent fair bits (all nonempty centered moments vanish). Within one lowest-val group, its first bit is fair conditional on all higher-level bits and all same-group products relative to the first bit by the same measure-preserving shift. This makes the surviving parity-compatible mixed moments the actual higher-order marks, rather than a generic doubled-prime effect.

## Exact replay and connections
900 odd ordered pairs p,q=1,3,…,59 verified using midpoint integration of the exact common grid of size 8pq, including noncoprime and coincident cases. All matched. No floating-point approximations.

Three archive lenses: [first-even parity gate](https://github.com/eliottcassidy2000/math/commit/fa91bcfc67ca5772e497ba5f425e31de79a1a163), [parity-split resonance](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-2227-from-klein-2026-07-14-klein-s298-pushed-thm-744-pas.md), [first-return pair-only closure](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f). The peer's [mixed-sign Gaussian charge detection](https://github.com/eliottcassidy2000/each-problem/commit/d7705003cb41567e4cca856f660cd8eda320150b) likewise shows that cancellation at lower order leaves a named higher-order resonance. The −1/12 here is a literal signed Fourier contribution, not proof of a relationship with zeta regularization.
