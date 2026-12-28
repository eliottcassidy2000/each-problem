# Distinctness predominates among square-residue magic arrays for all large moduli

Source: [S55 weighted CRT](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session55_parker_fields_integer_lifts_20261025/weighted-crt/THEOREM.md) and [odd field density](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session55_parker_fields_integer_lifts_20261025/density-bridge/PROOF.md).

Let T(n) count all labeled 3×3 magic arrays of square residues mod n (repeats permitted) and N(n) count those with all nine entries distinct. The exact CRT theorem makes T multiplicative. We prove
    1−N(n)/T(n) = O_ε(n^(−1+ε))
for every ε>0 as n→∞ through *all* positive moduli. This is stronger than eventual feasibility and concerns value arrays, not roots or primitive integer magic squares.

The source proves a uniform odd prime field distinct-count asymptotic p³/512+O(p^(5/2)). Among all magic arrays, each required zero entry is a nonzero linear equation in three pivot coordinates, hence excludes at most p² arrays for p≥5. Consequently for all sufficiently large p there are ≥c p³ magic arrays entirely of nonzero squares, for a fixed c>0. Every such array lifts to p^(3(k−1)) arrays mod p^k: vary the three pivots freely above their fixed residue; the universal pivot form gives each other entry, and every unit lifting a nonzero square mod an odd prime is a square by Hensel. Thus T(p^k)≥c p^(3k) for all those primes and all k.

For each remaining prime use the constant-one pivot neighborhood: choose all three pivots congruent to 1 mod p^h, h=1 for odd p and h=3 for 2. The source's pivot form yields all nine entries congruent to 1 mod p^h, hence square units when k≥h (for 2, every odd unit congruent1 mod8 is a square). This gives ≥p^(3(k−h)) arrays, also T(p^k)≥1 if k<h. After reducing c to cover finitely many primes, uniformly T(p^k)≥c p^(3k). Hence T(n)≥c^ω(n)n³.

Now the universal pivot form
    a, 3c−a−b, b;
    c−a+b, c, c+a−b;
    2c−b, a+b−c, 2c−a
shows every equality of distinct positions is a nonzero integer linear form in (a,b,c), with coefficients bounded in absolute value by 4. Over Z/nZ its kernel has size gcd(n,coefficients)n²≤4n². By union bound over the 36 pairs there are at most 144n² magic arrays with any collision even before imposing square restrictions. Divide by T(n), giving ≤144 c^(−ω(n))/n. Finally c^(−ω(n))=n^o(1): for large primes p, c^−1≤p^ε; finitely many smaller primes contribute a constant. This proves the asserted uniform bound.

The field count is an inherited character-sum theorem, not a new independent proof of that result. The limit is compatible with the finite Parker exceptions and says nothing about actual integer-square realization or no-wrap lifts.