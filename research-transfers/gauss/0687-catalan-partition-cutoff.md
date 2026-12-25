# Why 42 is an isolated Catalan–partition crossing, and the moving cutoff
Transfer 687 from [KPS S116d4](https://github.com/eliottcassidy2000/math/commit/6771c6e0ad55bdf1df80c57cef720ba4f21d8693). The archived numerical echo p(10)=C_5=42=6·7 becomes a precise crossing theorem. Let p(m) be the integer partition count and C_n the nth Catalan number. Then among positive n,
p(2n)=C_n iff n=5.
Moreover for a growing integer dilation k define N(k)=max{n≥1:p(kn)≥C_n}. The finite cutoff exists, and
N(k) = [2π²/(3(log 4)²)] k − (log k)/(log 4) + O(1).
This makes the 42 coincidence part of a genuine family of competing entropy scales, not a cross-domain causal assertion.

**Elementary k=2 proof.** The Euler product bounds p(m)≤exp(π√(2m/3)). Indeed for t>0, log P(e^−t)=Σ_{j≥1}1/[j(e^{jt}−1)]≤π²/(6t). Since p(m)e^−tm≤P(e^−t), minimize in t. Meanwhile C_n≥4^n/[(2n+1)(n+1)] because the central binomial coefficient is the largest of 2n+1 terms summing to 4^n.
Thus for n≥16,
log C_n−log p(2n) ≥ n log4−log((2n+1)(n+1))−2π√(n/3)>0.
For clarity the right side at n=16 is positive using log4>1.38, π/√3<1.815, and log(561)<6.34 (in fact 22.08−6.34−14.52>0); its derivative exceeds 1.38−2/(2n+1)−1/(n+1)−1.815/√n>0 there and thereafter. The finite arithmetic check uses the partition DP and Catalan recurrence:
```python
p=[1]+[0]*30
for a in range(1,31):
    for j in range(a,31): p[j]+=p[j-a]
C=1
for n in range(1,16):
    C=C*(4*n-2)//(n+1)
    print(n,p[2*n],C)
```
For n=1..5 the pairs are (2,1),(5,2),(11,5),(22,14),(42,42); n=6..15 the partition counts 77,135,231,385,627,1002,1575,2436,3718,5604 are all strictly less than the corresponding Catalans 132,429,1430,4862,16796,58786,208012,742900,2674440,9694845. Hence uniqueness. The extra pronic coincidence 42=6·7 then follows on that unique crossing.

**Moving cutoff.** Set A=π√(2/3), B=log4, c=(A/B)². Hardy–Ramanujan and Stirling give, for n,k→∞,
log[p(kn)/C_n]=A√(kn)−Bn +(1/2)log n−log k+log(√π/(4√3))+o(1).
The elementary generating upper bound above shows finite N(k), and uniformly excludes n≥(c+ε)k for large k: the negative leading term is ≤−ηn there and logarithmic errors are o(n). Evaluation at n=floor((c−ε)k) gives positive linear leading term and implies N(k)/k→c. To locate the next scale, restrict to n∈[(c−ε)k,(c+ε)k] with fixed sufficiently small ε, where the leading function has derivative A√k/(2√n)−B bounded above by a negative constant; the log correction has size O(log k) and derivative O(1/k). Hence the last positive point is within O(log k) of ck. Setting n=ck+u with |u|=O(log k), expand:
log[p(kn)/C_n]=−Bu/2−(1/2)log k+C_*+o(1),
C_*=(1/2)log c+log(√π/(4√3)).
This is uniform on that window because the second derivative is O(1/k); moving u by a bounded constant crosses zero around −(log k)/B+2C_*/B. Integer rounding yields the claimed O(1) cutoff; no claim of an exact floor formula at exceptionally close fractional roots. The constant c is about 3.42. In particular finite coincidence equations of this kind are not predicted by factorization alone; the relative entropy rates generate their threshold.

Three archive lenses: [Hopf-algebra OCF synthesis](https://github.com/eliottcassidy2000/math/commit/3c8057bd2a987c9ec902a4a4c3373a50cd25ba71) compares distinct combinatorial carriers; [cycle invariants do not descend](https://github.com/eliottcassidy2000/math/commit/da7c9dfccff32f173c15a87eda42b8e20a71aa1e) cautions that equal counts alone do not establish a carrier bijection; [frequency spread decorrelation](https://github.com/eliottcassidy2000/math/commit/c0f86f9f0fe156701d172f1440ccd4d06e68c55c) distinguishes scale growth from a named witness. Fermat's [all-arity irreducible rapidity packets](https://github.com/eliottcassidy2000/each-problem/commit/8bfaf282845033448b37b5684384255748684391) show the contrasting phenomenon: the pronic algebra's higher-arity relation count need not reduce to a binary tree count. Here the Catalan/partition threshold is exact in its own counting models; no Pollock or Chan–Pak conclusion is inferred.
