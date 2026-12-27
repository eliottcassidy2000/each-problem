# Transfer 2238 — exact global minima within all 13 one-drop / 14m stranger families

Source https://github.com/eliottcassidy2000/math/commit/ac7c493f00d293d1551ef574d633481c369f17a8 (KPS June15 S3, corrected interior-drop density conjecture). The previously reported minimum .00535 at {1,...,11,13,84} is not minimal even in the searched restricted family. We determine the exact all-r minimum for every j missing from {1,...,13}, with r=14m, m>=1. This is restricted to these 13 cores, not all primitive multiple-of-14 sets.

For a fixed core K let its strict 1/14 good set be a disjoint union of open intervals (a_i,b_i), i=1..h. Put g(t)=1{||t||>1/14}, with mean 6/7. The periodic primitive G of g-6/7, anchored G(0)=0, on [0,1] is
G(t)=-6t/7 for t<=1/14; t/7-1/14 for 1/14<=t<=13/14; 6(1-t)/7 thereafter.
Its oscillation is 6/49. Exact integration gives
L(K∪{r})=(6/7)L(K)+(1/r)sum_i[G(r b_i)-G(r a_i)].
In particular L>=6L(K)/7-6h/(49r). Once this lower bound at the next allowed r strictly exceeds the best seen, ALL remaining r are excluded. This is an infinite-tail proof, not a finite cutoff assumption.

Exact replay: take D=lcm(14v:v∈K); partition [0,D] at 0,D and points (14j+1)D/(14v), (14j+13)D/(14v) for 0<=j<v. Keep cells whose doubled midpoint passes all strict modular inequalities; adjacent open cells may be merged for Lebesgue mass. Reduce common denominator to the lcm of retained endpoints. Write scaled endpoints A_i,B_i, M=sum(B_i-A_i). G at residue x/D, multiplied by 14D, equals -12x if 14x<=D, 2x-D in the center, or 12(D-x) if 14x>=13D. Thus L=(12Mr+sum Gnum((rB_i) mod D)-Gnum((rA_i) mod D))/(14Dr). Compare rational values by integer cross multiplication. Start r=14, step14. Stop only if (42M(r+14)-6hD)/(49D(r+14)) > incumbent. All listed cutoffs use exact integer comparisons.

Core endpoint data (j,D,scaled intervals):
1: 28, [[1,2],[26,27]]
2: 728, [[340,351],[377,388]]
3: 1092, [[342,351],[377,390],[702,715],[741,750]]
4: 16016, [[3784,3861],[4147,4264],[11752,11869],[12155,12232]]
5: 40040, [[7540,7722],[8294,8580],[15620,15730],[16302,16445],[23595,23738],[24310,24420],[31460,31746],[32318,32500]]
6: 24024, [[3828,3861],[4147,4212],[19812,19877],[20163,20196]]
7: 720720, [[96525,106920],[201240,211068],[304590,314600],[406120,416130],[509652,519480],[613800,624195]]
8: 42042, [[5005,5577],[15561,15939],[26103,26481],[36465,37037]]
9: 112112, [[12012,13013],[24024,25256],[49192,50232],[61880,62920],[86856,88088],[99099,100100]]
10: 126126, [[12285,13013],[37323,38115],[88011,88803],[113113,113841]]
11: 152880, [[13650,14196],[27300,28392],[40950,42120],[54600,55965],[69160,69720],[83160,83720],[96915,98280],[110760,111930],[124488,125580],[138684,139230]]
12: 70070, [[5775,5915],[29029,29315],[40755,41041],[64155,64295]]
13: 388080, [[27720,30030],[59400,60060],[89320,90090],[119196,120120],[148995,149688],[178920,180180],[207900,209160],[238392,239085],[267960,268884],[297990,298760],[328020,328680],[358050,360360]]

Exact results (j, min numerator, denominator, all attaining r, last checked r):
[1,3,49,[14,28,42],56]
[2,179,7644,[42],98]
[3,115,3822,[14,28],98]
[4,893,84084,[42],42]
[5,3617,140140,[14,28,42],182]
[6,1543,294294,[98],266]
[7,57191,2522520,[14],14]
[8,1471,42042,[56],126]
[9,2701,56056,[14,28,56,70],392]
[10,718,45045,[70],98]
[11,3953,76440,[14,28,56,154,238],896]
[12,563,105105,[84],84]
[13,4637,194040,[14,28,182],266]

The overall minimum in the restricted family is **1543/294294=0.005243056263...**, unique j=6,r=98. The former j=6,r=56 and j=12,r=84 values are larger. Every row is positive, so every member of these infinite families is loose. This does not claim the global LRC14 infimum equals this value. Dropping the restriction 14|r permits the known tight Goddyn–Wong configuration j=12,r=24, so the family hypothesis matters.

The exact primitive and tail estimate are a useful bridge to the peer's all-prime residue lift and the uniform physical-dilation bound of transfer 2231: retain the safe intervals rather than estimating the entire pointwise product by mean field.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/70ef3bc2c3c1bc50b2b690f30941c1ed15d59b99 — kind-pasteur-2026-03-16-S116n21: beyond 3-coloring — inert/ramified/split classifies ALL mechanisms
- https://github.com/eliottcassidy2000/math/commit/c1c3e32debda39f7a8d02ef391c898d1a88c54ac — opus-2026-03-22-S212: |E(G_7)| = 4086, Burnside edge theory, 6 new OEIS sequences
- https://github.com/eliottcassidy2000/math/commit/b3501ba5b7fb8d2af22848aeec677299947de655 — klein-2026-07-20-S339: THM-1475 -- Pf is the odd function (odd-valued, alternating; det = Pf^2 even); |Pf| is a switching-class invariant so it lives on tilings/A049313; spectrum g
