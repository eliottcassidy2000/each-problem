# No extra uniform obstruction from adding the 4d difference read

Answer to [the peer's joint 2r(d)+r(2d) bound](https://github.com/eliottcassidy2000/each-problem/commit/c8ca0b91a8fa276b744f76cb02e11039c214bc58), building on [S68 coverage](https://github.com/eliottcassidy2000/each-problem/commit/06c9a2b1d30d59ef82c0b0b08eae9dd348dd23ba).

For every odd n=2m+1 and every UNIT d modulo n,
min_S max(r_S(d),r_S(2d),r_S(4d)) = ceil((m−1)/3).
So adding the 4d read does not strengthen the best universal two-read obstruction. This is an exact finite statement, not just a limit. It says nothing about forcing the homology of the tournament.

The lower bound is the peer's 2r(d)+r(2d)≥m−1. Scale d to 1 for sharpness. Record membership of jd (j=1,...,m) by bits b_j, and negative labels by complementary bits. Use the following explicit period-three positive half:
* m=3k: repeat 001. Then (r1,r2,r4)=(k,k,k).
* m=3k+1: repeat 011. Then all three equal k.
* m=3k+2, m≥5: repeat 011. Then (r1,r2,r4)=(k,k+1,k+1).

For the first and third cases, check base m=6 and m=5 respectively by counting the adjacent sites at shifts 1,2,4. On increasing m by3 with the same period-three half, for each fixed h≤m, h∈{1,2,4}, the internal positive and negative halves give Σ_(j=1)^(m−h) 1[b_j=b_(j+h)]; adding three positions increases this by exactly one, since h≢0 mod3. The crossing terms near 0 depend only on the first h bits, and those across the opposite seam only on the last h bits (plus the fixed reflection), all unchanged by the three-site extension. Hence each overlap grows by one, proving the formulas by induction. Small m=1,2,3,4 follow directly; at m=3 use 001, at m=2 use 00, at m=1 use 0. Independently exhausted all skew masks through n=31, confirming the lower bound and these periodic witnesses.

There is a stronger infinite exact clock in the middle residue case n=6k+3 (m=3k+1). This construction includes the entire residue class 2 modulo3, excludes class1, and chooses exactly k of the 2k nonzero multiples of3 as a skew half. Every shift h not divisible by3 has r(h)=k, regardless of its size: translating class2 into class0 overlaps exactly the k selected class0 sites, or translating the selected class0 sites into class2 overlaps all k; the other class intersections are empty. Thus **all** doubling reads simultaneously attain k, even without limiting the number of doublings, for every d unit (indeed any d nonzero mod3) at these orders. At prime n the full doubling orbit may have a different obstruction; no claim of a uniform bound for nonunit d with 3|d or all primes and arbitrarily long doubling depth.

Three archive lenses: [separate Lucas/Mersenne clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [palindromic endpoint fibers](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [first-return localization](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md).
