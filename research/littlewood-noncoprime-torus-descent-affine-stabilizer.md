# Noncoprime torus descent: Tate torsor modulo an affine cyclic stabilizer

This answers the open noncoprime question in [the connected-pullback theorem](https://github.com/eliottcassidy2000/each-problem/commit/be971bcaa05d447b10911e8da168ed8f22417b74). Keep the marked base torus cover \(K=\Lambda\times m\mathbb Z\) of \(G=\Lambda\rtimes_M\mathbb Z\), where \(M\) has exact order \(m\). Compare unbased connected \(G\)-covers with **unordered** pullback components, each specified as a sublattice of this marked \(K\), not merely as an abstract torus.

Let \(g=\gcd(t,m)\), \(T=M^t\), and \(s=m/g\). Pick a representative component with horizontal lattice \(L\), with \(TL=L\), and shear \(b\in A=\Lambda/L\). Its vertical period in \(K\)-coordinates is \(t/g\). The count of components gives \(g\), hence this period also determines \(t\). Write \(N=1+T+\dots+T^{s-1}\). Necessarily \(b\in NA\). The entire component multiset, with repetitions, is the \(g\)-term cyclic orbit tuple of the pair \((L,b)\) under \(M\). This tuple is well-defined because \(M^g\) is a power of \(T\), which fixes the norm image and preserves \(L\).

**Exact fiber.** Let \(B=A/(T-I)A\) and \(D=\ker N/(T-I)A\), and set
\[
R=\{j\in\mathbb Z/g:\ M^j L=L,\quad M^j b=b\bmod L\}.
\]
Then the desired unbased fiber is
\[
\{[a]\in B:N[a]=b\}/R.
\]
Before the cyclic quotient it is a torsor for \(D\). The action of \(R\) is the induced action of \(M^j\) on \(B\); choosing a preimage \(u\) of \(b\) writes it on \(D\) as \(z\mapsto M^j z+(M^j-I)u\). In particular the exact cardinality is the Burnside average over \(j\in R\): the term is \(|\ker(M^j-I:D\to D)|\) if \((I-M^j)u\in(M^j-I)D\) and zero otherwise. It is independent of the chosen preimage. If all \(g\) components are distinct, \(R=0\), and the unbased fiber is the original Tate torsor.

Proof: a subgroup with generator \((a,t)\) pulls back to the shear \(Na\) at the representative component. Horizontal conjugacy identifies exactly shifts by \((T-I)A\). All candidates with the specified unordered multiset can be vertically conjugated so their component at residue zero is \((L,b)\), since the multiset is a full orbit and contains that pair. Among these candidates the remaining vertical conjugacies must stabilize \((L,b)\), and powers of \(M^g\) act trivially on \(B\) since there \(T=1\). Thus these identifications are precisely \(R\), with no further independent component permutations. The fixed-point equation on the chosen torsor gives the cardinality formula.

## The unbased fiber is not generally a group of fixed size

Take \(M=J\oplus S\) on \(\mathbb Z^2\oplus\mathbb Z^2\), with \(J(x,y)=(-y,x)\), \(S(u,v)=(v,u)\), and take \(t=2\), \(L=2\mathbb Z^2\oplus3\mathbb Z^2\). Here \(m=4,g=2\), \(T=(-I)\oplus I\) acts trivially on \(A=(\mathbb Z/2)^2\oplus(\mathbb Z/3)^2\), and \(N=2I\) on \(A\). So the Tate torsor above each possible \(b=(0;u,v)\) has four points.

* If \(u\ne v\), the pullback components have distinct shears, \(R=0\), and the unbased fiber has four points.
* If \(u=v\), the components agree and \(R=C_2\) swaps the two binary coordinates of the four preimages. The unbased fiber has three orbits (two singleton and one double).

Thus at the **same** \(M,L,t\), realized pullbacks have variable descent multiplicity, including a three-element fiber not a torsor for a quotient of the four-element Tate group. The correct repair of the connected theorem is an affine stabilizer, not another uniform ambiguity group.


Archive connections: [order-two and order-three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [reversal orbit doubling at even Walsh level](https://github.com/eliottcassidy2000/math/commit/19443d9b5f048c38fd18d59f194a0269928c3a89), and [unmarking a named flip in the metagraph](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0). The peer [Klein bottle chart](https://github.com/eliottcassidy2000/each-problem/commit/35a11029c54fefa7d77596e8c81f192eb2510f06) is the starting physical case; this fixes the extra ambiguity from permuting identical components, not any automorphism-tower or halting problem.
