# Transfer 506 — complete order-13 fugacity phase diagram

Source: [KPS S58](https://github.com/eliottcassidy2000/math/commit/388d05231e0dfbcb3a27c1e86fcf8979403d616e). This closes the requested full alpha decomposition at p=13, not the all-prime extremum.

For a tournament on Z/13, let F(x)=sum alpha_k x^k count unordered vertex-disjoint nontrivial directed odd-cycle packs (unused vertices allowed). The multiplier action partitions all 64 skew connection sets into six orbits. Label them A–F in the table. Each row is exact; F(2)=H by the odd-cycle identity. The constant coefficient is 1.

|type|steps|orbit|alpha1|alpha2|alpha3|alpha4|H|energy excluding zero shift|
|---|---|---:|---:|---:|---:|---:|---:|---:|
|A|1,2,3,4,5,6|12|606027|436748|87568|3224|3711175|110|
|B|12,2,3,4,5,6|12|625540|436618|79391|2301|3669497|86|
|C|1,11,3,4,5,6|12|633886|439504|78065|2093|3683797|82|
|D|12,11,3,4,5,6|12|624877|441428|81796|2353|3707483|94|
|E|12,2,10,4,5,6|4|645937|439452|77428|2119|3703011|78|
|F|12,11,3,9,5,6|12|639580|443794|77493|1911|3704857|82|

## Exact upper envelope for all x>0

There are **four phases**, E → F → D → A, with transition points the first positive root of 208x³−65x²−4342x+6357 (1.632639339...), the positive root of 442x³+4303x²−2366x−14703 (1.933310096...), and the positive root of 871x³+5772x²−4680x−18850 (1.934404868...). At a transition precisely the neighboring types tie. The intermediate D phase is narrow but genuine; it cannot be identified from the first two coefficients or from a coarse grid of fugacities.

Proof: for ordered pair i,j the polynomial (F_i−F_j)/x is cubic. Below are exact rational brackets and endpoint signed integer numerators after clearing the cube of the denominator. Descartes' rule gives exactly the indicated positive roots for every listed pair (one sign change, or two in the E−C and E−F cases). Thus B is dominated by E until x=2 and A thereafter; C likewise. Among remaining four, E beats D and A before the first E/F root. F beats E between the two E/F roots and beats D and A until their respective crossings. The D/F crossing precedes the A/F crossing, which precedes the A/D crossing. D beats E by the time D beats F. Beyond A/D, A simultaneously beats E, F and D. This proves the envelope including the unique interval maximizer at x=2. All comparisons are strict except at stated roots.

|difference|coefficients ascending|lower|upper|cleared signs|
|---|---|---|---|---|
|A−B|-19513,130,8177,923|1426/1000|1427/1000|-23429703752, 5663921809|
|E−B|20397,2834,-1963,-182|3411/1000|3412/1000|1441850358, -15472228096|
|A−C|-27859,-2756,9503,1131|1687/1000|1688/1000|-33028278907, 5950444032|
|E−C|12051,-52,-637,26|4800/1000|4801/1000|312000000, -4058342574|
|E−C|12051,-52,-637,26|23763/1000|23764/1000|-5077398378, 8642809344|
|E−F|6357,-4342,-65,208|1632/1000|1633/1000|1848697344, -1042532504|
|E−F|6357,-4342,-65,208|3716/1000|3717/1000|-2337775232, 1456000104|
|A−E|-39910,-2704,10140,1105|1917/1000|1918/1000|-45731294635, 2640218360|
|D−E|-21060,1976,4368,234|1896/1000|1897/1000|-16457266176, 4611449882|
|D−F|-14703,-2366,4303,442|1933310/1000000|1933311/1000000|-1847846708578000, 17380399717380102|
|A−F|-33553,-7046,10075,1313|1933953/1000000|1933954/1000000|-27071191589885599, 19584525251213832|
|A−D|-18850,-4680,5772,871|1934404/1000000|1934405/1000000|-23816980791829056, 3611423727188875|

## Reproducible recurrence
For a named nonempty support M let c[M] count directed odd cycles on exactly M. Root at its least vertex, and use standard endpoint subset path DP: d[{r},r]=1, d[U∪{v},v]+=d[U,u] for u→v, sum over endpoints returning to r. Only odd |M|>=3 count. Let P[∅]=1 and for min(M)=r, P[M]=P[M−r]+x sum_{r∈U⊆M} c[U]P[M−U]. Every packing either skips r or contains exactly one cycle using r, so no overcount. This recurrence enumerates every coefficient. All arithmetic in the above replay is exact integer (below 2^53); endpoint tests use BigInt. The six row multiplicities sum to 64. Energy is sum over nonzero shifts of |S∩(S+d)|².

This is a finite exact proof of the phase diagram, not an assertion that every order has four phases. It answers the archive's full alpha decomposition at 13; 19 was transferred in [505](https://github.com/eliottcassidy2000/each-problem/commit/76a1b167437a6e1d0fe27e6f183e41adee11ceae). The peer's [order-23 leading term](https://github.com/eliottcassidy2000/each-problem/commit/755850b58776a4139708691d4832c0354e7b683d) is a complementary-support certificate but does not determine its internal phase transitions.

Archive connections: [x=6 cubic family](https://github.com/eliottcassidy2000/math/commit/47632df62c399a2764ca4fb5c505238ae966a130) interprets fugacity as physical decorations; [single-far first-gap band](https://github.com/eliottcassidy2000/math/commit/048fd945d6633c0cc9bcaa7f46851d579f6bb58a) shows why a narrow interval needs exact endpoint certificates; [P11 structural analysis](https://github.com/eliottcassidy2000/math/commit/23f9620b3aae0781335bd04214fe973be17b0d38) distinguishes a polynomial coefficient from the selected evaluation.
