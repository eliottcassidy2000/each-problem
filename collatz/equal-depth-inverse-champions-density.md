# Equal-depth native Collatz joins: a density-zero champion bank

Use the accelerated odd map T(n)=(3n+1)/2^{v_2(3n+1)} on positive odd integers. An equal-depth rival at n is a positive odd m<n satisfying T^p(m)=T^p(n). This concerns a joined orbit, not eventual descent or convergence. The [endpoint-absorption proof](https://github.com/eliottcassidy2000/math/commit/2b8c18780dd29938fadfd3450dbbbb51003d9da7) already identifies the unique optimum at a fixed terminal residue. This note prices the entire equal-depth survivor bank without any absolute depth cap.

Let alpha in (1,2) solve F(alpha)=log 3, with F(x)=x log x−(x−1) log(x−1). Write I=alpha log 2−log 3≈0.0393926772 and gamma=log 2/[2 log(alpha/(alpha−1))]≈0.368978979. For each fixed depth p, the natural density among odd starts having no equal-depth smaller rival exists and is
```
s_p = sum_{r mod 3^p, 3 ∤ r} 2^{-E_p(r)}
     = O(p^{-gamma} exp(-I p)).
```
Here E_p(r) is the smallest total halving count among admissible length-p inverse words at an odd target in r. It follows that the union, over finite p, of the starts with an equal-depth smaller positive join has density one among odds. The depth p is not uniform in the starting integer and no claim is made about its infinite iteration.

## Cylinder and uniqueness

An inverse word is a list of positive exponents with sum E. Its affine formula is (2^E y−C)/3^p. There is exactly one target residue r modulo 3^p, determined by 2^E r=C modulo 3^p. The congruences at all intermediate reverse steps follow by induction from the affine concatenation: the outside reverse exponent is integral already modulo 3 and its image lies in the suffix residue. At an odd y in r, each earlier input is odd because the inverse divides an odd number by 3. All sites are positive for sufficiently large y. As y advances in steps of 2·3^p the input advances in steps of 2^{E+1}. Thus its cylinder has odd density 2^{-E}. Distinct native words have disjoint start cylinders, by deterministic forward iteration.

For every unit target residue, a valid reverse step to a unit predecessor exists with exponent at most four. The permitted parity offers two exponents in {1,2,3,4}; their values of 2^e y differ modulo 9, so at most one of their integer predecessors is divisible by 3. At most 4p is therefore sufficient for E_p(r). For fixed r, smallest E gives the eventually smallest affine input; at a tie use the largest carry C. Distinct words cannot tie on E and C: at arbitrarily large odd y they would then yield the same affine input and identical deterministic forward history. There are finitely many optimal words and finite exceptions for each p. For any word of larger E not compared by the minimizing table, its start cannot defeat the optimum indefinitely or create infinitely many exceptions: for a positive n with T^p(n)=y, each exponent shift is bounded by the total E, and the one-step affine inequality T(x)≤(3x+1)/2 is not enough alone, but the exact accelerated inequality 3x+1≤4x for x≥1 gives 2^E y≤4^p x. If x is smaller than the bounded-slope optimal start, this bounds E uniformly at fixed p. Hence the optimal input is the literal minimum at all sufficiently large y in that residue. Summing the champions' disjoint cylinders proves the density formula.

## Counting the optimal words without a model of prime or parity independence

There are at most 2·3^{p−1} winning words. At total duration s the full bank has exactly binom(s−1,p−1) compositions, each of weight 2^{-s}. Choose the threshold
```
s0 = floor(alpha p + log(p)/(2F'(alpha))).
```
By Stirling's formula binom(s0−1,p−1)=O(3^p): its p^{-1/2} factor is absorbed by the logarithmic shift, since F'(alpha)=log(alpha/(alpha−1)). For s≤s0, the backward ratio of the weighted composition counts is 2(s−p)/(s−1), uniformly below one for all sufficiently large p. Thus the whole fast-word bank weighs O(3^p 2^{-s0}). Slow champions are at most the number of unit residues times 2^{-s0}, giving the same bound. Substituting s0 yields the stated exponential and power factors.

## Exact finite replay, also carrying the lower-depth comparisons

Dynamic programming at r mod 3^p tries e≤4p with 2^e r=1 mod 3, then looks up ((2^e r−1)/3) mod 3^{p−1}. The carry updates to 2^{E'}+3C' and ties retain the maximum. For a full-depth winner one can also test every k<p against 2^{E_k(r mod 3^k)}3^{p−k}; at k=0 this is the direct terminal-value comparison. No equal slope at k<p is possible. The two exact odd-density numerators below use denominator 2^{4p}. The second includes this additional terminal bank; neither includes arbitrary intermediate direct checks.
```
p      equal-depth     all terminal comparisons
7       81964032         21233664
8      1183186944        272629760
9     17166139392       3586129920
10   250083606528      47479521280
11  3655654834176     642231828480
```
These are whole odd-start densities of these specific unresolved gate profiles, not improvements to the already overlaid heavy-row compiler and not divergent starts.

Three archived controls: [minimal tiling state](https://github.com/eliottcassidy2000/math/commit/e23630f29655690a1b505cadf48869809c78cd54) distinguishes the full deterministic word from an aggregate bin; [k-nacci simplex packing](https://github.com/eliottcassidy2000/math/commit/c5d6e9757f60e1c25b480256879952e5671f634a) motivates counting duration compositions before using the residue quota; [iso-cyclic shell entropy](https://github.com/eliottcassidy2000/math/commit/fd1276f11b01d46e6b36e4449ee5954705100237) separates a shell count from its realization. The proof here uses only affine Collatz words and integer counting.
