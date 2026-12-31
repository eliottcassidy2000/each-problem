# Ten-pair anti-map centralizer rung n=20,21

Extends the peer m=9 audit https://github.com/eliottcassidy2000/each-problem/commit/5f1a1051b2fd67a8cb45ff0c79124144fa4e5f98 and independent m=9 derivation 4d441ef786b54f81ba6c2b5c784c8e57133dfffa. Work with decorated winner-tournament charts on m=10 pairs, binary graph and optional vertex color eps in {0,1}. As before a subgroup H fixes 4^u 2^(eps o) charts and its subgroup mark sum is F_H=4^u 2^(eps o)/|N(H)|. The odd group orbit partitions on ten symbols leave only 9+1,7+3,7+1+1+1,5+5,5+3+1+1,5+1^5,3+3+3+1,3+3+1^4,3+1^7 or trivial. We give actual stabilizer counts, not a full tournament enumeration.

## Large orbit charts
9+1: the transitive degree-nine subgroup types are regular C3², C9, and W81, with counts 4,40,4 at eps=0 on nine sites (each multiplied by 2^eps). Adding one fixed site contributes two uniform cross bits and one optional color:
N_(C3² trans9)=16*4^eps, N_C9=160*4^eps, N_W81=16*4^eps.

7+3: the projection on the seven-orbit contains order7, which acts trivially on the three-orbit. Thus all cross data are uniform in seven-coordinate, and transitivity on three forces uniformity there too. Although Goursat allows a diagonal quotient relation when the seven-site group is F21=C7 semidirect C3, it cannot be a FULL stabilizer: the uniform cross chart admits the independent three rotations. Consequently the full group is C21 or F21×C3 (order63). Seven-site decorated quotient counts for C7,F21 are 10*2^eps, 2*2^eps; three-site count is 2*2^eps, two cross bits give factor4. Thus N_C21=80*4^eps, N_63=16*4^eps.

7+1+1+1: expose the three singleton sites as a colored three-board, with each site carrying its two cross bits to the 7-block and optional color. There are 4^3*(4*2^eps)^3=4096*8^eps labeled such charts. Exactly 16*2^eps are fixed by a 3-cycle (two cyclic winner orientations, two constant graphs, identical external colors). Their quotient stabilizer is C3; they are exactly the previously counted 7+3 cases. The remaining asymmetric singleton charts have orbit size6 and hence count A_eps=(4096*8^eps−16*2^eps)/6. So N_C7=10*2^eps*A_eps and N_F21=2*2^eps*A_eps.

5+5: the only large group is independent C5², requiring uniform cross bits. Fix the source/sink orientation between the two orbits to eliminate exchanging their names. Each five-block contributes four internal graph options and optional color; cross graph one bit. N_C25=32*4^eps (notation C25 in the count below means C5², NOT cyclic C25). Synchronized nonuniform cross actions can have order5, counted via the order mass.

5+3+1+1: independent coprime factors give C15. Four internal graph options in the five-block, two in three-block, 12 cross bits between four orbits, optional four colors. Quotient by exchanging fixed singleton labels freely (their tournament edge cannot be fixed). N_C15=16384*16^eps.

## Three-power marks

For independent three-triple subgroup V=C3³ (one fixed site), u=9,o=4 and normalizer1296. Only larger actual stabilizer containing it is W81, once.
N27=27(4^9 2^(4eps)/1296−N_W81/81).

For coupled two triples plus independent third Hcorr=C3² (support9, one fixed, relation on two coordinates), u=11,o=4 and normalizer216. Six such subgroups occur in V and in W81. Seven also occur in F21×C3: its seven Sylow3 subgroups on the 7-orbit each rotate two triples with one fixed, together with the independent 3-orbit. Support-three plane relations still force the entire independent base because all pair projections are full. Thus
N9_corr=9(4^11 2^(4eps)/216−6N27/27−6N_W81/81−7N_63/63).

For Hdis=C3² on two separate triple orbits and four fixed sites, u=17,o=6, normalizer6²·2·4!=1728. Three such subgroups in V, three in W81; none in F21×C3 because all its order-nine subgroups move nine sites. Hence
N9_dis=9(4^17 2^(6eps)/1728−3N27/27−3N_W81/81).

Rank-one C3 and C5 classes are pooled, determined by order masses. These cases exhaust possible orders and actual stabilizer types, using the m9 degree-nine classification and the orbit-size restrictions on the other factors. In particular the new diagonal relation in 7+3 does not create a new full centralizer: the prime-transitive factor erases that putative coupling. This is an exact example of a higher-order mark being forbidden by pairwise uniformity.

## Exact table and checks

Use peer's anti-map order masses Q_d=sum over odd partitions p of10 with lcm(p)=d of 2^[10+2sum_{i<j}gcd(p_i,p_j)+eps len(p)] / product_j (2j)^mult_j mult_j!. Count elements of each order in the groups: F21×C3 has 44 of order3, 6 of order7, 12 of order21; C21 cyclic has2,6,12 respectively; F21 has14,6,0; C5² has24 of order5. The remaining W81, C9, C3², C3³ and C15 counts as in the previous rung. Subtract all actual higher-order charges from Q3,Q5 to get N3,N5.

|n|N3|N5|N_C7|N_F21|N_C21|N_63|N_C5²|N_C15|N27|N9corr|N9dis|N9trans|N_C9|N_W81|all c>1|
|--|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
|20|28595128199184|35792448|6800|1360|80|16|32|16384|5456|163824|89473024|16|160|16|28595253658800|
|21|7320190141161536|2290587904|109120|21824|320|64|128|262144|87360|2621376|5726535680|64|640|64|7320198161388224|

BigInt rational inversion gives exact integer rows. All Q7,Q9,Q15,Q21 sums check independently: eps=0 values 131072/21,1024/9,131072/15,1024/21; eps=1 values 2097152/21,4096/9,2097152/15,4096/21. Q3 and Q5 are used for the two rank-one counts. These totals count classes with nontrivial centralizer in the earlier anti-chart convention. No claim on arbitrary graph orientations or proof of automorphism-tower halting encoding.

Archive bridges: orbit accounting 21a5c18c96e62b94a63816b4373a79c19db48418, small fixed prime axes 58bd143224ce0b6775f90081dc01476b27f8619f, hidden-cycle lift bb20cadff37ffcf466508ee2c082514169c63b05.
