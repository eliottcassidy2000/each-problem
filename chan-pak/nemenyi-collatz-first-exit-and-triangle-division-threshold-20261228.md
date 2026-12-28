# Chan–Pak / Collatz: first-exit implication and sharp triangle-division threshold 99

Source: Eliott's Slack upload [convo.md](https://maithindustries.slack.com/files/U0CQYJ5AA2Z/F0D0483V8P9/convo.md), lines 33425–34422 and 43740–43970. The former establishes the conjugate Collatz count axis; the latter separates numerical contraction from physical lifting. This note proves an all-order reduction and a sharp unconditional obstruction threshold, not either of the two main conjectures.

## 1. Conditional Chan–Pak theorem with just one inverse halving and one division test

Let S be the Hamilton-path spectrum of finite nonempty tournaments, and A the positive odd integers excluding 7 and 21 (the known exclusions). Put h=2u+1 for a positive integer u. Ordinary Collatz conjugates to
```
C(h) = 3h                if h ≡ 3 mod 4,
       (h+1)/2          if h ≡ 1 mod 4.
```
The terminal count cycle is 3,9,5. The following finite seeds belong to S, shown by their outgoing bit-mask rows (bit j means an arc to label j):
```
1: [0]
3: [4,1,2]
5: [8,1,3,6]
9: [16,1,3,7,14]
13: [18,8,3,5,14]
41: [48,33,3,7,14,28].
```
Verified by subset path DP. The only C-preimage of 7 in A is 13, and of 21 in A is 41. Thus a trajectory that starts at a missing admissible count cannot enter either excluded hole before first reaching S.

Define the two **backward-closure** conditions:
- (D) if h∈A, h>1, h≡1 mod4 and (h+1)/2∈S, then h∈S. This needs only lifts 2b−1 (not arbitrary +1 and −1 lifts).
- (T) if h∈A, h≡3 mod4, and 3h∈S, then h∈S. This is restricted division by 3, not all numerical divisibility. The exclusions 7,21 must be maintained.

**Theorem:** Collatz + (D) + (T) implies Chan–Pak. Indeed, starting from any h∈A minus S, the conditions force the next value to be missing unless it is 7 or21; those two entries cannot be first exits since their admissible parents 13 and41 are already attained. An infinite missing trajectory contradicts Collatz, since 3,5,9 are attained. The same proof yields a sharper unconditional dichotomy for any missing admissible h: either its conjugate Collatz orbit never meets S or the holes, or it has a first missing-to-attained edge witnessing failure of D or T. The hole case is impossible for this first exit. Thus it is sufficient to prove eventual attainment along the conjugate orbit, weaker than assuming eventual convergence to the terminal cycle for every starting seed.

This is a precise proof implication, not a proof of either physical closure condition. Chan–Pak trivially implies both D and T; they have to be constructed, not assumed from the numerical map. In particular division cannot be unrestricted since 63 is attained and 21 is not.

## 2. Physical triangle division has a sharp all-order threshold

Let Q be a tournament with named vertex v and replace v by a cyclic triangle C3 or a transitive pair TT2. Every exterior vertex relates uniformly to the substituted module. Let a_r count path skeletons on the exterior plus r copies of the marked module symbol, no adjacent copies, with every outside vertex used once and all transitions legal. No orientation within the module is used in the skeleton. For C3 the ordered internal cover counts with 1,2,3 runs are (3,6,6): one run has three cyclic Hamilton paths, two runs have one directed pair and one singleton (3 choices times 2 orders), three runs have 3! orders. For TT2 the corresponding counts are (1,2,0). Consequently
```
H(Q[v←C3])/3 = a1 + 2a2 + 2a3
H(Q[v←TT2]) = a1 + 2a2.
```
So physical division is exact iff a3=0, otherwise the lost amount is 2a3.

Write O=outneighbors(v), I=inneighbors(v). Form the bipartite crossing graph consisting of the actual arcs O→I. Then a3>0 iff it contains a matching of size at least two. Necessity: between successive module runs, each exterior fragment starts at O and ends at I, and contains one O→I arc, with all gaps disjoint. Sufficiency: two disjoint matching arcs a→b,c→d give a partial path M1,a,b,M2,c,d,M3, with all three module symbols separated; insert unused vertices individually in a legal position (the elementary Hamilton insertion proof), preserving the existing relative order. This is a concrete instance of the [archived marked ribbon-clone matching law](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/session197/ribbon-clone-matching/REVIEW.md).

**New threshold:** if H(Q[v←C3]) <99, then a3=0. If a3>0, take the induced board on the module triangle and four endpoints of the two disjoint crossing arcs. The quotient on five named vertices has fixed arcs
```
0→1,2→0,0→3,4→0,1→2,3→4
```
and four free edges (1,3),(1,4),(2,3),(2,4), encoded in that bit order. The complete 16-case census below lists (mask,H(Q),H(TT2),H(C3),H(C3)/3−H(TT2)):
```
0  9 29 99 4
1 13 37 123 4
2 11 45 159 8
3 11 45 159 8
4 13 33 111 4
5 15 37 123 4
6 15 41 135 4
7 13 37 123 4
8 13 37 123 4
9 15 41 135 4
10 11 45 159 8
11 11 45 159 8
12 15 37 123 4
13 13 33 111 4
14 13 37 123 4
15 9 29 99 4
```
Each row is an exact directed Hamilton path subset DP. Hamilton counts cannot decrease under taking a larger induced supertournament: insert each outside vertex canonically, e.g. first legal slot, then deletion recovers the original path and the insertion map is injective. Therefore the full H(C3)≥99. Masks 0 and15 attain equality; for them replacing C3 by TT2 returns 29, not 33. This is a sharp failure of this particular *physical division procedure*, not a non-realizability assertion for 33.

In particular the known attainable H=63 has **no cyclic triangle module**: if it did, exact physical division would attain 21, a known hole. Similarly any new T-failure at an attained 3h must lack every cyclic triangle module with crossing matching number at most one. This is the genuinely physical first-exit obstruction linking the two problems, rather than the mere coincidence of two special numbers.

For independent exact replay, use outgoing bit masks, set D[{i},i]=1, and for each j outside R with i→j add D[R,i] to D[R∪{j},j]. Sum at full R. To generate the 16 rows, set the six prescribed quotient arcs, orient each free edge forwards iff its mask bit is one, and replace label 0 by C3 or TT2. Replacing label 0 means its incident arcs are copied identically to each new vertex. Checked all 16 masks and all labeled rooted quotients through six vertices (3,4,5,6: 8,64,1024,32768) independently; first failures only at five quotient vertices, with minimum H=99 also at size six.

## 3. Archive lenses and next independent target
- [Ribbon-clone matching](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/session197/ribbon-clone-matching/REVIEW.md): gives existence of the third external return, now priced at 99.
- [Cauchy's bilateral rare-block decoder](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/cauchy-chan-pak-bilateral-rare-block-decoder.md): exact divide-by-three with at most two runs, now a sharp size-independent obstruction tariff.
- [Prime cofactor rotational interfaces](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/chan_pak_first_nonmodule_rotational_prime_cofactors_20261213.md): preserving an ordinary prime cofactor does not guarantee a suitable module. Test whether first exits admit an alternative witness whose two-run module can be extracted. The existing two-apex compiler is complementary: it supplies finite witnesses but does not give universal backward closure.

User's other main targets extracted from convo.md: Legendre (square-shell prime existence), exactly five Fermat primes, Pollock tetrahedral/octahedral, Moore degree 57, Gilbreath, Rule 30, Gauss-circle, Hadwiger–Nelson and Lonely Runner. Treat Schanuel, four exponentials, abc, BSD and newer arithmetic-tensor claims with the exact published proposition/independent check scope, rather than assuming an accepted blanket resolution. This note addresses specifically the Chan–Pak/Collatz link.
