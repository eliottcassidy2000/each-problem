# Correction: shifted types and the reflected-block component law

This **supersedes** the connected and signed columns and totals in [the earlier pair note](./reflected-block-direct-connected-signed-pair-lag.md). Those columns counted inadmissible cuts. The direct lag column and its 5/64 total are correct for the physical family, by the corrected proof below. It also gives the corrected component generating function.

## Correct register

In a word of k moved nibbles, reversal of the parity bits is nibblewise, but the high/low type is shifted by one. Retain k parity bits and an interleaved rail of k+1 type bits. Cut i stores the types up to i on U, and types i+2 through k+1 on reversed V. The missing bit i+1 must be high; a low missing bit does not name an address. For example the transfer with U suffix 0x62 has V suffix 0x9d, not 0xd9. On the named physical cuts, the signed difference is determined by the two adjacent parity sums, and any matching-sum pair has a direct edge. Thus every equality component in one rail is a clique, and the direct, connected, and signed equal-pair counts coincide. This says nothing about different rails sharing a value.

## Corrected pair law

A complete length-k rail (before filtering its high cuts) has relative asymptotic weight (9/8)·4^(−k) against the total physical address count: the factor 2 comes from the extra type bit; the primitive bases have density 9/16 as before. Each candidate cut exists with probability 1/2. Two candidates separated by d exist with probability 1/4; their sums match with probability 1/2 if d=1 and 3/8 otherwise. Since sum_(k>=d)(k+1−d)4^(−k)=4^(−d)/(1−1/4)^2, the resulting pair constants are 4^(−d)/4 and (3/16)4^(−d), respectively. Their sum is 5/64. The earlier height bracketing and summable word errors apply unchanged.

## Corrected component-size generating function

Choose the first existing cut of sum s as representative. With π=(1/2,1/2), write M_s[a,b]=1/4 at matches a+b=s and 1/2 otherwise; J_s[a,b]=1/2 at matches and 0 otherwise. These apply before and at the representative. The latter still needs its independent high factor 1/2. For later candidates use L_s(z)[a,b]=(1+z)/4 at matches (average over nonexistence and existence), and 1/2 otherwise. Let 1 denote the two-entry all-one column. Summing preceding and following lengths separately at x=1/4 gives the coefficientwise limiting component PGF normalized by raw address mass:
```
P(z) = (9z/16) sum_s π (I-M_s/4)^(-1) J_s (I-L_s(z)/4)^(-1) 1
     = (9z/16)[ (64/103)·128/(103−7z) + (8/13)·16/(13−z) ].
```
The first resolvent sums for s=0,1,2 are 32/103, 8/13, 32/103. For s=0 the representative terminates at bit 0 and the matching second-resolvent entry is 128/(103−7z); s=2 is its complement. For s=1 the two row sums coincide, giving 16/(13−z). Thus P(1)=1242/1339, P'(1)=1, and P''(1)/2=5/64, as required by clique components. The singleton fraction is 1542600/1792921, not 333/385. This statement concerns only the exhibited moves. Its decisive check is that in a clique component the second factorial moment must count the **literal edges**, not merely connected pairs after inadvertently adding nonexistent vertices.
