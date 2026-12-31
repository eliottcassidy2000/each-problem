# Nine-pair anti-map centralizers: full next rung n=18,19

Extends peer's exact n=16,17 theorem https://github.com/eliottcassidy2000/each-problem/commit/b31574912a08004d2f17d248512d6eef5e80d44a (actual proof read). Use its decorated winner-tournament chart on m=9 pairs, symmetric graph bits, and optional vertex color eps∈{0,1}. A subgroup H of odd order fixes 4^u 2^(eps o) charts, u=#unordered-pair orbits, o=#vertex orbits. If N_K counts full stabilizer classes of type K, the subgroup mark is F_H=4^u 2^(eps o)/|N_{S9}(H)|=sum_K b_H(K) N_K/|K|. We classify the new actual stabilizers; no full tournament enumeration.

## Transitive degree nine

Transitive winner tournaments on nine vertices are regular of score4. An order-5 element fixes four sites, an order-7 element fixes two; any fixed site sees their moved cycle uniformly, so its score is either ≥5 or ≤3, contradiction. Thus every transitive stabilizer is a 3-group (odd order and primes dividing 9! only 3,5,7). Conjugate into a Sylow3 group P=C3 wr C3 of order81, with three blocks of 3 points, base V=F3³ and top sigma a cyclic shift. Transitive H projects surjectively to top C3. Its intersection K with V is a nonzero shift-invariant subspace, hence one of K1=diagonal, K2=sum-zero, K3=V: over F3 the shift has a single Jordan block of length3. H=<K,v sigma>. Conjugating by V changes v by (I−sigma)V=K2, and simultaneous negation identifies nonzero sums. For dim K=1 we obtain regular C3² (sum v=0) and C9 (sum v!=0); dim K=2 gives order27 subgroups (exponent3 or9); dim K=3 gives P. All order27 groups have exactly two pair orbits (pairs within one triple block, pairs across two blocks): K2 projects surjectively to any two coordinates, and the top rotation moves block pairs transitively. P has the SAME two pair orbits. Hence the H-fixed decorated chart set is already P-fixed; no order27 transitive full stabilizer occurs.

P normalizer=324: its central diagonal C3 is characteristic as the center, so its three vertex orbits (the triple blocks) are preserved by the normalizer. In the block wreath S3 wr S3, all permutations are affine on each F3 coordinate; to normalize the top shift the signs (multipliers ±1) in the three blocks must be identical. Arbitrary three translations (27), common sign (2), and block permutation (6) give 324. P has one full fixed chart orbit count N81=81*4²*2^eps/324=4*2^eps. The regular C3² and C9 have four unordered pair orbits and normalizers 9*|GL2(F3)|=432 and 9*phi(9)=54. There are 3 regular C3² and 6 C9 subgroups inside P: choices v mod K1=9 possibilities, 3 sumzero, 6 nonzero. Thus
N_(C3² trans)=9(4^4*2^eps/432−3 N81/81)=4*2^eps;
N_(C9)=9(4^4*2^eps/54−6 N81/81)=40*2^eps.
Independent exact enumeration of all 9! conjugations of the five transitive subgroup representatives verified the normalizer sizes 432,54,324,162,324 and all 13 transitive subgroups inside P with multiplicities 3,6,1,2,1. No winner board census needed.

## Intransitive degree nine

Odd orbit partitions with possible nontrivial stabilizers are 7+1+1,5+3+1,5+1^4,3+3+3,3+3+1^3,3+1^6. The 7 and 5 orbit types are the earlier classifications. Thus N7=320*8^eps, N21=64*8^eps (seven-site internal chart count 10 or2 times 32 cross/ordered-singleton choices and color 4^eps). N15=512*8^eps (four choices for 5-site graph, two for 3-site graph, six cross bits among three orbits, optional three color bits). c=3,5 follow from order masses.

New rank-two/three intransitive 3-group types:
- V=C3³ independent three triple rotations, u=6,o=3, normalizer 6³*6=1296; one V subgroup inside P. N27_in=27(4^6*2^(3eps)/1296−N81/81).
- Hcorr=C3² with two synchronized triples and an independent third, support 9. Its pair orbits u=3 internal+3 synchronized cross+2 independent cross=8, o=3. Normalizer 3³ translations × 2² sign choices (synchronized signs coincide) ×2 exchange of synchronized orbits =216. The other possible rank-two plane surjecting to all three coordinates has a relation involving ALL THREE coordinates; it induces all independent two-block projections, hence fixes exactly the same charts as V and cannot be a full stabilizer. Six Hcorr subgroups in V and six in P (choose two of three coordinates and one of two synchronizations). Thus N9_corr=9(4^8*2^(3eps)/216−6N27_in/27−6N81/81).
- Hdis=C3² independent two triple rotations and three fixed sites, u=2 internal+1 cross+6 triple-singleton+3 singleton-pair=12,o=5, normalizer 6²*2*3!=432. Three such subgroups in V and three in P. Thus N9_dis=9(4^12*2^(5eps)/432−3N27_in/27−3N81/81).
Other intransitive rank-one groups are C3 and their orders are pooled in N3; diagonal correlations do not enter the higher-rank counts. Any nontransitive subgroup of P has trivial top projection unless it has order3: a top-surjective subgroup with nonzero invariant K is transitive by the diagonal translation. Hence the above containment counts are complete. The coprime orbit groups C5,C3 or C7 and singleton factors obey the earlier independence argument.

## Exact order masses and results

For odd partition p of 9 define b(p)=9+2sum_{i<j}gcd(p_i,p_j)+eps len(p), W=2^b(p)/product_d [(2d)^mult_d mult_d!]. Sum W by lcm d to get Q_d. Full stabilizer groups contribute elements of order d divided by their order. P has 36 elements of order9 (top nontrivial and base sum nonzero), 44 of order3 (26 base nonidentity plus18 top sumzero), and identity. C9 has 2 order3, 6 order9; order-nine elementary groups have 8 order3; independent C3³ has 26; C7:C3 has14 order3,6 order7; C15 has2 order3,4 order5,8 order15.

Exact BigInt rational inversion gives:

| n | N3 | N5 | N7 | N21 | N15 | N27 intrans | N9 corr | N9 dis | C3² trans | C9 | P81 | all c>1 |
|---|----:|----:|---:|----:|----:|----:|----:|----:|----:|----:|----:|----:|
|18|12220209836|174592|320|64|512|84|2560|349440|4|40|4|12220737456|
|19|1563855476184|5591040|2560|512|4096|680|20480|11184128|8|80|8|1563872279776|

The Q7,Q9,Q15 masses verify independently: for eps=0 they are 2048/7,256/9,4096/15, and for eps=1 they are 16384/7,512/9,32768/15. Q3 values 3299583459328/405 and 422245012865024/405, Q5 values 2097152/15 and 67108864/15. All N_c integers. The full decorated chart count c=1 is not reported here; totals are classes with nontrivial centralizer/long anti-map in the exact peer convention, not all self-converse boards. The crucial closure is that order-27 transitive subgroups and full-support plane relations force larger stabilizers, so mere abstract subgroup possibilities overcount the actual chart register.

Archive lenses: orbit accounting 21a5c18c96e62b94a63816b4373a79c19db48418; literal constraint span fcbab37127c5d3e2469ebd12d5738eca618a7633; skew-residue chart 6de2886923304c550f9da612ae34d883b1d1b5aa. This is a genuine ternary wreath structure arising from the degree-nine action, not a numerical 3² coincidence.
