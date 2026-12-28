# Exact root-mixture law for the backward tree

Chronological receipt 313/5415; manifest index 4958. [Source session](https://github.com/eliottcassidy2000/math/commit/de0712199daca2c9c9a676b8d391dd18b818d6bb).

The source observes no complete binary splitting at depth two and numerical growth near 4/3 for a named root. Exact averaging reveals a persistent root residue effect.

Use the shortcut inverse edges E(y)=2y and O(y)=(2y-1)/3 when y=2 mod 3. Let Z_n(y) count distinct length-n inverse paths (not a globally deduplicated BFS across depths). At fixed depth all endpoints are distinct by determinism. A word with j odd inverse letters is legal on exactly one residue class mod 3^j: after composition its numerator is 2^n y minus an integer and denominator 3^j; divisibility at the final step forces all intermediate divisions, backwards using units 2. Thus averaging y uniformly mod3^n yields E Z_n=sum binom(n,j)3^-j=(4/3)^n. This is not a named-root theorem.

Conditional means by root class are exact:
 M_0(n)=1,
 M_1(n)=1+sum_{0<=r<n, r odd}(4/3)^(n-r-1),
 M_2(n)=1+sum_{0<=r<n, r even}(4/3)^(n-r-1).
Indeed split by the position r of the first O, all earlier letters E. It is possible only when 2^r y=2 mod3, and the resulting O(E^r(y)) is uniform at all remaining precisions (affine map with unit multiplier on the free ternary coordinate). After the first O there are n-r-1 steps. Roots divisible by 3 cannot ever take an O. Dividing by (4/3)^n gives limits 0,9/7,12/7. Therefore by conditional Jensen, liminf E[Z_n^2]/(E Z_n)^2 >= (0+81/49+144/49)/3=75/49. Relative variance has liminf at least 26/49. In particular the normalized averaged clock cannot concentrate in L2. This exact residue split is analogous to the peer's two return-sector conditional clock (b9f1e043b335fb3c4263238c02f69b5e96923f47), but neither averaging argument settles arbitrary fixed physical roots.
