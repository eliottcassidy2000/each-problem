# Claude S688: the Eisenstein equality-spindle radius criterion and the Heegner obstruction

[Actual S688 log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69083-L69088) proposes the rotation field Q(√−(4N−1)) and associates its Heegner special values with four-chromatic junctions. The algebraic rotation law is correct, but a radius must also be an actual Eisenstein norm and the two endpoints must have a genuine equality-forcing 3-color gadget. We separate these conditions.

Let ζ=ζ_6 and u=a+bζ, N=|u|²=a²+ab+b² positive integer. Two radius-N endpoints u and ρu are unit apart when Re ρ=1−1/(2N), |ρ|=1. Taking positive imaginary part,
ρ=(2N−1+√−(4N−1))/(2N),
so its field is Q(√−d) with d=squarefree part of 4N−1, say 4N−1=d s² with s odd. This recovers N z²−(2N−1)z+N=0. The rotation itself is in Q(√−3) iff d=3, equivalently s=2r+1 and N=3r²+3r+1. Every such N is an actual Eisenstein norm (r+1,r), precisely the even-power optimal coloring indices of the [S683 transfer](https://github.com/eliottcassidy2000/proven-conjectures/commit/5fe931e25347ba3f697b0ed064467814ef49a8dd). No claim about a Euclidean chromatic jump follows just from this rotation field.

## Exact equality-forcing spindle criterion

In the triangular unit lattice the canonical proper 3-coloring is (a−b) mod3. Since N≡(a−b)² mod3, the points 0 and u have the same canonical color iff 3|N.

There exists a finite lattice unit-edge gadget containing these two points and forcing them the same color in every proper 3-coloring exactly when 3|N. Necessity: restricting the global canonical coloring is always a valid coloring, so if its endpoint colors differ the gadget cannot force equality. Sufficiency: take any sufficiently large finite rectangular coordinate patch containing 0 and u, triangulated by the unit diagonals from (a+1,b) to (a,b+1). Its unit triangles form an edge-adjacency-connected family covering the patch; fix the 3 distinct colors of one triangle, and each neighboring triangle sharing an edge must use the remaining color on its third point. All colors of the patch are thereby determined up to a global permutation, so its two chosen sites are forced equal exactly when the global canonical coloring makes them equal.

For 3|N, take two copies of such a finite gadget, both with origin 0, rotate the second by ρ, and add the unit join between u and ρu. Any proper 3-coloring must give both far sites the origin's color, a contradiction. Extra actual unit edges or overlaps do not invalidate the lower bound. If 3∤N, this particular *forced equality* construction is unavailable (the two abstract copies with only the imposed join have a 3-coloring after independently selecting different nonorigin endpoint colors). This does not assert an arbitrary geometric union with extra cross edges is 3-colorable.

For a genuine equality spindle, 3|N gives d s²=4N−1≡2 mod3, hence 3∤s and d≡2 mod3. In particular among odd squarefree Heegner parameters of the necessary form d≡3 mod4, namely 3,7,11,19,43,67,163, only **d=11** satisfies this constraint. The general Heegner correspondence in the source is not an equality-spindle classification. The lucky-Euler integer radii N=2,3,5,11,17,41 produce d=7,11,19,43,67,163 formally, but of these primes only 3 is an Eisenstein norm: any prime 2 mod3 divides a²+ab+b² only when it divides both a,b, giving even norm valuation. This follows from lack of nontrivial cube roots of unity mod such a prime (and direct mod2 check).

## Actual minimum rotation radius for each eligible Heegner field, without imposing equality

For d in the list above, enumerate odd s in N=(d s²+1)/4. At s=1 the six lucky-Euler radii give only one positive norm except d3's N=1. At s=3 the following explicit norms give every remaining field; minimality follows because there is no intermediate odd s.

| d | least s | minimum N that is an Eisenstein norm | (a,b) | equality spindle possible at this N |
|---:|---:|---:|---|---|
|3|1|1|(0,1)|no|
|7|3|16|(0,4)|no|
|11|1|3|(1,1)|yes|
|19|3|43|(1,6)|no|
|43|3|97|(3,8)|no|
|67|3|151|(5,9)|no|
|163|3|367|(9,13)|no|

None of the other listed fields can support the defined equality spindle at any N, by d mod3. They are still valid rotation fields for connecting appropriate lattice points by a unit chord.

There are infinitely many actual equality-spindle radii in field d=11. Set b=1, x=2a+1, and solve x²−11s²=−2. Start (x,s)=(3,1), and multiply x+s√11 by the Pell unit 10+3√11 repeatedly. The recurrence preserves odd x,s, x≡0 mod3, and s² relation. Then a=(x−1)/2, N=(x²+3)/4 is an Eisenstein norm divisible by3, and 4N−1=11s² gives the same rotation field. The initial radii are 3,993,395013,157213983. More generally if an equality solution exists for fixed nonsquare d and b, multiply by a Pell unit raised to a power congruent to one in the finite unit group of Z[√d]/6 to preserve x,s mod6 and produce infinitely many increasing positive solutions of x²−d s²=1−3b². Hence a solitary field witness lifts to an infinite same-field radius family without implying chromatic growth.

## Exact local escape criterion at 2

For odd N, d≡3 mod8 since s²≡1 mod8; thus the two-diamond field Q(√−3,√−d) is covered by the [S687 four-color tower theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/314a77c13224fc2ffb389ba4308e3e2aaaed47c1). For an equality spindle at such an N, its containing field has chromatic number exactly4. For even Eisenstein norms, 4|N (mod2 anisotropy), so d≡7 mod8. Then −d≡1 mod8 is a square in Q2, so complex conjugation cannot fix a prime above2 in the rotation field: any embedding in Q2 sends its square root to a nonzero Q2 element, which must be fixed by a Q2 automorphism, whereas conjugation negates it. Thus the stable-prime-at2 obstruction is escaped exactly by even radii. This is a special case of the previously published unrefereed [2-adic obstruction, Theorem C](https://github.com/MildlyMeticulous/hn-2adic-obstruction), independently derived here to connect the Heegner calculation. Escape from the method is not a lower bound of five colors.

The smallest actual equality-spindle N is3, giving the Moser rotation d11. This is minimality within the specified lattice equality-bridge construction, not a general classification of all minimal four-chromatic unit-distance configurations or of all possible field embeddings.
