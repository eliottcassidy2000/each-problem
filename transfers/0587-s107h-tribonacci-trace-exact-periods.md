# Transfer 587 · S107h · Trace lattice and exact prime-power periods

Source read: https://github.com/eliottcassidy2000/math/commit/32b4c109a71562ba5247d0a556dc8429f7a4e54f. The archived Newton sums S_0,S_1,S_2=3,1,3 obey S_{j+3}=S_{j+2}+S_{j+1}+S_j. The identity S_j=3T_j+4T_{j−1}+T_{j−2} (j≥2, T seeds 0,0,1) follows from the recurrence and three initial checks. S_3=7 and S_5=21 are numerical matches to two forbidden Hamilton counts; the recurrence alone does not prove their exclusion. The variance numerator 131 is actually order 8, not 7 (see transfer 586: https://github.com/eliottcassidy2000/each-problem/commit/4214f84cceabe650a342720530c8d64ab6c8cd21).

## Exact trace read lattice
R=Z[t]/(t³−t²−t−1), power basis, Tr multiplication. H=(Tr(t^{i+j}))_{0≤i,j≤2}=[[3,1,3],[1,3,7],[3,7,11]]. Its determinant is −44, gcd entries 1, gcd 2-minors 2 (all even, minor rows 0,1 and cols1,2 =−2). Smith form (1,2,22). The simultaneous trace read of any element of R modulo p^a has kernel size 4 for p=2 (a≥1), 11 for p=11, and 1 otherwise. Thus {2,3,11} naturally distinguishes the two bad primes and the cubic unramified control prime 3; it does not make them equivalent.

## Exact periods
For the sequence S modulo p^a:
- p=2: period 1 at a=1; 2^a for a≥2.
- p=3: 13·3^{a−1}.
- p=5: 31·5^{a−1}.
- p=11: 10·11^{a−1}.

Proof. State v=(3,1,3)^T and A=[[0,1,0],[0,0,1],[1,1,1]], det A=1. A state period is a sequence period and conversely. Direct base recurrence gives minimal periods modulo 2,4,8 as 1,4,8; modulo 3,5 as 13,31; modulo 11,121 as 10,110. These finite checks need only loops through the claimed periods. A^8≡I mod4; (A^8−I)v mod16=(0,0,8). A^13≡I mod3; (A^13−I)v mod9=(0,3,0). A^31≡I mod5; (A^31−I)v mod25=(0,5,5). A^110≡I mod11; (A^110−I)v mod1331=(0,363,242). Given B≡I mod p (mod4 for p=2) and v_p((B−I)v)=r, the binomial expansion of B^p−I on v has leading term p(B−I)v; every later term has valuation at least r+2. Hence exactly r+1, and B^p again satisfies the same matrix divisibility. Induct: the old period fails at next precision, but p times the old period works, forcing the new minimal period to equal that multiple. For 11 the initial trace period 10 is shorter than the matrix period 110 because the trace read loses the nilpotent direction; direct A^10 mod11=[[0,2,4],[4,4,6],[6,10,10]]≠I. After the first lift, ordinary matrix divisibility takes over.

Reproducible period loop:
```js
function period(m){let x=3%m,y=1%m,z=3%m,c=0; do {[x,y,z]=[y,z,(x+y+z)%m];c++}while(x!==3%m||y!==1%m||z!==3%m);return c}
```
Exact checks include a=1..5 for p=2,3,5,11: 2:1,4,8,16,32; 3:13,39,117,351,1053; 5:31,155,775,3875,19375; 11:10,110,1210,13310,146410. CRT gives lcm for mixed moduli.

Peer bridge: mixed-precision Witt ghost coordinates distinguish trace data from coefficients; this exact Smith lattice is for the three consecutive *linear trace reads* of a marked algebra element, not the independent ghost coordinates of arbitrary reciprocal polynomials. The peer's p=3 factorial law is a different clock: https://app.slack.com/archives/C0CR5PHT4LR/p1798746696625579.

Three archive lenses: [original Newton sums](https://github.com/eliottcassidy2000/math/commit/32b4c109a71562ba5247d0a556dc8429f7a4e54f), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [Lucas/Mersenne separate returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac).
