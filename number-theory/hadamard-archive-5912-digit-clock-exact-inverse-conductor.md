# Digit-power clocks: exact finite inverse conductor and eventual shortest-address law

Archive 5912. [Source recursive modular clock dictionary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/recursive_modular_clock_dictionary_20261208/README.md) proves eventual exact-output lifting in a common residue class, allowing arbitrarily large witnesses. Keep the finite output budget rather than assuming it is sufficiently large. This determines the exact inverse feasibility for every Y, and the eventual minimum number of digits.

## 1. A shortest path gives the exact inverse, not only its tail

Let D_(b,e)(n)=Σ digit^e with b≥2,e≥2. Fix modulus M, input residue r mod M, and desired output Y>0. Write M=M_s m, (b,m)=1, M_s supported on primes of b. Choose a≥0 least with M_s|b^a; use a=0 when M_s=1. Let ℓ=ord_m(b) (1 for m=1). 

On cyclic group Z/m construct weighted arrows
```
t -> t + b^j d − d^e   cost d^e
j=0,...,ℓ−1, d=1,...,b−1.
```
Let d_min(t) be shortest cost from zero (infinity if unreachable). The graph is finite and edge costs strictly positive. A reachable minimum has a simple path with at most m−1 non-loop arrows.

**Theorem.** There is a positive n≡r mod M with D_(b,e)(n)=Y iff
```
Y ≥ C_r(Y mod m),
C_r(y)=min_{0≤s<b^a, s≡r mod M_s} [D_(b,e)(s)+ d_min(r−y−s+D_(b,e)(s) mod m)].
```
In particular every finite C_r is an exact threshold per output phase, not a conservative estimate.

Necessity: extract the last a digits s (zero padded if needed); all higher digits have residue phase b^j from the periodic group. Their total defect relative to their output sum is r−s−(Y−D(s)), exactly the stated target, and their total positive cost ≥ shortest path. Sufficiency: use a shortest defect path, assigning its digit letters to distinct arbitrarily high positions with the chosen b-power phase (each recurs every ℓ). Then fill the remaining nonnegative output budget with digit1 at distinct vacant positions of phase1. These add equal input residue and output cost, leaving defect unchanged. Adjoin the prescribed suffix, and n is positive because Y>0. This supplies an actual finite witness. If there is a nonzero high letter it can be moved arbitrarily high without affecting residue/output; otherwise the suffix witness is finite, which explains why the source's arbitrarily-large conclusion needed sufficiently large Y. Every compatible Y in the actual defect graph beyond the threshold has an exact physical inverse; no modular mixing of distinct digits.

Reachability in the defect graph is exactly the subgroup multiples of gcd(m,G), G=gcd(b−1,{d^e−d}) from source: phase1 digit trades generate d−d^e, digit1 phases generate b−1, and conversely all defects are multiples of this gcd. This recovers the source's eventual guard, while the weighted distances price its actual finite onset.

Examples exact Dijkstra outputs:
- Base10 cubes mod27: reachable defects 0,3,6,9,12,15,18,21,24 have thresholds 0,8,16,1,8,16,1,8,16; all others infinite. In particular an input congruence compatible mod3 need not attain a small specified Y.
- Base10 cubes mod19: thresholds are 0 at defect0, 2 at defect18, 1 everywhere else; no hidden finite cost above2.
- Base9 cubes mod64: maximum finite threshold25; base10 cubes mod703: threshold9; base10 cubes mod100 reduce to the exact suffix minimization with a=2 and m=1.
These are shortest-path computations on actual digit phase/defect transitions, not prime-frequency estimates.

## 2. Minimum digit length: eventual exact periodic affine law

Let B=b−1, w=B^e. Write L_r(Y) for the minimum base-b digit length of such a positive n (infinity if infeasible). On each compatible output phase the trivial lower bound is L_r(Y)≥ceil(Y/w). The exact result is that, for all sufficiently large compatible Y,
```
L_r(Y+P) = L_r(Y)+ℓ, P=ℓ w,
```
and the eventual finite correction L_r(Y)−ceil(Y/w) is periodic in Y mod P. A constructive threshold can be obtained from the defect graph without guessing convergence.

Proof: append ℓ maximal digits B as a new MOST significant block to a witness of length L≥a. This adds output ℓw, and input value b^L(b^ℓ−1), zero mod both m and M_s. For each compatible Y residue modulo P select a sufficiently large seed Y₀ in the class beyond its defect threshold, find a literal witness length L₀≥a, and append as many full maximal blocks as needed. Therefore all large Y have minimal slack E=w L_r(Y)−Y bounded by the finite maximum E*=max(wL₀−Y₀) of these seeds. Since every nonmaximal digit costs at least one slack unit, there are at most E* nonmaximal digits in any such optimal word.

For exact eventual stabilization, start from the word consisting entirely of B, length L; its input residue is b^L−1. Replacing a digit B by d costs deficit w−d^e and subtracts address (B−d)b^j. For positions j<a keep their literal values; higher positions fall into ℓ phases. Once L≥a+ℓ(E*+1), each phase has enough actual positions for every multiset of ≤E* changes (reserve the leading position so it remains B). The maximal word residue b^L−1 depends only on L modℓ in that range. Hence for E≤E*, feasibility depends ONLY on (L modℓ,E,r), determined by a finite enumeration of low-place changes and multisets of high-phase defect letters. In the optimal range L=ceil(Y/w)+O(1), the list of candidate slack/phase pairs is identical upon Y→Y+ℓw and L→L+ℓ. This proves the recurrence and its effective stabilization threshold, sharper than the monotonic upper bound alone. The lower bound Y/w is asymptotically sharp, but the finite phase correction is retained.

Binary example b=2,M=7 (any e). Here w=1, ℓ=3. For large Y, L_r(Y)−Y as r=0,...,6 is:
- Y≡0 mod3: (0,2,2,3,1,2,1)
- Y≡1 mod3: (3,0,1,2,2,2,1)
- Y≡2 mod3: (2,3,2,0,2,1,1)
Construct by turning z maximal ones into zeros; their omitted residue sums are z terms from {1,2,4} mod7, and require 2^(Y+z)−1−r. At most three zeros suffice; direct finite-length DP confirms the table already for all Y≥4 (Y=3 has one larger actual entry). Padding by three high ones proves persistence of those witnesses for every matching output phase; the phase sum lower test proves optimality.

## 3. Structural dictionary and scope
The source's same-letter CRT condition is mandatory in both shortest-path and deficit enumerations (use a single phase and digit with its joint residue). [Higher integral overlap](../absolute-shtuka/hadamard-archive-5903-higher-integral-overlap-homology.md) similarly distinguishes individual scalar indices from the actual evaluation map; [physical four-clock bank](../chan-pak/hadamard-archive-5909-four-clock-physical-unit-center.md) gives exact modular target coverage but its absolute residual is sparse; [five-active height fence](../pollock-conjectures/hadamard-archive-5899-fixed-center-height-fence.md) gives the contrasting genuine absolute gap from a fixed mean. Peer Shannon S131 synchronized Zeckendorf DFA and Kaczynski S153 common-radix affine automata motivate retaining the finite carry graph rather than extrapolating from an observed quotient. The present inverse is for input residue and exact digit-power output; it does not prove primality of any witness, or settle Collatz or Gilbreath. It offers a reusable exact constraint language for linking successive arithmetic charts without losing finite output height.
