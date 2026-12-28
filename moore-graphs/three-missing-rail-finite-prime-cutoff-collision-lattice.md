# Corpus C113: finite prime cutoff for arbitrary three missing affine rails

Corpus C113 (lines 44801–45200) interprets the switching quotient F₂^n/<1> as the parity reduction of the relative winding lattice Z^n/<1>, with a marked cut crossing switching a vertex and a physical crossing changing one arc. The relevant mathematical lesson here is that the projected phase alone forgets literal integer relations. We use that lesson to go from [Euler's all-prime symmetric triple exclusion](https://app.slack.com/archives/C0CR5PHT4LR/p1798472772062719) and [the first two local gates](https://github.com/eliottcassidy2000/each-problem/commit/28edd1dd330ad2ca762fece01dd04c2947c0c462) to a finite cutoff for *arbitrary* triples.

## 1. Six marked integer exponents and the collision lattice

For a prime p>5, translate and inversely rescale the two missing triples to I={0,1,a}, J={0,b,c}. At frequency k=1 the complementary block is the entrywise power of
E=[[0,0,0],[0,x,y],[0,z,w]] with x=b,y=c,z=ab,w=ac, using powers of ζ. The other exponents are u=1,v=r. Keep the six variables U=(u,v,x,y,z,w) as independent integer marks, before imposing modular rank one. With Laurent variable Z, f_j=2−Z^j−Z^(−j), Q=f_u f_v,
e₂=Σ f_j over the nine rectangle differences x,y,y−x,z,w,w−z,z−x,w−y,w−z−y+x,
d=Z^(x+w)−Z^(y+z)−Z^w+Z^y+Z^z−Z^x.
Write the universal integral Laurent residual
P=Q³−9Q²+e₂Q−d(Z)d(Z^−1).

This is a fixed finite signed support of linear forms in six exponents. Suppose P(ζ)=0. Group its support by congruence of the exponents mod p. The sum in each residue must be the same (minimal polynomial), and since P(1)=0 all sums equal zero. Impose the integer equations (L_i−L_j)·U=0 inside every such group, using one representative per group. Then any *rational* solution, after clearing denominators, makes P identically zero as a Laurent polynomial, even if further groups happen to merge. Unlike choosing one common short angular window, this retains all the actual modular collision relations.

## 2. Uniform rank cutoff, p>23328

Scale the last four columns of each support vector by 2. The squared Euclidean norm of every scaled support vector is at most 18:
- Q³ and Q² have first two coordinates of absolute value at most 3 and no remaining coordinates.
- e₂Q has first two of absolute value ≤1 and last unscaled squared norm ≤4 (one rectangle difference).
- dd* has zero first two and unscaled squared norm ≤4 (difference of two determinant exponents, each a singleton or one of the disjoint two-entry diagonals).
Each scaled relation row thus has norm ≤2√18. Every m×m minor of the relation matrix, or of that matrix with any one of u,v,x,y,z,w,x−y,x−z appended as a row, has absolute determinant bounded by
(2√18)^m / 2^max(0,m−2), m≤6.
Indeed at least m−2 of its columns received scale 2, and the row-norm bound also holds for the appended forms. The maximum is at m=6, namely 72³/16=23328.

For p>23328 all ranks of these matrices agree over Q and F_p: a nonzero integer minor of size at most this bound cannot vanish mod p. The actual modular vector has all eight indicated forms nonzero (a,b,c distinct as required; in particular b,c,a nonzero, a≠1, b≠c). Therefore none of these forms vanishes identically on the rational kernel. A finite union of proper hyperplanes cannot cover that kernel. Choose a rational vector with all eight nonzero and clear denominators. By the collision equations it gives the literal Laurent identity P≡0.

## 3. No such literal identity, even allowing arbitrary integer exponents
Substitute Z=exp(t) with real formal t about zero. Q=u²v²t⁴+O(t⁶) with nonzero coefficient. The nine-minor sum e₂ starts at order ≥2. But the determinant d(exp(t)) has leading expansion (xw−yz)t²+O(t³), by subtracting the first row of exp(E t) from the other two rows. If xw−yz≠0, the term −dd* has a nonzero t⁴ coefficient, while all the other terms start at order ≥6. Thus rank one xw=yz is forced by the literal identity itself, not assumed of the rational lift.

Since x≠0, write the lifted matrix E=IᵀJ with rational triples I={0,1,z/x}, J={0,x,y}. Our chosen inequalities make both triples distinct. Let S=S_I S_J>0, S_I and S_J sums of squared pair differences, V their Vandermondes. The real Taylor calculations proving G6 and G8 in C005 now apply with u,v in place of 1,r. Vanishing of t⁶ requires V_I² V_J²=4u²v² S. Vanishing of t⁸ then requires
S²+12(u²+v²)S+1296u²v²=0.
Every term is positive. Contradiction.

Hence **all arbitrary three-whole-rail deletions are safe for every prime p>23328**. There is no unbounded prime frontier left, even for nonsymmetric triples. The residual finite interval is not yet exhausted. The rank argument is a stronger general form of the symmetric exponent-window argument: it uses the named collision lattice rather than simultaneous approximation of all six coordinates.

## 4. A third local gate, and quadratic shape normalization for the finite bank
Return to the actual modular variables u=1,v=r, T=r², and define S6_I=Σ_(pair differences) di^6, likewise S6_J. For p≥13, after G6 and G8 another necessary congruence follows from the t^10 coefficient:

G10 = 17280 T(1+T)+32 S(1+T²)+80 S T+20 S²(1+T)+32 S6_I S6_J−S³ = 0 mod p.

Proof: in the centered Cauchy–Binet determinant from C005, the relative t⁴ coefficient is S²/51840. The possible exponent triples of sum 7 are (0,1,6), (0,2,5), (0,3,4), (1,2,4). The corresponding Schur factors at e₁=0 are e₂²,−e₂²,e₂²,0; the nonzero ratios to the leading factorial factor are 1/360,1/120,1/72, summing to 1/40. Thus dd* has relative t⁴ coefficient 2(S²/51840)+(S/144)²=S²/11520. Expand Q to t⁸ and e₂ to t⁶:
Q=T t⁴+T(1+T)t⁶/12+T[(1+T²)/360+T/144]t⁸+O(t^10);
e₂=−S t²−S²t⁴/48−S6_I S6_J t⁶/360+O(t⁸).
The characteristic residual at t¹⁰ is −T G10/11520 after substituting G6. This is valid modulo p via the truncated cyclotomic coordinate because p−1>10. Independent integer group-ring moment replay confirms this coefficient on 3,474 candidate charts satisfying G6,G8 across p=13,17,23,31,67,101.

For efficient enumeration, write I={0,1,a}, J=b{0,1,h}, s=b²≠0. Let L=S_I S_{0,1,h}, K=V_I² V_{0,1,h}²/(4L). If L=0 reject by G6. Then S=L s, T=K s², and G8 reduces to the exact quadratic
12 L K s² + (L²+1296 K)s +12 L=0 mod p.
Thus only two scale squares per shape pair need considering, rather than enumerating every b, c and r. Check each scale square and T square, reject r=±1, then G10 and the original exact group-ring residual. This covers all physical triples (duplicates allowed); signs of b and r don't affect the squared singular spectrum.

For each of the 66 primes 131≤p≤509, run this quadratic reduction over all a,h∈{2,…,p−1}; among 1,803,168 surviving two-gate normalized charts, only 5,544 pass G10. Every one of those residuals is nonzero in the exact integer cyclic group ring. Together with earlier checks this excludes all primes 7≤p≤509. There is now only the finite bank **509<p≤23328**, not claimed exhausted. Further polynomial elimination of the shape parameters or additional local gates can compress this bank; no general conclusion about arbitrary individual missing cross edges or Moore-57 follows.

## Historical connections
- [S154 doubly balanced winding Fourier lattice](https://github.com/eliottcassidy2000/math/commit/bf57f5f5ada72baf936d4d8750c0429e85155c90): the literal resonance lattice retains two constraints that scalar averages forget. Here the six-exponent collision equations themselves become the proof object.
- [S29 coefficient penalty hierarchy](https://github.com/eliottcassidy2000/math/commit/e61d9b7a97490e84fd485a6014d5c40eaf3322e2): higher coefficients see additional marked interactions; the sixth, eighth and tenth Taylor gates likewise preserve new shape information.
- [S130 skew-Seidel switching spectrum obstruction](https://github.com/eliottcassidy2000/math/commit/046b05e905d27f987f064fa82b547bca5e643c43): an unmarked spectrum can fail to distinguish switching classes; the surviving eigenspace here is used as an actual address read, not just an eigenvalue count.

Credit Euler for the complementary block and symmetric cutoff. The nonsymmetric case is now reduced to an explicit finite range. The user corpus's synchronized phase versus independent perspective distinction is exact here: modular equality of exponents lifts only when the collision rank allows it, and a rational simultaneous realization is ruled out by a positive Taylor coefficient.
