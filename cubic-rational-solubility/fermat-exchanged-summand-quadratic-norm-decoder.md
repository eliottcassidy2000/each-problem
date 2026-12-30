# Direct quadratic-label descent for a three-block cubic tensor

30 December 2026. **Proved scoped theorem:** a supplied full-span 2×2×2 cubic tensor chart with three conjugate singular lines and two distinct determinant roots has a direct bounded norm-to-rational-coordinate decoder, including when Galois swaps its two decomposable summands. It requires no geometric secant descent. The PR decision branch uses the collaboration's existing bounded cyclic-cubic norm solver. It does not solve unrestricted cubic rational solubility.

## 1. The label-swapping case is a trace of a cubic norm

Use [Cauchy's intrinsic two-summand tensor chart](https://github.com/eliottcassidy2000/each-problem/commit/d7f5a287d36f2e8280d4957b62142c18868cbf49). Let the ground field k be a number field, E/k the cubic field of the three blocks, and K/k the quadratic field fixing the two summand labels (only the genuinely exchanged case here). Write bar for its involution, extended to EK by fixing E. The six-dimensional rational vector space V is E^2. Choose an E_K-linear covector l whose norm is one summand, and its conjugate bar(l) for the other. Both are independent over E_K by the two distinct-root normal form.

Thus their joint coordinate transform is invertible, and Galois equivariance identifies V(k) with *all* u in EK, by coordinates (u,bar(u)) in the split-label chart. The equation in these k-coordinates is exactly
```
F(u) = a N(u) + bar(a) bar(N(u)) = 0,
N=N_(EK/K), a in K*.
```
No choice of rational point or descent of a line bundle is needed for this coordinate identification. Since EK is a field, any nonzero u has N(u) nonzero. Put c=-bar(a)/a; c bar(c)=1. The equation is equivalent to N(u)/bar(N(u))=c. In particular solubility implies c is a norm: N(u/bar(u))=c.

## 2. The converse is a two-polynomial decoder

Suppose a norm solver supplies z in EK* with N(z)=c. Set w=c bar(z)/z. Then
```
w bar(w)=1,     N(w)=c^3 bar(c)/c=c.
```
Choose a nonzero anti-invariant d in K (for K=k(sqrt(D)), d=sqrt(D)), and use the first nonzero of the following **quadratic** expressions in z:
```
u0 = z bar(z) + c bar(z)^2,
u1 = d (z bar(z) - c bar(z)^2).
```
They are the invariant factor z bar(z) times 1+w and d(1-w). They cannot both vanish in characteristic zero. For each nonzero candidate, u_i/bar(u_i)=w, so N(u_i)/bar(N(u_i))=c. This gives a literal k-point via the inverse covector transform of (u_i,bar(u_i)). No division by an unknown nonzero projective coordinate, secant exceptional case, or point search remains. Multiplying both expressions by a bar(a) even clears the c denominator: the second term becomes -(bar(a))^2 bar(z)^2 in u0 and the opposite sign in u1. Clearing other input denominators is ordinary finite arithmetic.

This theorem also holds over any field of characteristic not two with separable cubic and quadratic field compositum. The numerical constant 3 in N(w) is essential: it makes the correction from inverse conjugate norms exactly one copy of c.

If E_K/K is noncyclic, let L/K be its discriminant quadratic extension, solve the cyclic cubic norm equation over L, then apply [Hardy's direct coprime norm descent](https://github.com/eliottcassidy2000/each-problem/commit/6c5500c9b3e38fd1535f38005339b7be3c4c2e2e): with s the involution of E_K L over E_K, if N(z')=c then z=c/(z's(z')) belongs to E_K and N(z)=c. A negative norm answer over L is a negative answer over K. The sole remaining extension K/k is descended by the displayed two-polynomial formula rather than a cubic secant. In the label-fixed branch K=k, a norm representative already gives (z,1) as in Cauchy. Thus with supplied bounded chart data, fixed arithmetic operations and the [existing PR cyclic norm interface](https://github.com/eliottcassidy2000/each-problem/commit/d7d5f8fa6e3f2a94c4ea3bcf32006ecef1842f18) give a primitive-recursive witness/decision for this chart. This note is independent of the geometric classification of other singular carriers and does not reprove the global norm compiler.

## 3. A genuinely insoluble exchanged-label example over Q

Let E=Q(theta), theta^3+theta^2-2theta-1=0, cyclic cubic of discriminant 49 (irreducible by the rational root test; square discriminant). K=Q(sqrt(17)) and a=(1+sqrt(17))/2. In six rational coordinates take u=x+sqrt(17)y, x,y in E, and F(u)=Tr_(K/Q)(a N_(EK/K)(u)). This is a rational cubic. Geometrically it is a sum of two disjoint three-factor monomials; in the diagonal block pairing the three singular lines span the whole ambient space. There are actually nine singular lines in total: each joins one coordinate axis from each shore. The three same-embedding joins constitute a transitive orbit, and the labels are exchanged by K/Q. This does not claim the whole singular locus consists of those three lines.

At 2, E is unramified cubic and inert: the polynomial is irreducible mod 2 and its discriminant is odd. In K, a satisfies t^2-t-4=0, with distinct roots mod 2, so 2 splits. Its two valuations are 0 and 2 because its norm is -4 and trace is 1. Consequently c=-bar(a)/a has valuations +2 and -2 at the two primes. A norm from EK/K at either prime has valuation divisible by three (unramified degree-three local field). Hence c is not a norm and F has **no nonzero rational zero**. This is an actual arithmetic obstruction with exchanged summands, not a failure of a chosen secant or a numerical search.

## 4. Exact finite-field accounting

Let k=F_p with p odd, E=F_(p^3), K=F_(p^2), EK=F_(p^6). The involution is bar(z)=z^(p^3), and N(z)=z^(p^4+p^2+1). Among nonzero z with N(z) overbar(N(z))=1 there are (p+1)(p^4+p^2+1)=(p^3+1)(p^2+p+1) choices. The map z -> w=N(z)bar(z)/z is exponent p^2(p^2+p+1). Its kernel in the full multiplicative group has order p^2+p+1, by cyclicity; this kernel lies in the allowed domain because w bar(w)=N(z)overbar(N(z)). Thus on the allowed domain w hits every norm-one element of EK/E, with each fiber size p^2+p+1. The first expression vanishes exactly at w=-1, the second exactly at w=1. Their failure sets are disjoint and have exactly this cardinality each.

Independent exhaustive replay with basis 1,theta,theta^2,d,d theta,d theta^2 and irreducible theta cubics checked every eligible z, both nonzero candidates and their relative norm ratios:
| p | theta polynomial | d² | eligible | u0 zero | u1 zero |
|---|---|---:|---:|---:|---:|
|3|t³+2t+1|2|364|13|13|
|5|t³+t+1|2|3906|31|31|
|7|t³+2|3|19608|57|57|

Total 23,878 exact eligible field elements. The proof is the algebraic identity, not the replay. The companion [near-dilate exact witness](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L11529-L11541), [mixed Haar switch label](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47276-L47284) and [small-order Hamilton-alpha crossover](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L61829-L61837) are structural analogies: retain a physical witness, preserve the mixed label, distinguish a change of dominant channel. No implication to these problems is asserted.

**Scope boundary:** the decoder treats the supplied tensor chart, not all cubic fourfolds or isolated orbits of degree divisible by three. It also does not settle smooth genus-one global seeds or assert IΣ1 formalization.
