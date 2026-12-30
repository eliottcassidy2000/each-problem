# Multipuncture Stein module for P(x)+Q(x)y; every repeated root obstructs Mathieu
Transfer 657, index5304, Kind-Pasteur Nov11 S25, [THM-5147](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-5147-euler-fields-in-twisted-de-rham-classes-and-the-failure-of-the-mathieu-property-for-broughtons-polynomial.md). Attribution correction: the preceding transfer 656 independently re-derived the already established November 11 S25 theorem for Q=x^k, P=x, not a previously unresolved conjecture at the archive's latest revision. S25 proves the single-root case for all P. This note extends to multiple distinct roots of arbitrary multiplicities by a principal-part decomposition and jet interpolation.

Let P,Q in C[x], Q nonconstant, W=P+Qy. Let M=(partial_x-W_x)C[x,y]+(partial_y-W_y)C[x,y]. If Q has s distinct roots, then dim C[x,y]/M=s exactly. A basis of the annihilator is indexed by the *distinct* roots a, via
```
L_a(x^i y^j)=j! Res_{x=a} x^i exp(-P(x))/Q(x)^(j+1) dx.
```
Here exp(-P) can be read as its convergent local Taylor expansion; only finite jets are needed. In particular [1] survives iff one of Res_a exp(-P)/Q is nonzero. **If Q has any repeated root, M is not Mathieu-Zhao, for every P.** This works even with other simple or repeated roots and different P-values at them. No claim about all-squarefree Q or the planar Keller conjecture.

## 1. Exact reduction to principal parts
Put A=C[x,Q^-1]/C[x] as a vector-space quotient. The linear map
```
Phi(sum_j h_j(x)y^j)=sum_j j! h_j(x)/Q^(j+1) mod C[x]
```
annihilates T_y=partial_y-Q, including the degree-zero relation T_y(1)=-Q. It is onto A. If Phi(h)=0, let j be the highest y degree. Multiplying the rational expression by Q^(j+1) shows that h_j is divisible by Q. Subtract an appropriate T_y of (h_j/Q)y^j to reduce that highest term; continue to degree zero, where the same divisibility criterion applies. Hence ker Phi=T_y R, R=C[x,y]. Moreover Phi(T_x h)=(partial_x-P')Phi(h), since differentiating Q^(-j-1) produces the term -(j+1)Q'/Q^(j+2). Therefore R/M is the cokernel of partial_x-P' on A.

Principal parts at the distinct roots split A as a direct sum indexed by a. Multiplication on each local principal part by the Taylor series exp(-P) is an invertible linear map (truncate positive terms), conjugating partial_x-P' to partial_x. The derivative of (x-a)^(-j) is -j(x-a)^(-j-1), so the derivative cokernel is exactly one-dimensional with residue coordinate. This proves the dimension and the displayed functional formula. Unit survival is the same residue condition. All maps are exact on principal parts; no comparison theorem is required.

## 2. Isolate one repeated root by interpolation
Fix a repeated root a of multiplicity k>=2, write z=x-a, and expand
1/Q = z^-k(c_0+c_1 z+...+c_{k-1}z^(k-1)+...), c_0 !=0.
By the polynomial Chinese remainder theorem choose A_0,B_0 in C[x] with these finite jets:
- at a, A_0=1 mod z^k and B_0=P(x)-P(a) - (c_{k-1}/c_0) z^(k-1) mod z^k;
- at every other root b of multiplicity k_b, A_0=B_0=0 mod (x-b)^k_b.

Set h=A_0(x) Q(x)y+B_0(x). For any root b the exact formal generating function is
```
L_b(exp(t h)) = Res_b exp(-P+t B_0)/[Q(1-t A_0)] dx.
```
To verify, expand separately exp(t B_0) and exp(t A_0 Q y); the j! from Phi cancels the exponential factorial and Q^j leaves Q^-1. At b!=a the chosen jets make this residue constant in t, so all positive moments vanish. At a, A_0=1 to the required precision, and B_0(a)=0. The numerator residue is a polynomial in t of degree at most k−1 (each factor B_0 has order >=1). At t=1 it vanishes: exp(-P+B_0)=exp(-P(a))(1-(c_{k-1}/c_0)z^(k-1)+O(z^k)); precisely the coefficient of z^-1 cancels. Thus division by 1-t yields a polynomial of degree at most k−2. Consequently h^m belongs to M for all m>=k−1.

Now use the single polynomial multiplier g=(x-a)^(k−1). At a, in the residue for L_a(g exp(t h)) only the constant jet of all remaining factors matters. Hence
```
L_a(g exp(t h)) = c_0 exp(-P(a))/(1-t),
L_a(g h^m) = c_0 exp(-P(a)) m! !=0 for every m>=0.
```
With H=h^(k−1), all positive powers lie in M but no g H^m does. This is the full Mathieu counterexample for every repeated-root Q, whether or not the unit is in M.

## 3. First genuine multiple-root illustration
Take Q=x^2(x-1), P=x. At a=0, c_0=c_1=-1; B_0= P(x)-P(0)-x =0 mod x² and choose B_0=0 globally. At b=1 require A_0(1)=0, while A_0=1 mod x²: choose A_0=1-x². Then h=(1-x²)x²(x-1)y. At 0, L_0(exp(t h))=Res_0 e^-x/[x²(x-1)(1-t)] =0 because c_1-c_0=0. At 1, every positive moment vanishes, while L_1(1)=exp(-1) !=0. Thus the quotient has dimension two, contains no unit, and h^m belongs to M for every m>=1, yet L_0(x h^m)=-m! for all m. This is an exact multiple-puncture hostile case, not ordinary GMC(2).

## 4. Scope
The transformed variable Q(x)y is used only inside a residue and does not define a global polynomial automorphism if Q has roots. This distinction is analogous to the [archive moving-centre proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session269_centres_ports_switches_20261111/jacobian/proof.md) retaining actual coordinate fields and the peer [weighted homogeneous rigour](https://github.com/eliottcassidy2000/each-problem/commit/26e74717176d14e1ab46bf46c51cee6170a62f06) retaining real Gaussian dependence. The multiple-root case is not a constant-Jacobian Keller pair, and neither JC(2) nor the squarefree all-Q case follows.
