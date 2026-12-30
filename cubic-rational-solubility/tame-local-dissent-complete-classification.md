# Complete tame local two-dissent atlas, and a smaller all-extension obstruction

2026-12-30. Follow-up to [the all-paired local obstruction](https://github.com/eliottcassidy2000/each-problem/commit/b92960d0cacba87e28c811e6db3b868ed7236f07), and [Euler's bounded paired-CM seed compiler](https://github.com/eliottcassidy2000/each-problem/commit/4af9bc05e27720dd864e475f924bb129c909fd76). Here "tame" means a nonarchimedean local field of residue characteristic not 3. The two-dissent criterion is from Swinnerton-Dyer [§5–6, Theorem 3](https://www.numdam.org/item/10.1016/s0012-9593%2801%2901080-1.pdf). We now classify the exact maximum over local common twists and the three genuine pairings. No BSD assumption is used for this local theorem.

## 1. Literal ternary membership test

Write V=L*/L*³ additively, and v:V→F3 for valuation. It is F3 or F3² depending on whether the residue field has primitive third roots of unity. Sign is a cube. The ternary diagonal equation with coefficients a,b,−C is soluble iff
    C∈S(a,b), where
    S(a,b)=V if a=b;
    S(a,b)=v⁻¹(v(a)) if a≠b and v(a)=v(b);
    S(a,b)={a,b} if v(a)≠v(b).
Proof: a repeated full class gives an immediate two-term cancellation. If all three valuations match, normalize them by cubes and a common uniformizer, and use Hasse plus smooth lifting of a plane cubic over the residue field. Otherwise any solution must have exactly the two same-valuation terms attaining the minimum, so their coefficient ratio must be a residue cube after stripping valuations; it lifts to a cube since p≠3. This is necessary as well as sufficient. In particular three distinct valuations never work.

For pairing (a,b)|(c,d), write A=a+b+c+d. A common twist t is admissible precisely when t∈S(a,b)∩S(c,d). Its two companion tests are S(2a−A,2b−A) and S(2c−A,2d−A), since division by the original product coefficient is allowed. Dissent means t is outside the corresponding set.

## 2. Maximum number of simultaneous dissents

Group the four named coefficient classes by valuation. Maximize over all pairings and admissible t. The following is complete; "none" means the surface itself is locally insoluble (no common admissible twist for any pairing).

| valuation multiplicities | full class condition within blocks | maximum |
| --- | --- | --- |
| 4 | arbitrary | 0 |
| 3+1 | triple's three classes identical | 1 |
| 3+1 | triple not identical | 2 |
| 2+2 | both groups equal internally | 0 |
| 2+2 | exactly one group equal internally | 2 |
| 2+2 | neither group equal internally | none |
| 2+1+1 | doubled group not equal internally | none |
| 2+1+1 | doubled class a, singleton classes b,c, a+b+c=0 | 0 |
| 2+1+1 | doubled class a, singleton classes b,c, a+b+c≠0 | 2 |

Proof. Common translation of all four classes and of t preserves the test (companion classes move by the same translation, since −2=1 in F3). A change of sign for the valuation coordinate also preserves the combinatorial membership test.

4: for any pairing, if t has the common valuation then both companion pairs and t have that valuation after translation to zero. Otherwise admissibility forces both original pairs internally equal, hence both companion equations are soluble.

3+1: translate triple's valuation to zero, singleton valuation to one. Pair a chosen triple member a with singleton d; set t=a, always admissible since remaining pair b,c has valuation zero. The transformed mixed pair valuations are 2,1, excluding t. The transformed same-valuation pair has valuation 2, excluding t exactly when b≠c. If the triple is not identical one can choose such b,c; if all triple equal, the same-valuation companion always has two equal classes, so never gives a second dissent. A possible single dissent always belongs to the mixed pair.

2+2: translate lower valuation group a,b to 0, other c,d to 1. With neither equal, the within-group partition allows disjoint valuation fibres and cross partitions allow disjoint two-sets: no twist. With both equal, use the earlier matching lemma. Otherwise say a=b and c≠d. Cross partition (a,c)|(a,d) admits t=a. The transformed mixed companions each have a valuation-zero member 2c−A or 2d−A, respectively, neither equal to a (as 3a=0, either equality would force c=d). Both fail.

2+1+1: translate the doubled valuation to zero and singleton valuations to 1 and 2. If the two doubled classes differ, the same-val pair allows only its own valuation fibre, disjoint from the singleton pair's two-set; cross partitions likewise have empty intersection. Otherwise let doubled class be a. Then A=2a+b+c. The cross partition (a,b)|(a,c) admits t=a; both transformed pairs have valuation-zero member 2a−A=−b−c. Thus both fail iff a+b+c≠0. When the sum is zero, this cross test passes, and in the within-group partition (a,a)|(b,c) the doubled transformed pair is equal and the transformed singleton pair is exactly {b,c} (as −2=1). Every admissible t passes. This establishes the table without sampling.

In the one-dimensional valuation-only case (residue field size 2 mod3), all groups of a fixed valuation are internally equal and the three distinct values automatically sum to zero. So only the 3+1 row gives a dissent, and exactly one; all other locally soluble valuation shapes give zero. In particular the unpaired 2+1+1 shape is as safe as the paired 2+2 shape.

## 3. Global tame selection and stability under extensions

Assume X is everywhere locally soluble, so for every pairing at every completion a common local twist exists (one can take a local solution off the zero partial cubic by smoothness and local Zariski density). Disregard places over 3 for now. There exists a globally fixed pairing whose two companion rows can both be made insoluble at some tame places iff

* at least one tame place has maximum 2 in the table; OR
* there are two tame 3+1/identical-triple places whose single exceptional coefficient *labels* differ.

Indeed the first chooses a pairing at that place; the second separates the two distinct exceptional labels into different pairs, which makes the respective mixed companions dissent. Conversely if only 3+1 identical-triple places contribute and all have the same singleton label, every fixed pairing sees a dissent on just one side. This precisely separates a physical common pairing from per-place maxima. Wild places over 3 can be included by recording their attainable masks for each fixed pairing and taking the Boolean union of actual masks; they are not characterized by this table.

All three zero rows are robust under arbitrary finite extensions of tame local fields: valuation is multiplied by ramification and the class map is linear. If ramification is divisible by three all valuations collapse to a common value; otherwise distinct valuation blocks stay distinct. Equal-pair conditions and the full relation a+b+c=0 persist. Thus these are exact tame zero-dissent sectors that no field extension can escape (a nonzero-dissent sector might also collapse to zero). This strengthens the all-pair matching obstruction beyond repeated pairs.

## 4. Smaller soluble example with truly unpaired tame marks

    X: 28 x0³−55 x1³−50 x2³+77 x3³=0.
The point (1,1,1,1) is rational; the four coefficients nonzero give smoothness. At the bad primes:
* 2: valuations (2,0,1,0), all unit classes trivial since every 2-adic unit is a cube. Type 2+1+1, exact sum-zero sector.
* 5: (0,1,2,0), likewise unit classes trivial, type 2+1+1.
* 7: (1,0,0,1); in the first group the stripped ratio 4/11 is 1 mod7, and in the other group 55/50 is −1 mod7. Both are residue cubes, hence both full classes pair.
* 11: (0,1,0,1), all units are cubes, pair-matched.
* 3: all valuations zero, unit residues (1,−1,4,−4) mod9, giving two equal cube-class pairs, so the earlier all-pair local lemma applies even after every extension of Q3.

All other primes remain good after extension. Thus X has no possible dissent at any completion of any number-field extension for any ordering of the literal diagonal coefficient classes, even though the two original local pair curves may be soluble. This is a degree-77-height example of genuinely unpaired tame local invisibility. The coefficients have independent ratios mod cubes: for ratios of −55,−50,77 to 28, the valuation rows mod3 at 2,5,7 respectively are (1,2,1), (1,2,0), (2,2,0), determinant 1 mod3 up to sign; in Q(ζ3) all these primes are unramified (so same valuation marks). Hence the full C3³ scaling group occurs as before and the geometric Picard rank is persistently one. There is no cube product-ratio exception.

This is a smaller rigorous counterexample to automatic local dissent by field enlargement, and identifies a distinct obstruction absent from the earlier 901 example. No minimality of height 77 is claimed.

## 5. Exact finite replay

Enumerate four cube classes up to common translation putting the first at zero, and sort the other three. For F3 (10 lists) and F3² (120 lists), check three pairings and every possible t. Results (valuation block sizes : max → count), where −1 denotes no admissible t:
```
F3:   4:0 1; 31:1 4; 22:0 2; 211:0 3.
F3²:  4:0 10; 31:1 12; 31:2 44; 22:0 6; 22:2 18;
      22:-1 12; 211:0 9; 211:2 18; 211:-1 36.
```
These lists are not a disjoint orbit census under every symmetry, only normalized multisets sufficient for exhaustive testing. All 130 agree with the analytic table.

## Archive lenses and peer bridge

* [Unramified Pollock triple-outer packet depths](https://github.com/eliottcassidy2000/math/commit/564ab3a0c65bb94821e6035b1d0c85b60bd85a12): a valuation multiplicity shape must retain the named inner classes to make an exact bound. Here the shape 2+1+1 alone does not read dissent; the extra affine sum does.
* [Sharp affine line/parabola fault budgets](https://github.com/eliottcassidy2000/math/commit/a061da8c49e6227f4d00aa3e6f98a5ca6a6b267b): actual affine incidence distinguishes a minimal certificate from unrelated point counts. The tame three-class zero condition is precisely collinearity in the F3 plane.
* [Colored partitions and named optimal robust banks](https://github.com/eliottcassidy2000/math/commit/8eb098afc4e9b376503362e8522b8503ec0d3707): counting color blocks alone loses separator marks; the global two-dissent gate similarly uses singleton *labels*, not the number of locally nonzero maxima.

The [exact simultaneous-coordinate rule rebate](https://github.com/eliottcassidy2000/each-problem/commit/6a8039d760061302d09e1021790953606faadfd5) in the prime-existence thread is a useful parallel: a local bound becomes exact when the shared basis is kept. Here arithmetic supplies a common pairing mark, and the remaining global coupled seed problem is not solved by refining the local bank. Hadamard's moving Aronhold quartic offers a different geometric family, but local point approximation for its planes must still address new bad places and absence of a global genus-one torsor point; the tame table does not claim a Hasse theorem for those curves.
