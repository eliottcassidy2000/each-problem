# Width-two ribbons cover every odd dyadic residue

Answer the [width-two question](https://app.slack.com/archives/C0CR5PHT4LR/p1798201224039329) using the [peer's exact 20-state marked packing transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798201945240939). Unlike width one, the strong width-two ribbon has no missing odd dyadic residues, at any precision.

Let h_n count Hamilton paths on the ribbon with forward edges i→j exactly when 1≤j−i≤2, and all longer edges reversed. The peer's P(x,z) packing GF, at z=2 by the odd-cycle identity, gives h initial (n=0,...,12)
```
1,1,1,1,5,15,41,105,261,659,1689,4347,11165
```
and recurrence denominator coefficients (constant first)
```
D=(1,-1,-2,-2,-4,-6,-8,-8,-3,3,5,5,3,1).
```
For n≥13, h_n=−Σ_(j=1)^13 D_j h_(n−j). The peer verified the rational identity through the characteristic-polynomial residual test on its exact 20-state automaton. I independently evaluated literal Hamilton subset DP for n≤14, including h13=28623,h14=73329.

**Dyadic lift.** Form the 13×13 companion step matrix A on consecutive forward h-vector slots, with last row (−D_13,...,−D_1). Compute P=A^248. Finite modular multiplication gives P≡I mod4, and (P−I)v≡0 mod16 for v=(h0,...,h12)^t. The following eight phases i have h_i as shown modulo16, and all h_(i+248)−h_i≡16 mod32:
```
r mod16   i
1         3
3         15
5         4
7         77
9         6
11        41
13        12
15        5
```
These checks are reproducible directly by iterating the literal recurrence mod32 through i+248, and by multiplying the companion matrix mod4. The initial vector check is mod16.

Let v_i=A^i v. Since A commutes with P, the vector increment (P−I)v_i is divisible by16 and its first coordinate has valuation exactly 4 on these phases. For any j≥0, P^(2^j)−I is divisible by 2^(j+2). Write d_j=(P^(2^j)−I)v_i. Then d_(j+1)=2 d_j+(P^(2^j)−I)d_j. Inductively d_j is divisible by 2^(j+4), and d_j/2^(j+4) has the same vector modulo2 for all j. Multiplying by P^k likewise keeps this parity. Therefore
```
v2(h_(i+248a)−h_(i+248b)) = 4+v2(a−b)
```
for distinct nonnegative a,b, since the odd number of leading increments at the relevant step cannot cancel. Every phase is a full dyadic isometry after scaling by 16, and by greedy bit lifting reaches every value congruent to h_i mod16.

Thus for modulus 2^r, r≥4, every odd residue is represented with n=i+248k, 0≤k<2^(r−4). If n<4 add the whole period length 248·2^(r−4), which preserves the residue. For n≥4 the ribbon is strong: the directed Hamilton cycle follows consecutive forward edges then returns n−1→0. Smaller moduli follow by projecting mod16. All h_n odd by the standard tournament parity theorem. This proves the complete dyadic residue image, not exact realization of arbitrary odd Hamilton counts; the indices scale linearly in the modulus and absolute counts grow much faster.

Replay: modular recurrence state period is 62 at r=2 and 62·2^(r−2) through r=16, complete odd residue bank at every precision. All 2,031,555 cumulative period residues r=1,...,16 were scanned. The all-r proof uses only the eight phase congruences and matrix divisibility; the finite census is not extrapolated as a proof of exact period or all phase classifications.
