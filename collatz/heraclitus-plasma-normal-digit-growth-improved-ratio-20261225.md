# Plasma automatic relations: normal endpoint growth with a smaller progression budget

25 Dec 2026. Actual [automatic_relations.tex L1001–1400](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p06_certificates/automatic_relations.tex#L1001-L1400), containing the progression digit law, both-ended normality, two synchronous comparisons, and the start of the cost-per-digit lemma. The new result sharpens the source's constructed length ratio, not its actual Collatz convergence status.

**Theorem.** For every nonthin base-b automatic set, the source's halted-pair construction can give normal numerals at both ends with limiting length ratio
    1 + log(3/2)/log 6  ≈ 1.226294,
independently of b. If b is a power of 3 one can improve it further to
    1 + log(3/2)/log 4  ≈ 1.292481.
For the first ratio each constructed height band has at least X^(log_6 3−o(1)) distinct starts in the automatic set satisfying simultaneously any fixed finite normality list at both ends to tolerance tending to zero, where X is its scale. For ternary-power bases the exponent is 1/2. These are explicitly engineered expanding finite paths, not nonterminating trajectories.

## 1. Progression sampling requires N≥B, not N≥B²

Consider the exact source lemma: B=p^e→∞, D∈[0,B), W uniform on N consecutive integers in a fixed positive multiple range of N. Here p=2 or3. For mixed base b (not a power of p), it suffices that N≥B.

The source splits BW+D into the low n=floor(log_b N) digits and high quotient H. Its conditional low-word distribution is dominated by twice uniform on the relevant class mod gcd(B,b^n), since its period in W is ≤b^n≤N. The paper proves convergence of word frequencies on that uniform class by summable q-adic covariance when b=p^s q, q>1 and gcd(p,q)=1. This argument in the source does not use N≥B². The high quotient H is comparable to B, and each of its values has probability at most
    (b^n/B+1)/N ≤ 2/B
under the weaker N≥B. Thus high digits are dominated by a fixed multiple of uniform canonical digits over finitely many possible lengths, exactly what the source variance argument needs. Both parts tend to infinite length. The finite list of boundary windows is negligible. This proves the mixed-base result at the reduced sampling budget.

If b=p^s, the N≥B requirement is unnecessary: take any N→∞. The base-p numeral consists of the prescribed width-e D followed on its high side by the uniform canonical W. The first is normal by hypothesis, the second normal in probability since W ranges over an interval in fixed multiples of N. Both length scales increase, so their combined normality holds (even if one is negligible). Group the base-p digits into blocks of s using the source's alignment lemma. For a finite word-frequency list this gives convergence in probability; misalignment at the single concatenation seam loses only boundedly many occurrences. No assumptions of independence between the two endpoint words are required.

## 2. Reprice the source's common W choice

Retain the paper's completed block merger and appended odd run, with t=d+O(1), h=d+O(1), k=6^(2d), B=2^(t+k+d), Q=3^(h+k), and paired affine outputs
    x_i=B W+D+i, 0≤i<M (M fixed),
    y=Q W+F.
The source establishes the prescribed binary and ternary lower strings' normality through periodic rational digits, and y prime to 3. It also proves the existence of aligned intervals of full blocks and stability under adding the finitely many offsets i.

In the common W selection, take m a multiple of the required regular-language period ℓ with b^m ≥ C BQ and m=log_b(BQ)+O(1), for fixed sufficiently large C determined by the selected interval endpoints. Restrict W to exactly the same marked prefix interval as the source:
    (z+1/4)b^m ≤ BW+D ≤ (z+1/2)b^m.
Its length N is asymptotic to b^m/(4B), so N≥max(B,Q) for our fixed C and large d; W is bounded between positive constant multiples of N. The new progression lemma gives simultaneous normality in probability for x_0 and y. Add i exactly as in the source: normality implies every terminal run of maximal digits is o(length), so bounded shifts preserve it. Each W has some x_i in the automatic set by the aligned block property, and different W's give disjoint x_i blocks since B>M eventually. Choosing a slowly increasing list of word-frequency tests and decreasing tolerances retains a 1−o(1) fraction of W (standard diagonal selection over the finite lists).

The endpoint lengths are m+O(1) and m+log_b(Q/B)+O(1). Since log(BQ)=k log6+O(d), log(Q/B)=k log(3/2)+O(d), the ratio tends to the first claimed value. The number of distinct selected starts is (1−o(1))N, with N comparable to Q and X=b^m comparable to BQ, giving N=X^(log_6 3+o(1)).

If b is a power of 3, y uses the pure-base lemma requiring only N→∞; x still needs N≥B. Choose b^m≥CB² and m=log_b B²+O(1). The same argument yields the second ratio and X^(1/2+o(1)) choices. In a power of 2 the larger mixed-base Q output still determines the first budget. These length ratios improve the source's 1+(1/8)log_b(3/2), whose generous choice m=8k was enough but not necessary.

More generally if one takes m≈(log6+δ)k/log b with fixed δ≥0, this family trades growth ratio 1+log(3/2)/(log6+δ) against the guaranteed start-count exponent 1−log 2/(log6+δ). The larger count at smaller ratio illustrates that normality and physical expansion are distinct resources. No optimality is claimed for other constructions or tighter normality estimates.

Three archive roots: [normal-basis digit rank](https://github.com/eliottcassidy2000/math/commit/ba917c3d8e7f4e4e77410e79639af621ee716050), [carry-address Rényi spectrum](https://github.com/eliottcassidy2000/math/commit/8117944d1d243fda31c2519dd859e39039aca799), and [centered Collatz tail ratios](https://github.com/eliottcassidy2000/math/commit/5e1b51ce90a2c42fd4872a4cf048689d5b2f26ad). The earlier [finite padded comparison obstruction](https://github.com/eliottcassidy2000/each-problem/commit/adac3fff12e4b3568a729e9300858e3a46f8d4b4) gives finite-size reverse-comparison witnesses; the present normality result instead prices expanding pairs along a nonthin regular set. It does not prove a first visit to 1 for an arbitrary integer.
