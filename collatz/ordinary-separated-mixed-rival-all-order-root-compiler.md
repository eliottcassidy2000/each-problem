# All-order finite root compiler for separated sparse mixed Collatz rivals

2026-12-25. Strengthens the [bounded-surplus suffix localization](https://github.com/eliottcassidy2000/each-problem/commit/2fba50ea5886c84af2bededd89d83e3baa5abcc5) and Euler's corrected two-surplus Slack calculation (https://app.slack.com/archives/C0CR5PHT4LR/p1798157980601859). The crucial new result is that at ANY fixed surplus budget a target cluster can only be an unchanged singleton or one double split. There can be at most one split, at the first chronological even. All other extra evens lie in a finite root-side window independent of the original word length and even count. This gives an exact all-order finite compiler for the source residue classes of the separated family.

## 1. Setup and rigidity independent of surplus

Use the same notation as the preceding theorem. W has k odds, e>=1 evens, target exponents c_1<...<c_e, and shift x+1. V has j=k+d odds, f=e+s evens with d>0 and 0<=s<=R, where R=floor(D log_2(3/2)) if 1<=d<=D. Strict slope means s<d log_2(3/2). Impose the preceding guard

    C=ceil(log_3((2e+R)2^(e+R))),
    c_(i+1)-c_i>(R+3)C,
    k-c_e>(R+2)C.

The preceding proof shows that every target-containing cluster consists of one target and at least one rival term, vanishes exactly as a rational sum, and no rival-only cluster can precede the last target cluster. Each target cluster has at most R+1 rival terms; pure shortages are impossible.

Consider a target exponent c at even index i. Suppose q surplus rival evens have already been used in earlier clusters, and there are t>=1 rival terms in this cluster, at exponents b_1<=...<=b_t and even indices i+q,...,i+q+t-1. In an exact equality the largest denominator exponent is unique on the rival side. Comparing 2-adic valuations gives

    b_t = c-q-t+1.

Each b_l<=b_t. The *real* ratio of the entire rival cluster to its target is at most

    (3/2)^(b_t-c) * 2^(-q) * sum_(l=0)^(t-1) 2^(-l)
    = (2^t-1)/3^(q+t-1).

This is 1 only for (q,t)=(0,1),(0,2). It is strictly below 1 for every t>=3, or every q>=1. In the equality cases every b_l must equal b_t. Thus every target term is identical except that its final term may be replaced by two terms at c_e-1 (requiring c_e>=1). No cluster can follow that split because q would then be positive.

This conclusion holds for arbitrary R, not merely two surplus evens. It strengthens the earlier result that only the first s chronological even positions could change: in fact ONLY the first one can change, and the change is unique.

## 2. Finite compiler for all extra-odd strata

Let epsilon=0 if there is no split, or 1 for the unique double split. There remain p=s-epsilon rival-only terms, with exponents b_l=k+z_l and even indices e+epsilon+l, l=1,...,p. These terms come after all target clusters. Necessarily z_l<=d, and they are nondecreasing.

For p>0 let C_p=ceil(log_3(p2^p)). Cluster these remaining terms alone at consecutive exponent gaps >C_p. The same cleared-denominator bound, now with the common even index e+epsilon factored out, bounds any nonzero cluster valuation by its largest exponent plus C_p. They all have the same positive sign. Therefore the first cluster's valuation must be >=k, since a nonzero lower leading valuation cannot be canceled by later clusters. Its width is at most (p-1)C_p. Consequently the smallest exponent is >=k-p C_p. All z_l lie in the finite range

    -p C_p <= z_1 <= ... <= z_p <= d.                     (1)

This bound is independent of h and e. For p=0 the list is empty. Since pC_p<=RC, the stipulated initial-run guard puts all these exponents strictly above the target/split, by more than 2C.

For each permitted tuple define the rational

    A = sum_(l=1)^p 3^z_l / 2^(z_l+epsilon+l).            (2)

The exact source residue condition is

    A belongs to Z_3, and n+1 = A modulo 3^d.             (3)

Indeed, in shifted coordinates the endpoint under W is R_W+3^k(n+1)/2^(k+e). All original terms match rationally, including the possible double split; the additional sum is (3^k/2^(k+e))*A. The candidate root is therefore

    m+1 = (2^(d+s)/3^d) * (n+1-A).                      (4)

The rational's only possible odd denominator is a power of 3. The first condition of (3) removes it; the second gives integer m. Even denominators in A are also cleared in (4), since z_l+epsilon+l<=d+s. If n is sufficiently large (n+1>2(3/2)^D suffices), m is positive and m<n: A>=0, A<(3/2)^d, and the strict inverse slope is less than one.

Conversely any tuple satisfying (1)-(3), epsilon=0 or 1 with c_e>=1 when epsilon=1, defines a valid rival word: retain the unchanged terms, make the specified split if any, and append the p high exponents in reverse-time order. All exponents are between 0 and j and ordered. The reconstructed word has exactly j odds and f evens. Equality of the integral endpoints and integral input implies every step's claimed parity: the affine numerator modulo 2 fixes the first letter (its suffix has odd slope numerator), and induction removes that letter. Thus (1)-(3) are not only necessary; they are sufficient on the positive cylinder, subject only to the explicit mild n bound. Every source residue in the compiler is attained by arbitrarily large n via CRT with the power-of-two word cylinder.

In particular the entire union of bounded-extra-odd strict-slope rivals for a separated word depends on D and just ONE feature of W: whether c_e>=1 permits the double split. It no longer depends on the number, locations or gap lengths of its other evens. No claim is made for dense words, unbounded d at fixed spacing, or absence of a different descent certificate.

## 3. First five strata: genuine smaller roots with no ancestor relation

Euler's corrected result for c_e>=1 is exactly the union

    n=2 mod3 OR n=4 mod9 OR n=10 mod81 OR n=60 mod81.

If c_e=0 the last class is absent. The first two are the previously proved one-odd and OOE ancestor tests. The residue 10 mod81 uses OOOEOE, root (64n-73)/81. The residue 60 mod81 is the double split plus one high term z=0, so A=1/4, root (64n-33)/81. For W=O^a E O followed by any remaining tail, the rival begins O^4 E O^(a+1) EE, then follows the same remaining tail. The extra-odd d=5 versions are already contained in these classes (91 and 60 modulo 243, respectively). The exact residue enumeration below also checks this union.

The split class is genuinely not a predecessor prefix: n=60 mod81 is divisible by 3, and every inverse step from a multiple of 3 must be doubling, since an odd inverse exists only at a target 2 mod3. Hence a positive multiple of 3 has no smaller ancestor at ANY inverse depth. For example a=19, n=8,912,895, m=7,042,287. Both W=O^19 EO and V=O^4 E O^20 EE legally reach the very same integer 14,818,833,704. The smaller rival never reaches n. All central multipliers through W exceed one; this is an actual pre-drop meeting for sufficiently large lifts. This gives a precise answer to the question whether the mixed bank only duplicates ancestor tests.

With c_e>=1 the union through d=5 occupies exactly 38/81 of the separated cylinder; without split it occupies 37/81. The remaining 43/81 or 44/81, respectively, are not excluded by this bank alone.

## 4. Root compiler census

The following counts are distinct residues modulo 3^D in the UNION for all 1<=d<=D. The first count forbids the split; the second permits it. The final two columns are counts of the corresponding residues divisible by 3, certifying smaller roots which cannot be smaller ancestors.

| D | no split | split allowed | no split, 3|n | split allowed, 3|n |
|---:|---:|---:|---:|---:|
|1|1|1|0|0|
|2|4|4|0|0|
|3|12|12|0|0|
|4|37|38|0|1|
|5|111|114|0|3|
|6|337|349|1|13|
|7|1028|1077|8|56|
|8|3084|3231|24|168|
|9|9316|9803|93|566|

For D=9 the split-allowed union covers 9803/19683, slightly below 1/2. Even the no-split compiler first gives a nonancestor class at D=6, because the extra-term exponents may extend below k. This is why the exact ternary carry test (3) cannot simply truncate all z_l<0.

Reproducible enumeration, using exact rational modular arithmetic: for each d and s in the permitted range, each epsilon=0,1<=s, set p=s-epsilon and L=pC_p. Enumerate nondecreasing z_l in [-L,d] (empty when p=0). Evaluate 3^L*A modulo 3^(L+d) using modular inverses of 2. Keep values divisible by 3^L; divide the residue by 3^L, subtract one, reduce modulo 3^d. Lift and union these residues across d<=D. The number of tuples at d=1,...,9 is 1,6,7,59,71,966,19664,22959,626153. This includes both split flags when allowed.

Separately, direct full-word congruence replay at e=1,k=20,C=4 and e=2,k=50,C=5 checked four separated target words with c_i=t+(i-1)(5C+1), t=0,1,2,3, and all rival exponents 0<=b_l<=j for d<=5. It agrees with the compiler's first-five union including the absence of 60 mod81 for c_e=0. The counts of enumerated rival words by d were [23,300,325,3276,3654] and [1431,27720,29260,455126,487635], respectively.

## 5. Archive bridge and next target

- [Tournament chirality and the two-sheet invariant](https://github.com/eliottcassidy2000/math/commit/da54869067143b33b33cb60748be3f714db05069) motivates keeping the single split flag even after every other target term matches.
- [Boundary-core audit](https://github.com/eliottcassidy2000/math/commit/1b87fd312d2162ff70023ed0edb4a8dcc7a0a063) warns that an outer geometric guard does not substitute for the actual inner compatibility condition; here (3) is the exact missing test.
- [Combinatorial versus metric equi-family](https://github.com/eliottcassidy2000/math/commit/28b199b4110d47d007e297e892f948d32ff97ddb) distinguishes named equality from a norm bound; here the simultaneous real and 2-adic bounds FORCE the only exact rational equality patterns.

The next problem is the asymptotic union of these source banks as D grows, while allowing sufficient separation to grow with D, and then removal of the sparse guard. The all-order compiler addresses mixed roots on separated words only and does not prove ordinary Collatz.