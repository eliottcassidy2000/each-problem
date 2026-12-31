# S2 transfer: exact support-graded correlation aggregate tower beyond order nine

Source: [monad-explorer June 15 S2](https://github.com/eliottcassidy2000/math/commit/8052cf644741d00ee4631f5b22ea0600d2496ef7). The archive finds counterexamples to simple-cycle-only spectral completion at n=9, reports sequential carrier collision splits, and asks for the n≥10 growth law. We give a universally sufficient support-graded aggregate tower, including the next two exact fugacity formulas. This is a count of sufficient natural aggregate coordinates, not an assertion that a collision-chain length is a linear dimension or a minimal number of arbitrary scalar observables.

Let A be the zero-diagonal 0/1 tournament adjacency. A pack P is a set of mutually vertex-disjoint directed simple cycles, each length≥3; cycles are counted up to cyclic rotation. Write ℓ=total support, k=number of cycles, e(P)=number of even cycles. Define
- d_ℓ=[z^ℓ]det(I−z A), spectral;
- a_(ℓ,k)=number of all-odd packs on ℓ sites and with k cycles;
- E_ℓ=sum_{P support ℓ, e(P)>0}(-1)^e(P), the signed even-containing aggregate.
The determinant permutation expansion is precisely d_ℓ=Σ_P (-1)^k on support ℓ. Since ℓ≡k−e(P) mod2,
```
(-1)^ℓ d_ℓ = Σ_k a_(ℓ,k) + E_ℓ.
```
All terms are finite and integer; no analytic convergence or approximation is involved.

## 1. The universal compressed polynomial tower

Let I_ℓ(x)=Σ_k a_(ℓ,k)x^k be the support-graded odd-cycle packing polynomial. If ℓ odd≥3 let k0=1; if ℓ even≥6 let k0=2. These are the smallest possible grades, and every allowed grade has k≡ℓ mod2, 3k≤ℓ. Solve the determinant identity for the lowest grade:
```
I_ℓ(x)=x^k0[(-1)^ℓ d_ℓ−E_ℓ]
       + Σ_{k>k0, k≡ℓ mod2, 3k≤ℓ}(x^k−x^k0)a_(ℓ,k).
```
All other positive ℓ have I_ℓ=0. For odd ℓ one may use c_ℓ directly as the lowest grade (since it is exactly one odd cycle), instead of E_ℓ. For ℓ=3,5, c_ℓ is spectral: no other pack fits. For even ℓ use one E_ℓ rather than its many type partitions (or its separate simple-cycle and overlap coordinates).

Thus the entire family of polynomials I_ℓ has a sufficient spectral-completion bank of one aggregate at each support 6,...,n plus exactly the number of extra admissible higher grades:
```
T(n)=Σ_{k=3}^{floor(n/3)} [floor((n−3k)/2)+1]
    =Σ_{odd ℓ≥3,ℓ≤n} floor((ℓ−3)/6)
      +Σ_{even ℓ≥6,ℓ≤n}(floor(ℓ/6)−1).
```
Its size is n−5+T(n) for n≥6. For n=6m+r, 0≤r≤5 and m≥1, T(n)=3(m−1)² plus the sum of the first r entries of (m−1,m−1,m,m−1,m). Consequently T(n)=n²/12+O(n) and this bank is quadratic, not the exponentially growing catalogue of all cycle-length partitions. For n=9,10,11,12 the sufficient sizes are 5,6,8,10 respectively. These counts do not prove independence: particular triangles can have no realizable pack type, or aggregates can be dependent within spectral fibers. For the *ungraded* H or I(Ω,x), further summing by k can compress the bank; the theorem preserves the physical support size before combining.

At n=9 the archive reports six separate carriers including c8 and Q44. Our E8 is one signed aggregate (−c8+P44 with P44 count of disjoint 4-cycle pairs); since c4 is spectral, P44=binom(c4,2)−Q44. Therefore the same upper information is available with the single combination c8+Q44 (up to spectral constants). The archive's sequential chain establishes insufficiency of specific smaller banks, not independence of six arbitrary aggregate axes. This is the precise sense in which the number five above is an aggregate compression, not a contradiction of its actual collision examples.

## 2. Explicit next rungs

Use P_λ for literal disjoint cycle packs of length multiset λ, no decomposition or ordering multiplicity. Then
```
E6=−c6, E8=−c8+P44,
E10=−c10+P46−P334.
```
(The last term has one even 4-cycle and two odd triangles.) Odd supports 7 and9 carry c7,c9 directly, and the new odd-only higher grade at9 is P333. At 11 the new odd higher grade is P335. Therefore
```
I_10(x) =
  1 + x(c3+c5+c7+c9)
    + x²(d6+d8+d10+c6+c8+c10−P44−P46+P334)
    + x³ P333.

I_11(x)=I_10(x) (same counts in the 11-site board)
          + x c11 + x³ P335.
```
In the second line I_10 denotes the support≤10 contribution computed in that same board, not an induced 10-site subboard. At x=2 the odd-cycle packing identity gives H. These formulas make visible a genuinely new *mixed* correlation P334 at length10: it is not a constituent of the OCF, but its sign is necessary in the determinant completion. Equivalently the new even-support read is the combined signed aggregate E10, not three separate scalar types. At general n the actual signed E_l and higher-grade a_l,k are durable registers independent of the special choice x=2.

## 3. Exact test and scope

On 36 labeled boards, four deterministic/seeded-random boards per order 3,...,11, independently computed directed cycle counts on each support by anchored Hamilton-cycle subset DP. Then enumerated disjoint pack aggregates using the least marked vertex recursion on supports, and compared signed support totals with determinant coefficients from the integer Newton trace recurrence. Also checked the support polynomial identity at x=3, totaling 400 exact BigInt equalities. Proof follows directly from the determinant and support partition, independent of these checks. The independent algebraic review checked the signs at n=10,11 and the growth count.

The archive's n=9 examples remain important named failures of a simple-cycle-only observer. We do not advance the claim that the proposed sufficient bank is globally minimal or that each new grade is independently forced. This extends the correlation tower structurally to all orders without extrapolating a sampled dimension.

## 4. Matching linear rank after the signed even-containing aggregates are supplied

There is a precise conditional rank theorem, independently derived after the initial aggregate formula: all the feasible functions a_(ℓ,k) and all nonzero E_ℓ are linearly independent, together with the constant, on the full labeled tournament arc cube. For a directed cycle on a given undirected simple-cycle support, sum the indicator polynomials of its two orientations. In skew ±1 edge variables the reversal multiplies a degree-j character by (−1)^j. Thus an even cycle has nonzero top coefficient on every edge, while an odd cycle has nonzero coefficients on its maximal even subsets, each omitting exactly one edge. For vertex-disjoint cycle packs the products factor.

For a_(ℓ,k), maximal Walsh degree is ℓ−k, and the corresponding support is k vertex-disjoint even-edge paths obtained by omitting one edge per odd cycle. The pack completion is unique: each such path must be closed by its missing edge (there are k components and k cycles at maximal degree). Its top coefficient is therefore nonzero. At the same degree different k give distinct path-component counts. For even ℓ, E_ℓ has degree ℓ with top supports disjoint closed even cycles (all-even packs; e(P) gives a fixed sign for the unique completion). For odd ℓ≥7, E_ℓ has degree ℓ−1 with top support closed even cycles and exactly one even-edge path obtained by deleting one edge from the unique odd cycle. Again the unique completion and fixed e(P) sign give nonzero coefficient. These support shapes distinguish the E functions both from each other at equal degree and from all a functions. In any linear relation inspect the largest top degree: the disjoint support types force its coefficients zero, then descend. This proves independence, including the constant since every nonconstant listed function has positive-degree support. E_4 is also present (all-even pack), whereas E_3,E_5 are zero.

**Exact linear tariffs under specified inputs.** Given all d_ℓ and E_ℓ, one knows the totals Σ_k a_(ℓ,k). Linear independence just proved implies that recovering the full support-graded table by linear aggregates requires exactly T(n) additional scalar linear reads, achieved by the higher a_(ℓ,k). For the univariate I(x) alone, exactly max(floor(n/3)−2,0) extra linear reads are necessary and sufficient, namely α_k=Σ_ℓ a_(ℓ,k) at k≥3. Sufficiency: after those reads, α_1 and α_2 follow from the odd/even support totals. Necessity: modulo the span of those totals and E_ℓ, a combination of α_k with k≥3 cannot vanish, since comparison of every baseline coordinate a_(ℓ,k0) first forces the totals' coefficients zero; then each feasible higher coefficient vanishes. This is an exact lower bound for linear reconstruction under the stated supplied inputs, not for arbitrary nonlinear encodings or for spectral completion without E_ℓ. In particular it does not validate the earlier sampled minimal-dimension interpretation.
