# Literal Collatz power marks are O(n/log n), with explicit leading limsup bounds

2026-12-24. Extends Lagrange's [raw-power-edge zero density theorem](https://github.com/eliottcassidy2000/math/blob/e9e86d1d974d07eeac93efbc3370073c61bc2a5a/research/lagrange-collatz-raw-power-edge-zero-density.md) (full proof read). No empirical mixing, height growth rate or universal descent assumed.

On any nonrepeating positive accelerated orbit x_0,x_1,..., write j_i=v_2(3x_i+1), x_(i+1)=(3x_i+1)/2^j_i. Let S_e(n) count edges i<n with x_i+x_(i+1) an integer e-th power, e fixed ≥2. Then
```
limsup_{n→∞} S_2(n) log_2(n)/n ≤ 2 log_2(3),
limsup_{n→∞} S_e(n) log_2(n)/n ≤ log_2(3)    (fixed e≥3).
```
This gives a quantitative rate, first for the literal square edges and then for every higher fixed degree. It says nothing about whether finitely or infinitely many very rare marks occur, nor about repeating cycles.

## 1. Bound the number of starts of a fixed marked guard word, not the height of those starts

Write the prescribed guard word's total cost J. Its states are
L_i(X)=(3^i X+C_i)/2^(j_0+...+j_(i-1)), C_(i+1)=3 C_i+2^(j_0+...+j_(i-1)), C_0=0.
Every edge sum F_i(X)=L_i(X)+L_(i+1)(X)=a_i X+b_i has positive rational slope. The numerators and denominators of a_i,b_i have log height O(J+1), since i≤J and C_i≤J 3^J 2^J. Put c_i=b_i/a_i. At the root of F_i, the i-th state is −1/(2^j_i+3) and the next state +1/(2^j_i+3); all later states are positive. Thus roots are distinct, hence c_i are distinct. All rational slopes and differences c_i−c_k have numerator/denominator log sizes O(J+1), uniformly.

We use the classical quantitative two-variable S-unit theorem of Evertse, [Invent. Math. 75 (1984), 561–584](https://doi.org/10.1007/BF01388644), with the bound stated explicitly in [Evertse, Győry, Stewart and Tijdeman, On S-unit equations in two unknowns, p. 1](https://uwaterloo.ca/pure-mathematics/sites/default/files/uploads/documents/bf01393743.pdf#page=1): over a number field K of degree d, for a set S of places including infinity, at most 3·7^(d+2|S|) pairs of S-units satisfy u+v=1. This controls COUNT, not maximum height.

### Three square marks (r=3)
Rename their affine forms F_1,F_2,F_3, and suppose F_i(X)=m_i² for positive integers m_i. In the fixed field K=Q(sqrt(a_1),sqrt(a_2),sqrt(a_3)), degree≤8, choose the positive real roots and put t_i=m_i/sqrt(a_i), so t_i²=X+c_i. Take S to contain archimedean places and places above rational primes dividing numerators or denominators of slopes a_i and nonzero differences c_i−c_k. Then t_i are S-integral and each t_i±t_k is an S-unit: their product c_i−c_k is an S-unit and both factors are S-integral, so neither has a positive valuation away from S.

Take A=t_1−t_2, B=t_2−t_3, W=A+B=t_1−t_3. All are nonzero units. The pair (A/W,B/W) solves u+v=1. Conversely that pair determines X uniquely if realized: subtract
```
(c_1−c_2)/A = 2t_2+A,
(c_2−c_3)/B = 2t_2−B.
```
Thus W²=(c_1−c_2)/u−(c_2−c_3)/v, and t_2=[(c_1−c_2)/(uW)−uW]/2. The two possible signs of W give opposite t_2, hence the same X=t_2²−c_2. No loss from counting positive integer X rather than all algebraic solutions; unused actual guard conditions only decrease the count.

### Two fixed e≥3 marks (r=2)
For F_1(X)=m_1^e, F_2(X)=m_2^e set t_i=m_i/a_i^(1/e) in K=Q(a_1^(1/e),a_2^(1/e),ζ_e); [K:Q]≤e²φ(e). Include primes of e in S as well as slope and difference primes. Then t_1^e−t_2^e=c_1−c_2 is a nonzero S-unit. Every l_j=t_1−ζ^j t_2 is an S-unit from the product factorization of that difference. Since e≥3, 1+ζ=(1−ζ²)/(1−ζ) is an S-unit (cyclotomic root differences are units outside primes of e). Take
```
l_2=(1+ζ)l_1−ζ l_0,
u=(1+ζ)l_1/l_2, v=−ζ l_0/l_2.
```
This is again u+v=1, and its ratio determines t_1/t_2 by a nonsingular Möbius map because ζ≠1. The nonzero difference of their e-th powers determines t_2^e uniquely, so X is unique. No genus assumption needed in this count beyond the fixed unit equation theorem.

### Size of S
The product D of the fixed number (depending only on e) of nonzero integer coefficient numerators/denominators and difference numerators/denominators has log |D|=O_e(J+1). If t=ω(D), then |D|≥(t+1)! by the elementary lower bound on distinct primes, so t=O_e((J+1)/log(J+2)). Each rational prime supplies at most [K:Q] places. In particular at most
```
exp(O_e((J+1)/log(J+2)))
```
integer starting sources realize any specified marked word. This improves the ineffective finiteness statement to an effective cardinality bound of subexponential order in total guard cost. No factoring or computation of the actual starts is needed.

## 2. Sliding windows charge only the unmarked internal guard cost

For arbitrary n and a parameter B→∞, put G=floor(B sqrt(log(B+2))) with natural log. Call a mark retained when j_i≤G. Total guard sum
```
T_n=Σ_(i<n)j_i
   = n log_2 3 + log_2(x_0/x_n)+Σ log_2(1+1/(3x_i))
   ≤ n log_2 3 + log_2 x_0+O(log(n+1)).
```
The last bound needs only distinct positive input states: Σ 1/x_i≤H_n. Discarded large-guard marks number ≤T_n/G.

Let r=3 for squares or 2 for fixed higher powers. Use EVERY sliding window of r successive retained marks (rather than disjoint triples/pairs). Call its cost the sum of the guards strictly between these marks excluding the r retained marked edges themselves. Nonretained marks inside such an interval count as unmarked ordinary edges. Each ordinary guard can be charged to at most r−1 windows, because a gap between adjacent retained marks belongs to at most r−1 r-mark windows. Thus the sum of all these costs is at most (r−1)T_n; windows costing more than B number at most (r−1)T_n/B.

For a small-cost window, the r marked guards have at most G^r choices. The r−1 internal stretches are tuples of positive guards with total cost≤B; allowing empty stretches, their number is at most 2^B(B+r)^(r−1) by choosing a composition of an integer≤B and its r−2 dividers. Fixing this data determines the literal affine word and all marked positions. Its total J≤B+rG=O_r(B sqrt(log B)). Hence Section 1 bounds the number of starts per such word by exp(O_e(B/sqrt(log B)))=2^o(B). Taking the union over words, the complete small-cost initial-source set has cardinality
```
|E_B| ≤ 2^(B+o(B)),
```
uniformly for the fixed exponent e. The source of each sliding window is its first retained mark, and any initial state occurs only once on the nonrepeating orbit. Small-cost windows number at most |E_B|. (The original disjoint charging used all guard costs and would give r log_2 3, not r−1.)

It follows for any n,B that
```
S_e(n) ≤ (r−1) + |E_B| + (r−1)T_n/B + T_n/G.
```
Set B=floor((1−ε)log_2 n), with fixed ε∈(0,1). Then |E_B|=n^(1−ε+o(1))=o(n/log n), and T_n/G=o(n/log n). For a fixed starting input the drift estimate gives limsup S_e(n) log_2 n/n ≤ (r−1)log_2 3/(1−ε). Let ε tend to zero. This proves the two advertised rates, with no claim of optimality.

## Finite controls (not the asymptotic proof)
1120 exact integer reconstructions checked the identity for W² after choosing distinct t_i and X; 231 deterministic mark-set/window tests checked that a nonretained gap's multiplicity never exceeds r−1. The identities follow from the displayed equations, so no numerical inference from their range is necessary.

## Actual reading and cross-field roots
- Plasma [probability_and_analysis L221–440](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p07_machinery/probability_and_analysis.tex#L221-L440), conditional entropy, reflection, first meeting and last zero. The word-bank entropy above is a deterministic capacity, not a random-orbit model.
- [THM-3836 factor/cofactor Darboux packet](https://github.com/eliottcassidy2000/math/blob/e9e86d1d974d07eeac93efbc3370073c61bc2a5a/01-canon/theorems/THM-3836-cubic-factor-cofactor-darboux-packet.md#L1-L60) keeps exact comaximal components; the present unit factors arise from local integrality and a fixed nonzero constant product, which is a distinct arithmetic version of keeping component separation.
- [Ramanujan's two-run height entropy](https://github.com/eliottcassidy2000/math/blob/e9e86d1d974d07eeac93efbc3370073c61bc2a5a/05-knowledge/results/ramanujan_chanpak_two_run_height_entropy_no_polynomial_loss_20261211.md#L1-L60) counts variable-length words with a fixed physical budget, and shows why a fixed number of letters can waste capacity. We similarly count all compositions, but only of the INTERNAL unmarked cost.
- [Kaczynski's odd sliding-clock Smith projection](https://github.com/eliottcassidy2000/math/blob/e9e86d1d974d07eeac93efbc3370073c61bc2a5a/05-knowledge/results/kaczynski_odd_sliding_clock_smith_singular_projection_20261211.md#L1-L60) measures the first information drop of adjacent projections, not the full infinite spectral behavior. The present sliding windows keep exact overlap multiplicity to recover the missing one unit of charging cost.
