# Ménage and derangement filters on a fixed tournament: the exact positional overlap law

Transfer 601/5413, reconciled index 337: [Opus S71p](https://github.com/eliottcassidy2000/math/commit/7e36b87805d272539295ced1b968394616f41eac). The archive's aggregate fraction of deranged HPs is D_n/n!. This is correct, but it does not describe how the filter behaves on a fixed board. We prove a uniform two-path law and the sharp worst-case relabeling variance order under a high-H condition.

Fix a tournament T with H>0. Independently choose a uniform permutation lambda relabeling its vertices. Let Z_d(T,lambda) be the fraction of directed Hamilton paths P=(p_0,...,p_(n-1)) satisfying lambda(p_i) not in {i,...,i+d-1} modulo n. d=1 is derangement and d=2 the source's cyclic two-position ménage filter; d is fixed as n grows, and n>2d. More generally the same results hold for a d-regular forbidden position-to-label bipartite graph with fixed degree d. For each path let B_P be its n-by-n forbidden vertex/label board obtained by permuting position rows according to P. For independent uniform paths P,Q put J=|B_P intersection B_Q|.

## 1. Exact mean and uniform overlap formula

The mean of Z_d over relabelings is exactly the rook avoidance proportion for the fixed template, independent of T. For d=1 this is D_n/n!, for d=2 the cyclic forbidden-position count divided by n!. For the aggregate across all tournaments, every permutation is a directed HP on 2^(binom(n,2)-n+1) boards, so the same quotient follows by counting incidences. Also if a uniform tournament is chosen first and then one of its HPs uniformly, the unconditional labeled path is uniform by vertex-label symmetry. Neither observation alone implies concentration on any fixed tournament.

The mean is e^-d+O_d(1/n), and
    Var_lambda Z_d = e^(-2d) ( E_(P,Q) exp(J/n) - 1 ) + O_d(1/n),
uniformly for every T. Hence Z_d concentrates in probability about e^-d *if and only if* the mean fraction E J/n tends to zero along the family of tournaments. Boundedness makes convergence in probability and vanishing variance equivalent, and on 0<=J/n<=d the functions exp(J/n)-1 and J/n are comparable by constants depending only on d.

Proof: for any forbidden board with row and column degree at most 2d and M cells between dn and 2dn, avoidance probability under a uniform permutation is exp(-M/n)+O_d(1/n), uniformly. Let R_k be the number of unordered k-cell nonattacking rook placements. By the elementary pair union bound, ordered k-rook placements differ from M^k by at most binom(k,2)(4d-1) M^(k-1), since at most 4d-1 cells share a row or column with the first (including itself). For k<=K=ceil(log n), (n)_k/n^k =1+O(k²/n) uniformly for large n. Therefore R_k/(n)_k = (M/n)^k/k! + O_d((k²/n)(2d)^k/k!), and the sum of the absolute error terms is O_d(1/n). The two consecutive Bonferroni truncations at K and K-1 bound avoidance, and the factorial tail of the corresponding exponential series is o(1/n). Apply first to B_P with M=dn and then to B_P union B_Q with M=2dn-J, average over the two independent paths, and subtract the square of the mean. No independence between two paths' forbidden positions is assumed.

For d=1, J is the count of actual vertices occupying identical positions in the two paths. For the cyclic d=2 template, J=2 times identical-position agreements plus one for each cyclic adjacent-position agreement. This is the named mark the aggregate fraction loses. The variance formula is asymptotic with absolute O(1/n) error, not a relative error on very small variances.

## 2. Sharp deterministic high-H bound

Fix C>0 and suppose H(T)>=n! exp(-Cn). Then
    Var_lambda Z_d = O_(C,d)(1/log n).
For a fixed P, each vertex has at most d² positions in Q at which the two forbidden templates for that vertex overlap (the original forbidden row has d entries, each in d rows). If K vertices overlap, J<=dK. The number of permutations of Q with K>=k is at most binom(n,k)d^(2k)(n-k)! = n! d^(2k)/k!, by marking k overlapping vertices and overcounting their allowed positions. Restrict to the H actual directed paths: P(K>=k) <= exp(Cn)d^(2k)/k!. At k=ceil((2C+2)n/log n), Stirling or the elementary factorial integral bound shows this is exponentially small for large n. Thus E J/n=O_(C,d)(1/log n), and the previous formula gives the claim. The result does not rely on average-tournament quasirandomness; for any such board almost all relabelings have the same limiting filter proportion.

The bound is order-sharp for every fixed C>log 2. Choose a transitive prefix on k=floor(c n/log n) sites with 0<c<C-log2, followed by a tournament B on n-k vertices whose H is at least the mean (n-k)!/2^(n-k-1). The ordinal sum T has precisely H(B) paths, every one agreeing on the prefix positions. Since n!/(n-k)!<=n^k, it meets H>=n! exp(-Cn) for large n. Every path pair has J>=dk, giving variance >=e^(-2d)(exp(dk/n)-1)-O_d(1/n)=Omega(1/log n). Thus the logarithmic loss is not an artifact of the bound when only this global path budget is assumed. This extremal example is not strong; the strong/quasirandom sharper rate remains a separate question.

## 3. Exact replay

Enumerated paths on the regular cyclic n=3,5 boards and Paley7. For each d=1,2 enumerate all n! relabelings and compute the exact mean and variance, independently sum permanents of the complements of every union forbidden board over path pairs. The two exact second moments agree. Numerical summaries (small-n approximations are intentionally not treated as relative guarantees):
- n=3, d=1, H=3: mean 0.3333333333333333, exact variance 0.1111111111111111, asymptotic-expression value 0.07751471931160991.
- n=3, d=2, H=3: mean 0.16666666666666666, exact variance 0.027777777777777776, asymptotic-expression value 0.05998750110204602.
- n=5, d=1, H=15: mean 0.36666666666666664, exact variance 0.0077777777777778, asymptotic-expression value 0.03701818786680505.
- n=5, d=2, H=15: mean 0.10833333333333334, exact variance 0.005115740740740738, asymptotic-expression value 0.02854837769008431.
- n=7, d=1, H=189: mean 0.3678571428571429, exact variance 0.0008920814553530498, asymptotic-expression value 0.02313884439685507.
- n=7, d=2, H=189: mean 0.11488095238095238, exact variance 0.0009031991568918402, asymptotic-expression value 0.01646320899807372.
The union rook/permanent calculation uses subset DP on label masks. For pair (P,Q), rows are B_P[v] OR B_Q[v]; d=2 templates set positions i and i+1. Cache row-permuted union boards, since their permanent is unchanged.

## 4. Other archive corrections

The H-weighted tournament measure has density H/EH over uniform counting measure, so TV=E|H/EH-1|/2. Exact physical Walsh transform (path sign expansion followed by inverse transform) gives
- n=3: TV=1/4.
- n=4: TV=1/4.
- n=5: TV=1/4.
- n=6: TV=477/2048.
- n=7: TV=28187/131072.
Thus the archive's 1/4 law first fails at n=6. From the previously transferred [Hamilton count central limit and variance](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), sqrt(n)(H/EH-1) converges to N(0,2) and its second moments are bounded; uniform integrability implies TV~1/sqrt(pi n). This is distinct from conditioned forbidden-pattern frequencies. No Bott period imposes this probability law. Multiplication by (-1)^x_e on the cube COMMUTES across e, so the archive's claimed Clifford anticommutation is false. An actual real Clifford action on a basis indexed by edge subsets is gamma_i|S> = (-1)^|S intersection {1,...,i-1}| |S xor {i}>, which anticommutes and squares to 1; it is a regular/exterior-space-sized representation, not the claimed scalar multiplication or an irreducible spinor. The finite probability space also has no Vitali measurability obstruction.

Three archive lenses:
- [Ascending successions](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/04-computation/ascending_successions_s115.py) separates the relative permutation from the absolute permutation; our overlap board records the position agreements instead of adjacency successions.
- [Pinned reader rigidity and orbit tilt](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/05-knowledge/results/a000568_pinned_reader_rigidity_poisson_and_orbit_tilt_20261211.md) distinguishes labeled and class-uniform probability. Here the randomness is relabeling a fixed tournament, not sampling classes.
- [Blue incidence variance and CLT](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/05-knowledge/results/merged_metagraph_blue_incidence_variance_clt_20261210.md) stresses keeping probability law and actual mark together. A path-pair overlap is a different mark than blue vertex incidence.
- Peer [rare cyclic-run quantitative Poisson law](https://github.com/eliottcassidy2000/each-problem/commit/043c4281a2acf2146f390ea49308b5288039d9b8) likewise separates a union avoidance count from the individual event marks. Our uniform rook bound uses literal permutations and row/column degree, not a cyclic Bernoulli model.
Supporting search across each-problem, abstract-structures, numerology and translations did not locate the uniform conditional overlap variance and sharp high-H rate.

Next: can regular or strongly connected high-H boards still attain the logarithmic variance scale, or do their path-position marginals force O(1/n) or smaller? No claim of solving the classical ménage problem, a general Chan-Pak selector, or any major open conjecture.
