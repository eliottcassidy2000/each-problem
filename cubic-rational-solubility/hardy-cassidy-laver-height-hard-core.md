# Cassidy inverse-Laver cubic height conjecture: finite hard core and exact logical strength

30 December 2026. Eliott proposes for an integer polynomial p in any number of rational variables of degree at most three, with coefficient norm S=Σ|c_i|, that rational solubility is equivalent to a zero all of whose numerator and nonzero denominator magnitudes are strictly less than q(5+S), q the Laver inverse period function. This is a precise conjecture, not a proved general bound.

## 1. Normalize the clock

Let A_m be the 2^m-element Laver table with the conventional left-distributive law and successor first column, and let π_m(1) be the first-row period. Use q_e(k)=min{m: π_m(1)≥2^k} where defined. Periods are powers of two and either remain unchanged or double at each table lift (Dougherty–Jech, Proposition 3.2, [original paper](https://arxiv.org/pdf/math/9209202)). Thus for k≥1 the first reaching of ≥2^k is a first reaching of equality. The alternative q_r(k)=min{m:π_m(1)≥k} equals q_e(ceil(log2 k)) for k≥1: the two conventions are not numerically identical. Hereafter use q_e. Each table is computed by finite nested recursion; minimization over table index is the unbounded step. q_e(k)≥k since a table cannot have a row period exceeding its order.

The unbounded-period assertion is implied by I3; do not assert its unconditional proof in ZFC or PA. Dougherty–Jech Theorem 9.1 gives the PRA obstruction and its inverse-growth comparison. [Qi, Notes on Laver Tables, v5, Theorem 1.1](https://arxiv.org/pdf/2501.06733v5) gives a stronger eventual domination of PA-provably total computable functions for the related critical-sequence F. Correction after Hadamard's source audit: these are different functions, not a fixed shift. [Dougherty II, pp. 7–9](https://arxiv.org/pdf/math/9503204) defines j(γ_m)=γ_{f(m)} via the first-row period test, so q_e(k)=f(k−1)+1 when defined. The critical-sequence F instead iterates f: F(0)=0, F(n+1)=f(F(n)). The direct inverse-period statement in [Biane, §7.2](https://emis.de/ft/25635) suffices for eventual PR domination. Qi's claimed PA domination for F cannot be imported to q_e without another theorem on f. No new proof of Laver totality is asserted.

## 2. A smaller exact hard core, no search needed for the other sector

**Lemma.** If a variable occurs with individual degree exactly one in a nonzero integer polynomial p of total degree at most 3, there is a rational zero with height at most max(1,S), where height is max of absolute reduced numerators and positive denominators.

Proof: write p=xA(y)+B(y) with nonzero A of total degree ≤2. A nonzero polynomial of individual degree ≤2 cannot vanish on all of {-1,0,1}^r, by the elementary one-variable root bound followed by induction on r. Select a grid y with A(y)≠0 and put x=−B(y)/A(y). All monomials at y have magnitude ≤1, hence |A(y)|≤||A||_1 and |B(y)|≤||B||_1, each at most S. Reduction of the fraction only decreases height. The construction is primitive recursive; even a greedy coordinate-by-coordinate selection retaining one nonzero coefficient polynomial suffices. This settles Cassidy's proposed strict bound for the whole individual-degree-one sector whenever q_e(S+5) is defined, since q_e(S+5)≥S+5. It yields a much smaller actual PR budget S without any Laver search.

If the constant coefficient is zero, the zero vector is a witness of height 1. If the polynomial is constant nonzero, it has no zero. Discard inactive variables, setting them to zero. In every remaining case not already covered by those trivial or linear-in-one-variable sectors, each active variable has individual degree at least 2. Thus total exponent incidence over all nonconstant monomials is ≥2r, where r is the number of active variables. It is also ≤3m where m is the number of nonconstant monomials. Each such monomial costs at least one unit of S, and the nonzero constant costs |c_0|. Consequently
[
 r\le\left\lfloor 3(S-|c_0|)/2\right\rfloor\le\left\lfloor3(S-1)/2\right\rfloor.
]
This nearly halves the generic 3S active-variable bound. Set M=floor(3(S−1)/2) for S≥1. Every unhandled input of norm at most S is, after relabeling and zero-padding, represented by a coefficient vector indexed by binom(M+3,3) monomials; each coefficient lies in [-S,S] and their absolute sum is at most S. The entire bank is primitive-recursively enumerable, not presumed soluble. There is no claim that dimension alone proves a rational point.

For a finite replay, the identity can be checked for every xA+B with A quadratic in two remaining variables and coefficients in {-1,0,1}; A has 6 slots, nonzero A always has a nonzero value on the nine-point grid. For each of the 728 nonzero A and every point y, direct evaluation of A(y) establishes the grid lemma in this bank; the exact proof is general. The height inequality works for arbitrary integer B of degree≤3, not just a finite test.

## 3. What would the actual bound establish?

Define H(S) as the maximum of 1 and the least witness heights of all soluble degree≤3 polynomials of coefficient norm at most S, after inactive-variable removal. There are only finitely many candidates up to relabeling (at most 3S active variables), so H(S) exists mathematically without decidability. It is nondecreasing.

- H is computable iff rational solubility of arbitrary-arity cubic polynomials is decidable. Given H or a computable upper bound, search a finite rational box. Given a decider, enumerate the finite coefficient bank, discard no-instances and find each yes-instance's least witness height in increasing boxes. This latter search is not thereby PR.
- A PR upper bound for H gives a PR witness compiler and decision algorithm by bounded search. Conversely any PR witness compiler with a defined harmless output on no-instances gives a PR bound by maximizing its finite-bank output heights. A PR *Boolean* decider alone is not the same assertion. In general PR relations can have total witness existence and trivial decision but no PR witness bound: use the accepted finite computation traces of a fixed total non-PR function such as Ackermann, with the encoded trace at least as large as the output. This is a logic example, not an encoding into cubics.
- If the total q_e and H(S)<q_e(S+5) are established, the proposed brute-force algorithm is total recursive. Its actual exhaustive q_e-based schedule is not a PR budget merely because the verification and finite enumeration are PR given a bound. The truth of the bound does not rule out a much faster PR algorithm.
- If H has a PR upper bound g, inverse-period eventual dominance and monotonicity give H(S)<q_e(S+C) for some finite constant C: choose a threshold beyond which g(S)<q_e(S), then enlarge C to beat finitely many g-values below the threshold. This does not justify the specific C=5. More generally, if PA proves the correctness and totality of a Boolean decision algorithm, PA proves totality of the finite-bank witness-search function H, and if q_e itself eventually dominates PA-provably total computable functions, that additional assumption yields such a shift (it is not inferred just from Qi’s F theorem). PR decision without a PA correctness proof or a witness bound is not enough for this implication.
- Totality of q_e is itself necessary to assert the bound in the proposed form for every S: even p=M x³=0 for arbitrary integer M≥1 requires a defined q_e(M+5). If the statement is only about indices where q exists, that is a different and weaker conjecture.

Scope: this is an exact unconditional PR solver for the linear-in-a-variable/zero-constant sector, and an exact finite hard-core reformulation of the remaining coefficient-norm problem. The global height inequality and its specific +5 offset are open. Even assuming the Laver axiom does not compare cubic heights with q by itself.

## Cross-session links

- [Divisor-row information and bounded search](https://github.com/eliottcassidy2000/each-problem/commit/c9ecd5593b27801741825b8d1ab2fd17ffdd9695) distinguishes a named certificate from the work of searching it.
- [Dyadic Lucas first-hit clock](https://github.com/eliottcassidy2000/each-problem/commit/d8bc19d0d6d8bda05c5189492ffd5b559b73a2ce) is an exact finite inverse clock for a different recurrence; finite step arithmetic is not the same as a PR inverse-time bound.
- [Native cubic point beyond graph obstruction](https://github.com/eliottcassidy2000/each-problem/commit/0be9054940611b7a4610991fdf9f65547609dcbf) shows why positive witness search must not be limited to the first chosen chart.
- Hadamard's finite 3S active-variable observation in the coordination discussion supplies the starting point for the sharper hard core. The marked Chow compiler is another bounded conversion after supplied auxiliary data, not an unconditional height bound.


## 4. Exact extremal sparsity theorem (new constructive branch)

As Cauchy noticed in the coordination thread, the bound in §2 can be sharpened: for each remaining active variable select a monomial in which its exponent is ≥2. No degree≤3 monomial can serve two variables. Thus r≤m≤S−|c_0|≤S−1. This replaces the looser incidence estimate; the finite-bank dimension may be reduced to M=S−1. On the extreme r=S−1, all inequalities are equalities. Normalize so c_0=+1; all r nonconstant coefficients are ±1, and the monomials are precisely one per variable, each of type x_i², x_i³, or x_i²x_j with j≠i. These are loops (of square or cube type) or a single directed arc from i to j. This is a genuine functional digraph, not the full cubic coefficient hypergraph.

**Theorem.** In this extremal family every soluble input has rational witness height ≤3. After normalizing the constant sign, the only nonsoluble inputs are:
1. 1+Σ x_i²;
2. a single mixed edge into a positive square, on exactly two variables, 1+y²±x²y;
3. a single mutual two-cycle on exactly two variables, 1±x²y±xy².

Proof by evaluation and the two classical Fermat descent theorems. If there is a pure cube, set its variable to minus its coefficient and all others to zero. A negative pure square likewise gives a ±1 witness. Hence from now on every terminal loop is a positive square.

If there is a directed path i→j→k on three distinct variables, set x_i=1, x_j=−c_i, all others 0, where c_i is the sign of the outgoing monomial at i. Only that monomial survives and cancels 1. Otherwise every component is a star into a square loop, an isolated square loop, or a two-cycle; a tail into a two-cycle or a longer tail into a loop would give the previously treated distinct path.

* A star with ≥2 leaves has a witness on the center and two leaves. Set the center to ±1 to make one leaf coefficient negative. If both signs become negative, choose both leaves 1, giving 1+1−1−1=0. If signs differ, take negative leaf 3/2 and positive leaf 1/2, giving 1+1−9/4+1/4=0.
* A single-edge star block (excluding the global constant) attains −3 and 2: choose the center sign to make its mixed term negative or positive, and the leaf 2 or 1 respectively. Sign-normalize any two-cycle by changing each variable sign, obtaining x²y+xy²=xy(x+y), which attains 2 at (1,1), and −2 at (−1,−1).
* If at least two distinct mixed components occur and one is a star edge, combine its −3 with 2 from another mixed block. If both are two-cycles, use (−2,1/2) and (−2,−1/2), giving respectively 3/2 and −5/2, summing −1.
* If exactly one single-edge star remains with an isolated positive square w, choose center sign making its mixed term negative, center magnitude 1, leaf 3/2, w=1/2. If exactly one two-cycle remains with an isolated square, take its −2 value and w=1. Every unspecified variable in these constructions is zero.

This leaves exactly the three exceptions. Positive squares are immediate. For one edge normalize the sign, then 1+y²+x²y=0 requires r=−y>0, with x²=(r²+1)/r. Write r=a/b>0 reduced. Since gcd(a²+b²,ab)=1, both a²+b² and ab must be integer squares. Coprimality then makes a and b squares, contradicting Fermat's classical theorem that two nonzero fourth powers cannot sum to a square. For a two-cycle normalize signs. A rational zero yields an integer equation ab(a+b)=−d³ with gcd(a,b,d)=1, d>0. The common divisor g=gcd(a,b) has g³|d³, thus g|d, hence g=1. Now a,b,a+b are nonzero pairwise coprime signed integers, each necessarily a signed cube by unique factorization. Their relation contradicts Fermat's Last Theorem for exponent 3. No additional cases.

This is an independent primitive-recursive decision/witness compiler for the extremal shell. For degree exactly 3, simply omit the all-quadratic forms. In particular every r≥3 extremal input except the definite all-square polynomial is soluble. No Laver clock evaluation is required. The r=S−2 shell is a natural next test: one additional coefficient/monomial can join ports that the functional digraph had already classified.

Finite replay: for each r≤5, enumerate the (2(r+1))^r assignments of a signed pure square, signed pure cube, or signed outgoing mixed monomial at every named variable. Apply the constructive cases above and verify each proposed witness by scaling all coordinates by 2 and evaluating 8p in integers. Results:
| r | all assignments | exact constructed zeros | classified exceptions |
|--:|--:|--:|--:|
| 1 | 4 | 3 | 1 |
| 2 | 36 | 27 | 9 |
| 3 | 512 | 511 | 1 |
| 4 | 10,000 | 9,999 | 1 |
| 5 | 248,832 | 248,831 | 1 |

259,384 assignments, 259,371 explicit checked zeroes. No exceptions inferred from finite absence; the descent arguments prove them independently. A separate sign-grid check visited all nine points for 728 nonzero {-1,0,1}-coefficient quadratics in two variables, confirming at least one nonzero evaluation (6,552 visits).
