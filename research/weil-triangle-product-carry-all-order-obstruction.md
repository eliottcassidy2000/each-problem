# No physical tournament realizes the first carry of a triangle product, r≥3

Write Z_T(z)=sum over vertex-disjoint odd directed cycle packs z^(pack size), with constant term one. Use the odd-cycle formula H(T)=Z_T(2) and the ordered-join product. The formal carry R(1+c_1 z+c_2 z²+...)=1+(floor(c_1/2)+c_2)z+c_3z²+... is not generally physically realizable.

Theorem: for every integer r≥3, R((1+z)^r) is not the pack polynomial of any tournament. For r=0,1 the output is 1 and for r=2 the output is 1+2z, realized by a four-vertex tournament (take the transitive order and reverse its first-to-last arc).

Proof: set P_r=R((1+z)^r). Then P_r is monic of degree r−1,
z P_r(z)=(1+z)^r−1−(r−1)z+floor(r/2)z²,
and P_r(−1)=−(r−2+floor(r/2)) ≠0. Moreover P_r(2)=(3^r+(-1)^r)/2.

Suppose it is realized. Decompose the tournament into its ordered strongly connected components. Every nonsingleton strong component contains a directed triangle, hence its pack polynomial Q has positive degree. Their product is P_r; since all factors are positive-leading integral polynomials, every Q must be monic. A degree-one factor would be 1+z and contradict P_r(−1)≠0. Therefore every nontrivial component has degree at least two and the number c of such components is at most (r−1)/2. Writing d_i=deg Q_i, its vertex count is ≥3d_i, as a maximal pack consists of vertex-disjoint cycles each of size ≥3. By [Busch, EJC 13 (2006), N3](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3), H(Q_i)≥5^((3d_i−1)/3). Multiplication yields
P_r(2)≥5^(r−1−c/3)≥5^(5(r−1)/6).
But 5^(5/3)>14≥(3³+1)/2 and 5^(5/6)>3. Since (3^(r+1)+1)/(3^r+1)<3, induction gives 5^(5(r−1)/6)>(3^r+1)/2 for every r≥3. Contradiction.

The stronger reusable test is: any monic tournament pack polynomial of degree d with P(−1)≠0 obeys P(2)≥5^(5d/6). No factorization algorithm or primality of P(2) is needed; this extends the two small prime-height obstructions to all composite heights as well. [Ye–Zhang random projection factoring](https://hexagonmath.org/pdf/2612.07225v1) can aid arbitrary polynomial factor searches, but no algorithm from that preprint is required for this proof. The proof does not exclude scalar H realizability and therefore neither settles Chan–Pak nor prevents all alternate physical contractions.
