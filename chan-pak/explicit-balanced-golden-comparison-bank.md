# Three short balanced words steer the Hamilton and golden pairs, including prime powers

This sharpens [the local-image argument](https://github.com/eliottcassidy2000/each-problem/commit/359d5a2f39705ad2e9778ec9ebe4a230c4bdd639) for the [two physical blocks](https://github.com/eliottcassidy2000/each-problem/commit/37d44814f4800ab9821ccf268c379da02763b359). No search for generators or unquantified large-prime cutoff is needed. The spectral gap itself is not given numerically.

**Theorem.** Put $\phi^2=\phi+1$, $\mathcal O=\mathbb Z[\phi]$, and use the two block matrices in the basis of §2 of the two-block note:
$$G_u(t)=\begin{pmatrix}u(t+2)&2ut\\2&1\end{pmatrix},\quad A=G_4,\quad Y=G_8,\quad D=YA^{-1}.$$
Use the same word at $t=2$ and $t=\phi$. Take
$$C=DAD^{-1}A^{-1}=YAY^{-1}A^{-1},\qquad L=DCD^{-1},\qquad R=ACA^{-1}.$$
All three are balanced (both net letter counts zero), of signed lengths at most 4, 8 and 6 respectively in $A,Y$. For **every** $m$ coprime to $330=2\cdot3\cdot5\cdot11$ they generate
$$\mathrm{SL}_2(\mathbb Z/m)\times\mathrm{SL}_2(\mathcal O/m\mathcal O).$$

Consequently, for any fixed $M\ge1$, there is $\eta_M>0$ such that for all sufficiently large $n$ of **either parity**, both pairs
$$(H(T),H(T-v)),\qquad(I_T(\phi),I_{T-v}(\phi))$$
can be prescribed independently, subject only to primitivity in their respective rings, modulo any such $m\le\exp(\eta_M n)$ if either

* $m$ is a single prime power (no bound on the exponent), or
* $v_p(m)\le M$ for every prime $p$.

Here $T$ is strong of exact order $n$, $v$ its last anchor, and $I$ counts disjoint packs of directed odd cycles with a variable per cycle. A primitive pair generates the unit ideal. The two modulus restrictions concern the **order bound**, not the generation statement. We make no assertion of optimality of 330 or primality of integer outputs.

## Field projections

Fix $p\nmid330$ and one field factor $k$ at the prime, so $k$ is $\mathbb F_p$ or $\mathbb F_{p^2}$. Write $C=\left(\begin{smallmatrix}a&b\\c&d\end{smallmatrix}\right)$ and $z=2-3t$. Since $D=\mathrm{diag}(2,1)$, direct multiplication gives
$$bc=-2t(t+2)/z^2,\quad a-d=-6t/z,\quad
\operatorname{tr}C=2-2t/z,\quad \operatorname{tr}(LC^{-1})=2+t(t+2)/z^2.$$
The additive commutator has determinant
$$\det(CL-LC)=-\tfrac{bc}{4}\big(9bc+2(a-d)^2\big),\qquad 9bc+2(a-d)^2=-18t/z.$$
This is nonzero: at the golden roots $t,t+2,z$ have norms $-1,5,-11$. Thus $C,L$ have no common eigenline even geometrically, since simultaneous triangularity would give a strictly triangular commutator. Their common trace is $3$ in the Hamilton factor and $(28+4t)/11$ in the golden factors (numerator norm 880), never zero here. They cannot even preserve a pair of lines, since swapping the lines requires trace zero.

Apply [Dickson's subgroup classification, recalled in Theorem 3.4](https://arxiv.org/pdf/1506.06794#page=13) to the projective image. This excludes the Borel and torus-normalizer cases. In the inert factor a subfield group is impossible: all its projective elements have order $p$ or dividing $p\pm1$, so $j(g)=(\operatorname{tr}g)^2/\det g$ lies in $\mathbb F_p$ (for a semisimple element it is $2+r+r^{-1}$ for eigenvalue ratio $r$). But $j(C)=(800+240t)/121$ does not.

It remains to exclude $A_4,S_4,A_5$. Their projective orders are at most five, so each $j$ must annihilate
$$P(X)=X(X-1)(X-2)(X-4)(X^2-3X+1)$$
by the eigenvalue-ratio formula. At $t=2$ use $j(C)=9$, with $P(9)=9\cdot8\cdot7\cdot5\cdot55$. At the golden roots use **both**
$$j(C)=(800+240t)/121,\qquad j(LC^{-1})=(261+42t)^2/121^2.$$
Here is a short integer certificate. Write $F(x,h)=h^6P(x/h)$. Both values can annihilate $P$ in a common residue field only at a prime dividing the gcd of the following absolute norms:
$$\begin{aligned}
|N F(800+240t,121)|&=4053066641750417351864651030937600,\\
|N F((261+42t)^2,121^2)|&=46196240557215661168132322149512364346203172897767938000,\\
\gcd&=2^4 3^2 5^2 7^2 11^{12}\cdot31 .
\end{aligned}$$
These integers can be reproduced by multiplying pairs $(a,b)(u,v)=(au+bv,av+bu+bv)$ and taking $N(a,b)=a^2+ab-b^2$.

Four tiny checks finish this step:
* At $p=7,t=2$, $L^2R=\left(\begin{smallmatrix}6&4\\6&3\end{smallmatrix}\right)$ is nontrivial unipotent of order seven.
* At $p=7,t=\phi$, $j(CR)=6$ and $P(6)=3$ in the residue field.
* At $p=31,t=13$, $j(C)=16$ and $P(16)=26$.
* At $p=31,t=19$, $j(LR)=28$ and $P(28)=13$.

This proves surjectivity onto each projective special linear factor.

## Independence and lifting

The simple groups $\mathrm{PSL}_2(k)$ here have distinct orders for distinct field sizes. A diagonal identification at a split prime would preserve $j$ because automorphisms of $\mathrm{PSL}_2(\mathbb F_p)$ act by projective conjugation. Indeed the automorphism permutes the $p$-Sylows, hence normalizes the natural projective action. After a projective change fixing the images of $\infty,0,1$, this permutation normalizes translations and fixes those three points, so is identity over a prime field.

The two golden values of $j(C)$ differ. Equality with the Hamilton value would require $240t-289=0$, of norm $-11^2\cdot359$. At 359 the possible collision is $t=254$, but $j(LC^{-1})$ is then 242, against 96 for $t=2$. Thus no diagonal remains. By the simple-group subdirect product lemma the image is the entire projective product. Lifting to the linear product introduces no deficit: the image times the center is everything, so the image is normal with abelian quotient, and the product is perfect.

For clarity, here is why the field result gives **all** powers. At a fixed prime all local integer rings involved are unramified. In any one residue factor choose $I+N$ with $N$ strictly upper or lower triangular, with identities elsewhere. Lift this tuple by a word. Modulo $p^2$ its $p$-th power is $I+p\widetilde N$ there and identity elsewhere. Indeed write the lift as $U+pX$ with $U=I+\widetilde N$ and $\widetilde N^2=0$. The first-order error divided by $p$ is
$$\sum_{i=0}^{p-1}(I+iN)X(I+(p-1-i)N)=0\pmod p$$
by summing polynomials of degree at most two, since $p\ge7$. Thus the image in the first congruence layer contains every off-diagonal direction over each residue field separately. Conjugating the upper direction by a unit lower shear and subtracting off-diagonal directions gives every traceless diagonal direction. These span the whole possible layer by the determinant condition. Raising $I+p^j X$ to power $p$ carries each leading direction to the next layer unchanged for $j\ge1$. Induction gives full image at every prime power.

Each such local product is perfect: upper and lower shears generate by elimination over local rings, and commutation with $\mathrm{diag}(2,1/2)$ gives all their parameters since $3$ is a unit. Its only nonabelian simple quotients come from residue factors because the reduction kernel is a $p$-group. Distinct primes therefore give perfect groups with no common nontrivial quotient. Goursat's lemma gives simultaneous generation for arbitrary $m$ as asserted.

## Exact-cost consequence

The rational Zariski closure is $\mathrm{SL}_2\times\mathrm{Res}_{\mathbb Q(\sqrt5)/\mathbb Q}\mathrm{SL}_2$. For example, restrict a vanishing polynomial to upper-lower-upper shear products independently in the two rings, using two integral coordinates per golden parameter. After clearing denominators it vanishes modulo every allowed prime on the full parameter grid by the field result. Interpolation at arbitrarily large primes makes the restriction identically zero, and these charts are dense over the algebraic closure (they cover the open cells with nonzero lower-left entry in each factor). This group is connected and perfect.

Use [Salehi Golsefidy, Super-approximation II, Theorem 1](https://arxiv.org/pdf/1602.00409#page=2) on the three words and their inverses in the rational six-dimensional representation over $\mathbb Z[1/330]$. The infinite group therefore has uniform congruence expansion on both families of moduli above. The product acts transitively on primitive vector pairs by completing each vector to determinant one, so the gap descends to this permutation action.

Finally apply the [balanced phase comparison lemma](https://github.com/eliottcassidy2000/abstract-structures/commit/3613c3a51027eda0eaee2e88c0f7bea24d85a8e5). The two positive letters cost 5 and 6, and every comparison word cancels both phases. Starting at the triangle and taking total cost $n-3$ gives counting $\ell^2$ error $O_M(e^{-\delta_M n})$ from uniform, including every sufficiently large cost since $\gcd(5,6)=1$. There are at most $m^6$ states, so $\eta_M<\delta_M/6$ suffices for every target to occur. Only the comparison uses inverses. All physical tournaments use positive words.

For the squarefree sieve in §5 of the original two-block note, the local expression means $g(p)=1-[(p-1)/(p+1)]\,s_p$ with $s_p=((p-1)/(p+1))^2$ for split primes and $s_p=(p^2-1)/(p^2+1)$ for inert primes. This multiplication is independent of the lifting argument.
