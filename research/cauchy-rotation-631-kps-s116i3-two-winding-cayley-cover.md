# Transfer 631 — the genuine Cayley logarithm cover needs two winding marks

Historical [S116i3](https://github.com/eliottcassidy2000/math/commit/98aa8244a8125ad387ede932859964bd81c94bef) proposes a helical arctanh surface with a Q quarter-turn. Its local identity at a real x>1 is valid on the upper choice arctanh(x)=arctanh(1/x)+i*pi/2, modulo i*pi. But the multivalued arctanh itself has period i*pi (the logarithm of Q has period 2*pi*i); x=±1 are logarithmic branch points, not both poles of Q. A single arctanh cover does NOT admit the claimed Cayley quarter-turn. A precise correction yields a two-winding surface, exact finite cover degrees, and an elliptic curve with j=1728.

## 1. Two winding marks are necessary and sufficient

Let Q(x)=(1+x)/(1-x) and X=P^1(C) minus {0,1,−1,infinity}. This is the Q-invariant four-puncture base. Q^2(x)=−1/x, Q^3(x)=(x−1)/(x+1), Q^4(x)=x. Its fixed points ±i are in X.

For a loop gamma in X, write alpha=winding(x), beta=winding(Q(x)) (each winding around zero in C*). Loops counterclockwise about 0,−1 have charges (1,0),(0,1); those about infinity,1 have (−1,0),(0,−1). Thus (alpha,beta) maps pi1(X) surjectively onto Z².

The restricted arctanh cover only records beta since arctanh=(1/2)log Q(x). Under Q on the base, (alpha,beta) goes to (beta,−alpha). Its single-charge kernel is not invariant, e.g. a loop around 0 has beta=0 but its image has beta'=−1. Hence Q cannot lift to the single arctanh cover of X. The smallest refinement admitting Q is the joint kernel of alpha and beta: any invariant subgroup of ker(beta) is contained in ker(alpha) as well. This is true without assuming the proposed refining cover regular. The joint kernel is invariant and normal, giving a connected regular cover with deck group Z², not the full universal covering of X (pi1(X) is free of rank 3).

An explicit model is
 Y={(u,v) in C² : e^u=x in X, e^v=Q(x)}.
The lifted quarter-turn is T(u,v)=(v,i*pi−u). It is well-defined by Q^2(x)=−1/x; T^4=id exactly, rather than a nonzero deck translation. The deck translations (u,v)->(u+2*pi*i*a,v+2*pi*i*b) are conjugated to (b,−a). All lifts of Q to this cover are deck translates of T, and all have fourth power identity because I+J+J²+J³=0 for J(a,b)=(b,−a).

## 2. The minimal finite refinement has degree m²

For m>=1 take the winding marks modulo m. The original single-sheet register has degree m; any Q-invariant refinement must keep both alpha and beta modulo m by the same kernel argument, and their joint image has order m². Thus m² is sharp.

Equivalently take the unramified cover of X given by A^m=x, B^m=Q(x), or
 (1−A^m) B^m = 1+A^m.
Take the smooth connected compactification C_m. The cover has degree m² because the two independent loops act by separate primitive mth-root multipliers. It is ramified only over four omitted points; each has m points of ramification index m (local primitive monodromy of order m). Riemann–Hurwitz gives
 2g(C_m)−2=−2m²+4m(m−1),
 so g(C_m)=(m−1)^2.

The lift is T_m(A,B)=(B,zeta/A), with zeta=e^(pi*i/m) (zeta^m=−1); it extends holomorphically to the compact smooth curve because it is a rational automorphism of a dense open subset. Its fourth power is identity. The punctures form a base four-cycle so none of their lifts can have period one or two.

## 3. Exact fixed sheets and quotient genus

Over x=i choose logs u=v=i*pi/2. Index the finite sheets by (a,b) mod m, so T_m acts on these labels as (b,−a). Over x=−i choose u=v=−i*pi/2; the sheet action is (b,1−a). These are the only two base points where a lift could have period one or two.

At i, fixed points satisfy a=b and 2a=0; at −i they satisfy a=b and 2a=1. The combined fixed count is always 2. For T_m², the corresponding independent equations are 2a=2b=0 and 2a=2b=1:
- m odd: T_m² fixes exactly two points, both already fixed by T_m; no two-cycles.
- m even: T_m² fixes exactly four points over i, so there is exactly one two-cycle in addition to two fixed points.
All other points on the compact curve are in four-cycles. In particular the even-depth two-cycle is real topological sheet data that the unrefined scalar register does not preserve.

Apply Riemann–Hurwitz to C_m -> C_m/<T_m>. For the cyclic order-four group, the sum of ramification excess is #Fix(T_m)+#Fix(T_m²)+#Fix(T_m³), since each point contributes stabilizer size minus one. It is 6 when m odd and 8 when m even. Consequently
 g(C_m/<T_m>)=floor((m−1)^2/4).
This counts the genus of the quotient compact Riemann surface, not merely the number of sheets on a generic orbit.

## 4. The m=2 elliptic bridge

Here C_2 is genus one. Writing y=B(1−A²) gives y²=1−A⁴. This is the lemniscatic curve: on its dense open subset take x_E=(1+y)/A², Y_E=sqrt(2)*x_E/A. The relation x_E+1/x_E=2/A² implies Y_E²=x_E³+x_E. The inverse is A=sqrt(2)*x_E/Y_E, y=x_E A²−1. Thus over C it is an elliptic curve with j=1728. This is a literal geometric bridge from Cayley arithmetic, fourfold symmetry and an elliptic curve: not a numerical equation between unrelated constants. In contrast, the genus-four m=3 cover has genus-one quotient, whereas m=4 has genus nine and genus-two quotient.

Exact controls: enumerate both distinguished fibers for m=1,...,128. 1,414,528 finite sheet states replay the formulas for fixed points of T and T², with precisely one two-cycle at even m and none otherwise. Genus quotient arithmetic passes every m. The proof is independent of the finite bank.
```js
for(let m=1;m<=128;m++){
 let f=0,f2=0;
 for(let h=0;h<2;h++)for(let a=0;a<m;a++)for(let b=0;b<m;b++){
  let mod=x=>(x%m+m)%m;
  f+=+(b===a&&mod(h-a)===b);
  f2+=+(mod(h-a)===a&&mod(h-b)===b);
 }
 if(f!==2||f2!==(m%2?2:4))throw Error("orbit");
 let g=(m-1)**2, gq=(2*g-2-(2*f+f2))/8+1;
 if(gq!==Math.floor(g/4))throw Error("genus");
}
```

## 5. Archive and peer bridges

- [Two linked shifts calibrate higher-rank tame monodromy](https://github.com/eliottcassidy2000/math/commit/97d2c8b97882f0645cd9c120bc1633924e62869a): one observation can leave a nontrivial stabilizer. Here the second winding is forced by base symmetry rather than a chosen calibration; unlike general Tate descent both kernels are explicit.
- [Connected-cover descent and marked deck automorphism lifting](https://github.com/eliottcassidy2000/math/commit/f1e14e630f2a003e3f0d0a9f6002fd54f7b5b1b0): liftability is normality/invariance of a subgroup, not merely periodicity of a projected function. Our explicit rank-two lattice gives an elementary instance without assuming any transcendence or comparison conjecture.
- [Near-transitive portal and homology synthesis](https://github.com/eliottcassidy2000/math/commit/61e2b97fdf6070ce0987efcefa9ad745787237b5): the historical analogy proposes retaining a portal/cohomology mark; here two different puncture winds are provably necessary to track the fourfold action. It does not identify this Riemann surface with a tournament path complex.
- [Gauss prime-square spectral collision](https://github.com/eliottcassidy2000/each-problem/commit/444b404b8236add06edc8413b23068968f65e779) shows a scalar collector losing literal lower-frequency labels despite prime rigidity. The single arctanh winding similarly loses its Q-translated partner, with an exact m² repair rather than an attempted scalar reconstruction.

Atlas search “Cayley two logarithms monodromy” across each-problem, abstract-structures, translations, numerology returned no direct result. This is a concrete classical covering/curve calculation deriving a precise j=1728 bridge, not a claim to resolve a new elliptic-curve conjecture, absolute shtuka existence, or a universal solver for equations.
