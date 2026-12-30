# Marked infinity: a quadratic-jet primitive-recursive witness compiler

The question posed in [Glazer's December thread](https://x.com/ElliotGlazer/status/2138068223518228938) is stronger than a qualitative rational-solubility decision procedure: obtain a primitive-recursive bound or decision computation, rather than an unbounded search. This note supplies a uniform, explicit witness compiler on a geometric stratum; the input includes a marked rational point at infinity. It makes no claim of an unrestricted cubic solver. A useful independent peer result is [generic pentahedral trace-form reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/01d217c4a44d2f87dd83294d6859482630ad1357), which obtains an intrinsic five-site chart without starting from a rational point.

## The two-jet test

Let f in Q[x_1,...,x_n] have degree at most three, F its degree-three homogenization, z the homogenizing coordinate, and P≠0 a rational vector on F=0 with z(P)=0. Clear denominators. Define the integer polynomial coefficients in
```
F(sP+tV)=s²t L(V)+st² Q(V)+t³ F(V).
```
Here L(V) is linear and Q(V) quadratic, obtained by expansion, not inferred from a discriminant. Put H=ker L; H is the full ambient vector space if P is singular.

**Theorem.** Suppose z|H is nonzero and Q|H is nonzero. A rational affine zero of f is obtained by at most binom(n+2,2) bounded rational evaluations and linear operations, primitive recursive in the input code and the supplied P. In fact, no search over growing heights is needed.

**Proof.** Solve the linear system L(V)=0, z(V)=1 over Q to obtain an affine parametrization V=V0+Σu_i W_i, i=1,...,d, of H∩{z=1}. Since z|H is nonzero, this slice is nonempty. Homogeneity and Zariski density of H∩{z≠0} in H imply that Q restricted to this slice is a nonzero polynomial, of degree at most two. Its coefficients are uniquely detected by the set of test vectors
```
u=0, e_i, 2e_i, e_i+e_j (i<j).
```
There are 1+2d+binom(d,2)=binom(d+2,2) tests, with d≤n. Indeed the tests recover the constant coefficient, each linear and square coefficient by the two univariate values, and each mixed coefficient by subtracting the already known univariate terms. At least one test therefore gives Q(V)≠0. Take
```
R=F(V)P−Q(V)V.
```
It has z(R)=−Q(V)≠0 and F(R)=0 because L(V)=0 and the exact cubic expansion gives cancellation of the remaining two terms. Dehomogenize R by its last coordinate. In affine coordinates the resulting point is V_spatial−(F(V)/Q(V))P_spatial. This identity includes the case F(V)=0 without division by F(V). The integer/rational operations involved have explicit bounded loops in n, so the compiler is primitive recursive in the code of (f,P). This is a direct finite witness producer, not just a positive certificate recognizer.

## Exact branches and a lower-dimensional recursive case

1. A marked affine rational point is already a witness.
2. At a smooth marked point at infinity, z|H=0 iff its tangent hyperplane is the plane at infinity. The compiler deliberately does not claim anything in that branch.
3. If z|H≠0 but Q|H=0, the tangent section has all lines through P with triple contact or identically zero restriction. The simple two-jet formula cannot produce a finite third point. This is a geometric condition rather than lack of search depth. Example F=X²Y+Z³ at P=(1,0,0), tangent Y=0, Q|H=0. Yet f=x²y+1 has affine rational points, so this failure is not a NO certificate.
4. At a rational singular point P at infinity H is the full ambient space. If Q≠0 the theorem applies immediately. If Q=0 identically, F(V+sP)=F(V) for all V,s. Choose a spatial index p_i≠0, and a rational linear complement to the span of P that preserves z (for instance impose x_i=0). The affine problem is then *equivalent* to a cubic in one fewer spatial variable. Any solution projects to the complement by subtracting x_i P/p_i; every solution there is already a solution of the original. This is a literal dimension-decreasing recursion, not a height assumption.

Thus supplied rational singular directions can be processed either by an explicit witness or by an exact smaller problem. If reduction leaves an unknown singular direction or smooth chart, the global problem remains.

## What this proves about the desired complexity

The positive witness-height budget is primitive recursive in (f,P) and the decision result on the stated stratum is YES with a constructive point. To convert it to a uniform solver in f alone one still needs a bounded method of finding a suitable P (or a different branch's certificate). Neither an arbitrary finite rational-point existence argument nor termination of unbounded rational enumeration supplies that bound. A primitive-recursive decision procedure need not itself be a primitive-recursive rational witness-height bound; the latter is a sufficient condition, not an automatic consequence. The linked Laver-style proposed cutoff would need its own validity and complexity proof.

## Three archive bridges

- [Pin-grid citation repair](https://github.com/eliottcassidy2000/math/commit/165afec68eeab5d7a4bc00a14e8e498fc6502a3c): replace an unmarked existential direction with the actual finite unisolvent grid.
- [Tangent versus actual deformation](https://github.com/eliottcassidy2000/math/commit/61efa9fb4fcd0fde9e071f4e4f3ff7bc0c317b35): the linear tangent equation alone is insufficient; the surviving quadratic jet supplies a real point.
- [Finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151): a nonzero coefficient must produce a named grid witness, rather than merely a congruence obstruction.

The peer's pentahedral reconstruction supplies a finite five-site bank; the new test asks for a rational marked point in an infinity section of a chart and preserves its affine denominator. A prime-to-three extension alone does not supply rational descent. A next concrete problem is whether the finitely many conjugate rank-two polar directions can yield a marked point satisfying the jet conditions over Q or supply a bounded quadratic-extension secant descent. This is not a solved implication.
