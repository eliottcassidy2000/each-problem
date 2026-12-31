# Exact information content of scalar retuning: weighted cycle deficit

Transfer 852, frozen manifest index 84, actual [opus S28 source and code](https://github.com/eliottcassidy2000/math/commit/52d92f4ea018f20113df86b0c6da10499be7a8f2). Its low-moment computation obtains the ratio 2:1 for disjoint triangle pairs versus five-cycles and seeks the all-level reason. Here is the exact all-degree formula and its inverse, which also explains the order-six counterexample from transfer 849.

## Theorem

Use A the ordinary adjacency, S=A-(J-I)/2, scalar weighted Hamilton polynomial T(r) for r+S. For a packing C of vertex-disjoint named directed odd cycles of length >=3, let p(C) be number of cycles, d(C)=sum_(cycle in C)(length-1) (even), and define the weighted deficit polynomial
```
J_T(u)=sum_C 2^p(C) u^d(C)=sum_d J_d u^d.
```
Empty packing contributes 1. For m>=1 put
```
F_m(delta)=sum_(k=1)^m k! Stirling2(m,k) delta^(k-1)
          = m! [z^m] (exp(z)-1)/(1-delta(exp(z)-1)).
```
Then exactly, for every finite tournament of order n>=1,
```
T(r)=sum_(d=0,2,...) J_d F_(n-d)(r-1/2).
```
The scalar polynomial determines, and is determined by, J_T at known order n (in fact n is one plus its degree). Proof: the polynomials F_(n-d) have distinct degrees n-d-1 and leading coefficients (n-d)!, so inversion is elementary triangular subtraction.

Proof of the formula: in the named squarefree ring attach X_i to every site and X_C to a cycle's support. The usual odd-cycle packing identity (applied to EVERY induced card, counting all distinct named directed cycles, not one per support) gives
```
1+g_A=exp(L),    L=sum_i X_i+2 sum_(directed odd cycles C) X_C,
g_A=e^TD(I-AD)^(-1)e.
```
Indeed the exp coefficient on a given set counts singleton and odd-cycle packings covering exactly that support, with weight 2 per cycle. Nilpotence removes overlap automatically. The coefficient of X_V in g_A/(1-delta g_A) is T(delta+1/2) by the rank-one resolvent argument of [847](https://github.com/eliottcassidy2000/proven-conjectures/commit/d36119217df650ea6f1f4746fbdf83d3fb5a9151), since A+delta J has the wanted off-diagonal weights and diagonal walk contacts vanish. Substitute exp(L)-1 and expand in powers of L. For each packing, the remaining sites are singleton components, so the total component number is n-d. In L^(n-d) they occur in (n-d)! orders, with weight 2^p. Extracting X_V therefore gives the displayed universal F_m transform. This is not a claim that the unweighted cycle-count packing polynomial I is recovered. It is the coarser weighted DEFICIT law.

### Consequences

* The complete contributing pair coefficient is J_4=2 c_5+4 b_c (where b_c counts disjoint directed triangle pairs); coefficient ratios 2:1 at EVERY scalar coefficient and every contact moment, not merely Sigma_4 and Sigma_5. Indeed the selected-k-contact sum is exactly [delta^(n-1-k)] T(delta+1/2), so depends on J by the same linear transform. At defect six the combined register is 2 c_7+4 (disjoint triangle/five-cycle pairs)+8 (disjoint triples of triangles). Other defects follow identically.
* The earlier [sharp weighted-count collision](https://github.com/eliottcassidy2000/proven-conjectures/commit/4b8607b9d41e0a1736ddaf71912492550a209ae9) is exactly explained: its two founders have equal c_3 and equal c_5+2b_c, but different I.
* No nonzero scalar polynomial in r can restore the separate pack sizes in a fixed defect. A separately marked cycle fugacity is needed.

### All coefficients by one formal power

In the transitive gauge F_m(r-1/2) is itself the weighted path polynomial of the transitive m-board (no cycles). It has the EGF
```
F_m(r-1/2)=m! [z^m] G(z)/(1-rG(z)),
G(z)=2 tanh(z/2)=z-z^3/12+z^5/120-...
```
This follows by rewriting exp(z)-1 over its rank-one centered denominator. Consequently for k>=0,
```
[r^(n-1-2k)] T(r)
 = sum_(d even,0<=d<=2k) J_d (n-d)! [z^(n-d)] G(z)^(n-2k).
```
Correction of exponent: since the extracted r exponent is n-1-2k, the power of G is n-2k, the SAME for every defect. This makes the coefficient zero for infeasible defects, and coefficients can be compiled without raw-forward-moment bookkeeping. For k=2 and n>=5, use G=z-z³/12+z⁵/120+... to recover precisely the archive's formula
```
(n-4)! binom(n,5)(5n-13)/12
 - (n-4)! binom(n-2,3) c_3
 + (n-4)! (2c_5+4b_c).
```
At odd n it also gives the trace coefficient. This proves the general pattern rather than extrapolating ratios.

Exact replay: enumerate all 1099 labeled boards of orders 1..5 and 50 deterministic masks each n=6,7,8 (mask=(1572869j+39587) mod 2^binom(n,2), j=0..49). Independently compute the bitmask-end polynomial DP for sign-skew weights (2S), enumerate named directed odd cycles by DFS with minimum label first, enumerate disjoint packings, and compute F_m via Stirling recurrence. Convert source-normalized polynomial to sign-normalized via 2^(n-1)T(r/2). All 1249 exact integer polynomial comparisons agree.

## Independent integral audit and physical boundary basis for Hardy's Smith theorem

Read the actual [integral exterior-quotient proof](https://github.com/eliottcassidy2000/each-problem/commit/52e04249640dbabe511caa6034319bdf74f48be7). The proof is valid: on the free polynomial module, odd part of u(-t)v(t) is alternating integrally and kills the additive multiplication operator. The relation t^(i+1) wedge t^j = -t^i wedge t^(j+1) propagates to a single representative, with even total exponents zero by equal-index wedge; no division by 2. Passing to a monic relation p=P(t²)+tQ(t²) adds exactly the ideal (P,Q) after odd-part extraction. The Bezout recurrences and the even-case resultant then give the claimed Smith factors. This independently supports the full theorem, consistent with our [independent determinant](https://github.com/eliottcassidy2000/proven-conjectures/commit/e4c45b41ca8e8972297f27ec6fdbface0756b95c).

There is also a particularly simple literal basis for the torsion lines. Put N=n-1, F_0=1,F_1=t,F_j=tF_(j-1)+F_(j-2), F_(-1)=0. In the cyclic coordinates of the tridiagonal B, the actual basis vector e_j is the polynomial (-1)^(j-1)(F_(j-1)+F_(j-2)) applied to e_1, by the endpoint equation B e_1=-e_1-e_2 and the interior column recurrence B e_j=e_(j-1)-e_(j+1). For even j=2a, the wedge e_1 wedge e_j maps to -F_(2a-1)/t (a monic polynomial up to sign of degree a-1 in z=t²). The alternating gauge in Hardy's chord relabeling is + on these even j. Thus the *physical first-row chords (1,3),(1,5),...,(1,2 floor(N/2)+1)* give a triangular monic-in-z basis of all nontrivial Smith lines.
- N=2k+1: quotient (Z/4)[z]/Q, Q monic degree k, so these k named chords give an actual Z/4-module basis.
- N=2k: quotient Z[z]/(P,2H), H=F_(2k-1)/t monic degree k-1, containing 4. The first k-1 marked chord polynomials together with H form an integral monic triangular basis in the degree <k polynomial bank. In this basis exactly the final line has order 2, all earlier lines order 4. Indeed mod4 the only relation module is generated by 2H: its additive span has order 2 since the Smith order is 2^(2k-1). The last physical chord represents -H itself. Thus no extra boundary linear combination is needed.

This answers the physical torsion-mark question, not a claim that these boundary reads alone identify arbitrary sign boards over Q. Scope: full cokernel only.

Three archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [hidden-cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [Frobenius rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249). The weighted deficit formula and the boundary Smith basis both isolate precisely which marked objects the chosen projection retains. No proof of Chan–Pak or global Hamilton extremality.
