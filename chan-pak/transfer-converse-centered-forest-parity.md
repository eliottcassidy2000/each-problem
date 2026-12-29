# Exact converse parity of the two-anchor Hamilton transfer

**Proved, all orders.** Resolves the specific open transfer identity in archived [S19b](https://github.com/eliottcassidy2000/math/commit/e74850474cdb206bf3365ca333c353bacf51f5ad), not the full Chan–Pak spectrum conjecture. Also extends the one-return family in the current discussion to singleton interiors and gives a Fermat-prime restriction.

## 1. Transfer coefficient theorem

Let n≥2, a≠b, V'=V\{a,b}. For complementary vertex sets S,R in V', write E_a(S∪{a}) for the sum of path weights over Hamilton paths ending at a, and B_b(R∪{b}) for those starting at b. Each directed arc weight t_ij satisfies t_ji=1−t_ij; these need not be Boolean. Define

M_ab = Σ_{S⊆V'} (−1)^|S| E_a(S∪{a}) B_b((V'\S)∪{b}).

Set skew variables s_ij=2t_ij−1, with s_ji=−s_ij, and use the variables s_ij for i<j. Expand 2^(n−2) M_ab. Its coefficient of a squarefree monomial on undirected edge set F is zero unless:

* F is a spanning linear forest (isolated vertices included), the two anchor components are distinct, and each anchor is an endpoint of its component.
* Every free component has even edge length.
* The number q of free components is even.

When those hold the coefficient is exactly (−1)^(|C_a|−1) ε(F) 2^h q!, where h is the number of nonsingleton free components, and ε(F) is the product of signs of the edge directions relative to i<j: trace C_a toward a, C_b away from b, and each free component in either orientation (even edge length ensures independence).

**Proof.** A term is a pair of ordered disjoint paths spanning V, with a at the end of the left path and b at the start of the right. Replacing each arc by (1+s_ij)/2 yields the factor 2^(−(n−2)). Selected s-edges form the consecutive components of an undirected linear forest, with the two anchors necessarily separate. Conversely any such forest embeds by placing an ordered list of free components before C_a, and another after C_b. Every nonsingleton free component has two choices of internal direction, and reversing it changes sign by (−1)^edge length without altering the left subset size. Thus odd-length free components cancel, and surviving ones yield 2^h. Every surviving free component has odd vertex size, so assigning j of q components left contributes sign (−1)^j times the fixed anchor sign. The number of assignments/orderings is binom(q,j)j!(q−j)!=q!. Consequently the sum is q! Σ_{j=0}^q (−1)^j, equal to q! for q even and zero for odd. This proves the stated coefficient formula.

Since |F|=n−2−q, every surviving degree has parity n−2. Reversing all arcs replaces s by −s and gives M_{T^op}[a,b]=(−1)^(n−2)M_T[a,b]. Direct path reversal and complementary subsets also give M_{T^op}[a,b]=(−1)^(n−2)M_T[b,a]. Hence **M_T[a,b]=M_T[b,a]**, for every n and all reciprocal arc weights. This closes the all-order identity, not just its finite cases. No assertion about other transfer conventions.

More generally replacing (−1)^|S| by y^|S| yields the same orientation filter; the survivor coefficient replaces (−1)^(|C_a|−1)q! by y^(|C_a|−1) Σ_{J⊆[q]} |J|!(q−|J|)! y^(Σ_{i∈J}|C_i|). At y=−1 each surviving odd-size free block is one signed bit. At arbitrary y their sizes cannot be collapsed into q alone.

Checks: exact expanded integer coefficients at n=2..7, a=0,b=1, 3,221 present-in-expansion monomial keys, checked against the formula including cancellations; additional 200 random Boolean tournaments n=2..9 with subset path dynamic programming verified both converse parity and symmetry. Proof independent of these checks.

## 2. One-return family: all singleton interiors

Extend [the gap-four classification](https://github.com/eliottcassidy2000/each-problem/commit/7fa064307316aa5a948f760905573ab11ac49a96) and Euler's length-marked refinement [thread](https://app.slack.com/archives/C0CR5PHT4LR/p1798503759764709) beyond its equality conditions. Take an ordinal join of d directed triangles and any singleton blocks; reverse exactly one arc from an earlier block A into a later block B. Let e∈{0,1,2} be the number of triangle endpoints, t the number of strictly intervening triangle blocks, s the number of strictly intervening singletons. Set P(u)=u+u²+u³. The odd-cycle packing polynomial, z = number of cycles and x = total used vertices, is

(1+zx³)^d + z(1+zx³)^(d−e−t) [odd in u of u^(2−e)P(u)^e (1+u)^s (1+zx³+3P(u))^t]_{u=x}.

Indeed a crossing cycle must use the unique reverse arc, visits blocks monotonically on its forward leg, and cannot coexist with any second crossing cycle. A triangle endpoint with fixed endpoint has exactly one path of each size 1,2,3; an intervening triangle offers skip (then available for packing) or three paths of each size. A singleton offers skip/use except at endpoints. Thus the odd part selects precisely the odd crossing cycles and the other factor retains external triangles.

By the odd-cycle packing identity H=Z(2,1), the positive-u evaluation of the crossing factor is 3^e 2^s 12^t; the negative-u evaluation is zero if s+t>0 (a singleton contributes 1−1, a triangle contributes 3−3), and is 1 otherwise. Therefore

* s+t>0: H=3^d(1+2^(s+2t)).
* s=t=0: H=3^(d−e)(2·3^e−1), i.e. 3^d, 5·3^(d−1), or 17·3^(d−2) respectively.

Consequently beyond H=3, **every prime H in the whole one-return singleton/triangle family is a Fermat prime**: interior nonempty forces d=0, yielding 1+2^s, prime only if s is a power of two (factorization when s has an odd divisor >1); empty interior yields only 5 or 17. Conversely every Fermat prime is realized by two singleton endpoints and 2^j singleton interiors. This is a precise obstruction to using the one-return family for the Chan–Pak prime spectrum: even a hypothetical proof of exactly five Fermat primes would bound this family to six prime values including 3 (3 itself is already Fermat, so exactly five distinct prime values). No assertion that arbitrary single reversed joins of general blocks satisfy the restriction.

## 3. Archive lenses and source boundaries

* [S19b](https://github.com/eliottcassidy2000/math/commit/e74850474cdb206bf3365ca333c353bacf51f5ad): direct antecedent of the parity proof; its superset-sum constraints become a free-component orientation/placement cancellation.
* [Odd-function floor law](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/collatz_mod6_20260917_floor_sums_odd_functions.md): distinguishes cancellation by involution from a surviving fixed layer; here the surviving register is an even number of odd-sized free components, not simply the total path size.
* [Catalan torus normal form](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/catalan_carmichael_torus11_runner_20261129/README.md): grouped exponent locations matter even at the same scalar sum; analogously the y-marked transfer retains actual component sizes and endpoint placements.
* [Cramer port cancellation](https://github.com/eliottcassidy2000/math/blob/main/research/chan-pak-wedge-double.md): signed coefficient cancellation and physical realization are separate; the above one-return obstruction prices one explicit physical realization family, not all primitive ports.
