# The proposed Laver height bound: exact coefficient-core reduction and guarded witness compilers

30 December 2026. Mathematical response to the proposed bound H₃(S)<q(S+5), where S is the sum of the absolute integer coefficients of an affine polynomial of total degree ≤3, height is the maximum of absolute reduced numerators and positive denominators, and q(k) is the first Laver table index whose first-row period reaches 2^k. This is an audit and partial proof, not a complete general algorithm for rational zeros.

## 1. The actual finite coefficient register

Remove inactive variables. At most 3S variables can occur, because each nonzero integer monomial consumes at least one unit of coefficient mass and has at most three distinct variables. Pad absent variables with zero. Modulo variable renaming there are finitely many possibilities, all contained in a finite dense monomial list on 3S named variables. Set H₃(S) to the largest minimum rational witness height among soluble polynomials in this list (include x=0 to make the set nonempty); this is a well-defined finite number.

A recursive cubic decider gives a recursive H₃(S): enumerate every coefficient vector, decide each, and for soluble entries search witnesses in increasing height until success; take maximum. Conversely a recursive bound on H₃ gives a decision and witness algorithm by finite search. A Boolean primitive-recursive decider alone does not turn that unbounded witness search into a primitive-recursive one. A primitive-recursive witness compiler does give a primitive-recursive bound by bounded enumeration and maximum; a primitive-recursive bound gives both a primitive-recursive decision and a primitive-recursive witness compiler. Keep these three claims distinct.

## 2. A whole class satisfies the exact +5 bound with room

If the polynomial uses an active variable x with individual degree 1, write p(x,y)=A(y)x+B(y), where A is nonzero of total degree ≤2. There exists y∈{−1,0,1}^m with A(y)≠0: induct on the number of variables and use that a univariate degree ≤2 polynomial vanishing at three distinct points is zero. Then every coordinate has height ≤1 except x=−B(y)/A(y), with numerator and denominator at most S, since monomial evaluations on this grid have absolute value ≤1. This is a bounded witness compiler even without initial knowledge of solubility.

If the polynomial has a rational affine linear factor, either p(0)=0 or some coordinate axis contains a rational root of this factor. Restricting to that axis gives a nonzero univariate polynomial whose constant term is p(0)≠0 and coefficient ℓ1 norm ≤S; the rational-root theorem bounds the reduced numerator by |p(0)| and denominator by the absolute leading coefficient, both ≤S. This includes all reducible cubics over Q, and all soluble univariate cubics (including the root zero case). Thus, on these branches and conditional only on q being defined, the conjectured inequality is unconditional: q(k)≥k because the period of a table with 2^s entries is ≤2^s.

For a nontrivial remaining hard core, each active variable must occur squared or cubed in at least one monomial. A monomial of total degree ≤3 can provide this higher-degree mark for at most one variable, so **the hard core has at most S active variables**, rather than 3S. This is a sharper finite compression, not a bound on rational points of the remaining geometrically integral cubics.

## 3. A second primitive-recursive branch without algebraic factor coefficient search

Homogenize a Q-irreducible affine cubic to F(X,w). If it is geometrically reducible, the characteristic-zero irreducibility implies three distinct conjugate linear factors L_i permuted transitively; a rational point on F must vanish on all three factors. This follows by applying Galois automorphisms to one vanishing factor. The constant variable w=1 retains affine solubility.

Define the linear map
```
v ↦ D_v F(X,w) = Σ v_i ∂_i F
```
into homogeneous quadratics. Over a splitting field, D_v F=Σ L_i(v)∏_{j≠i}L_j. The three quadratic cofactors are linearly independent: restrict to the plane L_i=0 and choose a point avoiding the other two planes. Hence the kernel is exactly the common vanishing space of all three L_i, and is defined over Q. Solve D_v F=0, v_w=1 by rational linear algebra. If consistent this produces a point, otherwise no rational affine point exists in this branch. For arbitrary F a solution of the same system still certifies a root by Euler's identity, but inconsistency is only a negative result under the stated factorization guard.

The coefficient matrix of the derivative map is integer with entries ≤3S in magnitude and rank ≤3 in the conjugate-plane case. If consistent, set free coordinates to zero and solve some square full-rank subsystem for at most three dependent variables by Cramer's rule. Numerators/denominators are bounded by 3!(3S)^3 (include height 1 for the fixed homogenizer). This is an explicit primitive-recursive bound for this branch, independent of n. It is **not** asserted to satisfy the exact offset +5 merely by saying that q grows fast; that comparison needs a separate quantitative theorem. A direct rational kernel search doesn't need to factor F over a number field to verify its positive output.

## 4. Exact logical implication of the Laver source

[Dehornoy's primary survey, periods section](https://dehornoy.lmno.cnrs.fr/Surveys/Dgs.pdf#page=37) and [Roger Hu's checked reflection/growth source](https://github.com/Rogerhu12/laver-reflection/blob/90b46bfe40481994ea73a3d79de9dd3b9ff8423b/README.md), including [Growth.lean](https://github.com/Rogerhu12/laver-reflection/blob/90b46bfe40481994ea73a3d79de9dd3b9ff8423b/LTF/Transfer/Growth.lean), distinguish the finite calculation of a named table (primitive recursive) from the unbounded minimization defining q. The source states the implication in PA+LT: for a program provably total in its stated reflection theories, eventually its output on all inputs x≤k is less than q(k)−1. This was source-read, not independently kernel-replayed. The unbounded-period hypothesis LT is essential, not a known elementary terminating bound. In particular if the usual inverse-period function is total and dominates every primitive-recursive function, it is not primitive recursive.

If a total cubic decider is proved in one of those source theories, the finite enumeration generating H₃ is provably total in that same theory. Its direct application to the growth theorem gives H₃(S)<q(S) for sufficiently large S. Since q is nondecreasing and unbounded, the finitely many small S can be absorbed into **some constant offset C**, yielding H₃(S)<q(S+C) for all S. Neither the proof source's eventual domination nor the finite maximum argument identifies C=5. Conversely if H₃(S)<q(S+5) holds for all S and q is total computable, it gives a terminating recursive algorithm, not evidence that the algorithm is primitive recursive.

The inverse-period quantifier carries its own arithmetic strength: asserting this bound including existence of q for every soluble polynomial already forces q(M+5) to exist for every M≥1 via Mx³=0, hence unbounded first-row periods. If the theorem is phrased conditionally upon q's existence at that input, this implication is absent.

As of our read, [Glazer's latest public cubic-solubility source](https://github.com/elliotglazer/cubic-rational-solubility/tree/7a245130efe6c0211263bd98964ba70529c692a3) is the Dec26 snapshot, with a README explicitly describing unresolved cases and conditional inputs. His later announcement and numerical bound may have a newer proof, but we have not obtained its full source. Do not infer proved totality in the exact theory from a social announcement alone.

The decisive next target is a proof of a smaller primitive-recursive bound for the geometrically integral hard core (or a uniform PR obstruction), together with an explicit small-parameter comparison if the fixed Laver offset is desired.
