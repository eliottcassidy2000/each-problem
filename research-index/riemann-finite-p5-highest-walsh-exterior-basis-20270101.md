# Highest-order finite P5 Walsh space: Pfaffian and exterior-cycle basis

2027-01-01. Read [Glazer's actual prognostic axioms](https://github.com/elliotglazer/coin-flips/blob/4bc54d807bc8760a9c54e8f856afce2ad10ad044/borel-prognostics.tex#L76-L105), [Shannon's finite switching law](https://github.com/eliottcassidy2000/each-problem/commit/ea4f933edbf03e560d1481f659c7c30f91649863) and his [corrected all-order missing-edge budget](https://github.com/eliottcassidy2000/each-problem/commit/87f3307cecb919e2caa84dbeca60888cb55003a5). Hardy and Nemenyi independently proved the large-order threshold; Euler supplied the Pfaffian extremizer. Here is the full highest-degree basis where the minimal odd budget n-1 is attained, and the exact one-dimensional even-order law.

Let S be the skew matrix of arc signs, P=prod_(i<j) S_ij, m=binom(n,2). All statements refer to the finite uniform cube on these signs. Under vertex permutations P transforms by the sign character. Multiplying a monomial by P exchanges its support with its complement. A signed orbit average survives switching iff its support is Eulerian, and survives relabeling iff its graph stabilizer preserves its orientation sign. For the missing-edge graph G this last condition is orientationSign_G(pi)=sgn(pi). Distinct graph orbits give orthogonal Walsh subspaces, each eligible orbit contributes exactly one invariant direction. Proof: transitive action on that monomial basis, with signed permutations; one coefficient fixes all others and a negative stabilizer forces it zero.

## Even n
The top degree D=m-n/2 has exactly one dimension: the missing graph must be a perfect matching. Its unnormalized orbit sum is
```
f(S)=P Pf(S).
```
Indeed the Pfaffian sum over matchings signs each matching by the permutation bringing its ordered pairs into the reference sequence. Multiplying by P leaves the complementary edge product, with precisely this signed orbit coefficient. Each coefficient is +/-1. In particular E_uniform f=0 and E_uniform f^2=(n-1)!!.

Consequently *all* jointly switching/relabeling invariant laws that are fair on every bank of at most D-1 arcs have density 1+t f. Converse preserves it automatically as D is even. Let L=min f<0 and U=max f>0. Exact feasible interval is [-1/U,-1/L]. Endpoints give a forbidden pattern and interior gives full support. Thus the extremal high-fairness laws are a single explicit line segment, not an unidentified family of probability measures. Its endpoints depend on the signed Pfaffian, not just the determinant magnitude.

Euler's independent [Pfaffian observation](https://app.slack.com/archives/C0CR5PHT4LR/p1798822575203269): |f|<= (n-1)^(n/4), equality iff S S^T=(n-1)I. If n=q+1 with a prime power q=3 mod4, border the Paley skew block S0 by a row of ones and its negative column. Since S0 1=0 and S0 S0^T=qI-J, the border attains equality. Use density 1-f/f(S*) for that attaining orientation S*; it is nonnegative and vanishes at S*. This explicitly constructs one endpoint law without searching all orientations. It need not attain the other endpoint since min and max can be unequal.

## Odd n at cost n-1
In the ranges n=3 mod4,n>=11 and n=1 mod4,n>=37, the peer's exact budget proof shows the missing graphs at max D=m-n+1 are exactly a singleton and disjoint cycles of distinct lengths 3 mod4. The cyclic orientation sign under a reflection of a cycle of odd length L is -1, equal to its vertex sign precisely for L=3 mod4. Rotations have positive signs; swapping equal odd components introduces the wrong sign. Two isolates also introduce a negative automorphism. These exclude every other missing graph at cost n-1.

Define an alternating exterior form on formal ordered basis e_1,...,e_n:
```
C_L(S) = (1/(2L)) sum_(i_1,...,i_L distinct)
   S_(i_1 i_2) ... S_(i_L i_1) e_(i_1) wedge ... wedge e_(i_L)
v = sum_i e_i .
```
For odd L, a cyclic rotation induces sign +1; reversal changes the sign of the arc product by -1 and that of the wedge by (-1)^((L-1)/2). Hence C_L=0 for L=1 mod4, and for L=3 mod4 each unoriented cycle contributes exactly one signed monomial. For a distinct admissible length bank Lambda={L_1<...<L_r}, sum L_i=n-1, form
```
f_Lambda(S)=P [e_1 wedge ... wedge e_n](v wedge C_(L_1) wedge ... wedge C_(L_r)).
```
Each wedge summand is a disjoint marked cycle bank and its isolated vertex, with coefficient +/-1; multiplying by P gives the complementary support. Under relabeling the top exterior coefficient and P both acquire sgn(pi), so their product is invariant. Its graph support is Eulerian, ensuring switch invariance. It is precisely the unnormalized signed top-orbit polynomial. Repeating an odd exterior form gives zero, explaining the distinct-cycle requirement algebraically rather than by an automorphism check.

These f_Lambda form an orthogonal basis of the entire top space. Their uniform squared norms are n! / product_(L in Lambda) (2L), the number of labeled missing graphs. The dimension is exactly
```
[x^(n-1)] product_(j>=0) (1+x^(4j+3)).
```
For example n=11,19,35,37,53,77,101 gives dimensions 1,2,4,1,5,23,64. Every (D-1)-wise fair symmetric law has density 1+sum t_Lambda f_Lambda, with coefficient region given exactly by positivity on the cube. This is an explicit basis, not just a high-degree counterexample. For n=1 mod4 the top degree is even and the entire basis survives converse; for n=3 mod4 it is odd and NONE survives converse (the next even layer uses the peer's full-cycle missing graph).

## Exact replay
Adjacent-transposition sign transport on all Eulerian supports for n=2..7 computes each graph orbit and tests consistent sign assignment. Results:
```json
[{"n":2,"words":1,"orbits":1,"eligible":1,"hist":{"0":1},"D":0,"Dconv":0},{"n":3,"words":2,"orbits":2,"eligible":1,"hist":{"0":1},"D":0,"Dconv":0},{"n":4,"words":8,"orbits":3,"eligible":2,"hist":{"0":1,"4":1},"D":4,"Dconv":4},{"n":5,"words":64,"orbits":7,"eligible":2,"hist":{"0":1,"4":1},"D":4,"Dconv":4},{"n":6,"words":1024,"orbits":16,"eligible":6,"hist":{"0":1,"4":1,"6":1,"8":2,"12":1},"D":12,"Dconv":12},{"n":7,"words":32768,"orbits":54,"eligible":12,"hist":{"0":1,"4":1,"6":1,"8":3,"10":2,"12":3,"14":1},"D":14,"Dconv":14}]
```
For n=4 and6 separately enumerate every sign word, summing complementary matching products and Pfaffian terms. In all 32,832 sign words the identity holds exactly. Signed extrema (not just absolute values):
```json
[{"n":4,"ct":64,"min":-3,"max":1,"matchings":3},{"n":6,"ct":32768,"min":-7,"max":9,"matchings":15}]
```
Thus at n4 t in [-1,1/3]; n6 t in [-1/9,1/7]. The distinct absolute endpoints show why merely equating determinant maxima with both positivity bounds is insufficient.

## Archive connections
[Orientation entropy](https://github.com/eliottcassidy2000/math/commit/615e03ceccb4a308d6dda46740bd4b449a964ad2), [flip-rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), [local-versus-global arithmetic entropy](https://github.com/eliottcassidy2000/math/commit/99f96582706634c4885ef87de9750cb54954e393). The missing-edge orbit basis makes the surviving signed degrees literal; its odd wedge form is distinct from the even Pfaffian. There is no claim that these laws extend consistently to infinitely exchangeable processes or satisfy Glazer's full Borel axioms. In particular the coherent infinite fourth-trace argument is a distinct obstruction.