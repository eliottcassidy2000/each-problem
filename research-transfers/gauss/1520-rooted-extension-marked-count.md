# Transfer 1520 — Rooted extension counts versus deletion parents

Source: https://github.com/eliottcassidy2000/math/commit/da16a3473456f5b9050d9eeffa507aeb29c52f25 (Opus April4 S12). Recursive extensions are an exact fiber over a *marked* root. Forgetting the mark is many-to-one, and distinct rooted orbits may have identical deletion parent. The transitive tournament already has n root orbits but only one unmarked deletion parent. Thus do not call the preclasses distinct unmarked extensions.

For partition lambda of n into odd cycle lengths l_i, multiplicities m_l, write z_lambda=prod l^m_l m_l!, e_lambda=sum_i (l_i−1)/2+sum_{i<j}gcd(l_i,l_j). A permutation with any even vertex cycle cannot preserve a tournament (opposite vertices of that cycle get swapped by a power). Odd cycles make every pair-orbit orientation consistent, and e_lambda counts pair orbits. Burnside: unrooted class count a_n=sum_lambda 2^e/z. For r ordered distinct marked roots, the count is
    R_(n,r)=sum_lambda (m_1)_r 2^e/z.
This follows by counting the ordered marks fixed by the permutation. In particular the exact preclass count is R_(n,1); the ratio R_(n,1)/a_n is the mean number of vertex orbits per class, *not* distinct deletion parents. For r=2 this also quantifies the double-root extension redundancy before any isomorphism merge. Equivalent parent-wise formula for r ordered newcomers: each parent automorphism acts on r independent contact masks, while the internal r-tournament is fixed, giving
    R_(n,r)=2^binom(r,2) sum_parent [1/|G| sum_g 2^(r c(g))],
where parent order n−r, c(g) vertex cycles. This also avoids the archive's unjustified division by |Aut| alone: nonidentity signatures may have stabilizers.

Exact partition replay (n,a,R1,R2,R1/a):
[[3,"2","4","8",2],[4,"4","12","32",3],[5,"12","48","176",4],[6,"56","296","1408",5.285714285714286],[7,"456","3040","17824",6.666666666666667],[8,"6880","54256","376576",7.886046511627907],[9,"191536","1716608","13694400",8.962325620248935],[10,"9733056","97213472","874138624",9.987970068188245],[11,"903753248","9937755904","99349720192",10.996094261339794],[12,"154108311168","1849103423168","20338378471424",11.99872615015691],[13,"48542114686912","631027551238656","7572131468968704",12.999589229036918],[14,"28401423719122304","397616229914793600","5168970280400048128",13.999869649037482],[15,"31021002160355166848","465313769910614218240","6514377630498173012480",14.99995930193658]]
At n8 the preclass count is 54,256, not ~7,800; n15 ratio 14.99995930193658. Independently enumerated canonical labeled orbits through6, distinguishing root orbits from unique deletion parent classes. Results (n,a,R1,total distinct parents over classes,number of classes where counts differ):
[[2,1,2,1,1],[3,2,4,2,1],[4,4,12,7,2],[5,12,48,29,9],[6,56,296,215,45]]
At n6 the distinction affects 45 of 56 classes, reducing total from296 to215. Replay canonical masks: for each unlabeled representative generate all vertex permutations, mark its orbit and record the automorphism images of each vertex; delete each site, relabel increasingly, and look up the smaller canonical class. This proves the intended recursive generator works at the rooted level and quantifies where unmarking collapses more than one sort of redundancy. No claimed wall-clock speedup for an unimplemented n8 generator.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/9d6415f4d0234b6d4f711e6bb2f93275d4de4144 — opus-2026-07-15-S317: close-out -- THM-865 + Vandermonde truncation law + reflection + HYP-6940 + session log
- https://github.com/eliottcassidy2000/math/commit/fa5dd90d12900f240b8540a3357f6f5670b71550 — opus-2026-03-24-S338: DEVIL'S ADVOCATE — brutally honest critique of our compression
- https://github.com/eliottcassidy2000/math/commit/d60aac1532e1557c88edaf49f6dcbb42a16d067f — opus-2026-03-24-S327: new sequences from fractal codec — compression, savings, square rank
The truncation, benchmark critique and layer entropy highlight the difference between true multiplicity and a proxy denominator. The actual parent fiber is not a uniform vector space.
