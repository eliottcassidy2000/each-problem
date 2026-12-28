# Klein S15: the prime-power cyclotomic zero-mode tree

[Source THM-590 and honest status ledger](https://github.com/eliottcassidy2000/math/commit/29a8874cd2af256d44bcaad014f6e5ac50af1cb0) prove the seven-site proper-subset nonzero gap. The [earlier binary gap audit](https://github.com/eliottcassidy2000/each-problem/commit/df663921b7b12121c87e3c229b21fb574071bd8f) gives exact gap types and distinguishes weighted cores. This note extends the zero boundary to the actual prime-power tower, including all imprimitive frequencies and their dependence. It does not assert a positive gap for all proper composite cores.

Let p be prime, a≥1, N=p^a, and X a binary subset of Z/N. Define Z_j as vanishing at a frequency of exact order p^j, j=1,...,a. For each residue mod p^j count occupied sites in X with that residue, obtaining integers c_r. Vanishing at ANY frequency of exact order p^j is equivalent to vanishing at ALL such frequencies by Galois conjugacy. The polynomial of coefficients c_r has degree <p^j; the minimal polynomial is Φ_(p^j)(t)=Σ_(b=0)^(p−1)t^(b p^(j−1)). Therefore vanishing holds exactly when
c_u=c_(u+p^(j−1))=...=c_(u+(p−1)p^(j−1)) for every u mod p^(j−1).
Indeed every polynomial multiple of Φ below degree p^j is Φ times a degree <p^(j−1) polynomial, so the displayed equality is both necessary and sufficient. The finest level j=a is binary and means X is a union of complete cosets of the order-p subgroup. Lower levels impose equal *counts*, not equality of translated subsets.

## Joint zero-mask transfer

Construct the rooted p-ary residue tree with levels j=0,...,a, each level splitting a residue into its p children. Leaf weights are 0 or 1. A chosen zero level j means the p child-subtree occupancies of every node at level j−1 agree. For any J⊆{1,...,a}, start the polynomial F=1+t at leaf level. For j=a,a−1,...,1, if j∈J use
F_new(t)=Σ_r ([t^r]F)^p t^(pr),
otherwise use F_new(t)=F(t)^p.
Independent subtrees prove the recurrence: the first update selects equal child occupancies and counts their independent configurations, the second freely convolves them. Evaluate at t=1 to count exactly the intersection of all Z_j, j∈J. Inclusion-exclusion gives #cores with at least one nonzero-frequency zero. Boolean Möbius inversion gives every exact zero-level mask, hence the distribution of the number of zero nonzero frequencies Σ_(j∈mask) φ(p^j). This is a named tree, not a product of independent level probabilities.

In particular for a=2:
#(Z_1∪Z_2)=Σ_(r=0)^p binom(p,r)^p + 2^p−2.
The intersection has only the empty and full subsets (a union of complete fibers gives counts 0 or p at mod p; equal counts require all equal). At 49 sites the exact number is 132,282,418,046, in contrast to the prime's two zeros.

## Sharp asymptotic for fixed prime, increasing a

For a uniform subset, put u_M=Σ_r (2^(−M) binom(M,r))^p. Independence on separate residues gives Pr(Z_j)=u_(p^(a−j))^(p^(j−1)). For fixed p, local Stirling asymptotics for the fair binomial and a Gaussian Riemann sum give
u_M ~ p^(−1/2)(2/(πM))^((p−1)/2).
For completeness in the central window |r−M/2|≤M^(1/2+δ) with 0<δ<1/6, Stirling uniformly yields 2^(−M)binom(M,r)=(1+o(1))√(2/(πM)) exp(−2(r−M/2)^2/M); beyond it the binomial Chernoff bound is exponentially small. Summing the pth power and using the mesh 1/√M yields the displayed integral.

The union over higher levels is negligible relative to Pr(Z_1). For 2≤j≤a/3, the bound u_M≤(C/√M)^(p−1) from the maximum binomial atom gives a sum bounded by a·exp(−(p−1)p(a·2/3)log(p)/2+O(p)), where the minimum base exponent at j≥2 is attained by the crude p lower bound, and the constant can safely be absorbed by using (a−j)log p/2−log C≥a log p/3−log C. Since 2p/3>1 for p≥2, this decays strictly faster than Pr(Z_1). For j>a/3, each binomial maximal atom is ≤1/2 for M≥1 (the maximal mass is nonincreasing under convolution by a fair Bernoulli), so Pr(Z_j)≤2^(−(p−1)p^(j−1)), doubly exponential in a/3. This bounds the total by o(Pr(Z_1)). Thus

Pr(at least one nonzero-frequency zero) ~ (1/√p)(2/(π p^(a−1)))^((p−1)/2).

Proper composite cores can be exact zeros, but almost all uniform binary cores are nonzero in every frequency as a grows. Neither statement provides a quantitative positive gap for arbitrary weighted cores nor an LRC floor.

## Exact replay

```
2 1 2 2 4 2
2 2 4 8 16 6 4
2 3 8 96 256 70 36 16
2 4 16 16896 65536 12870 4900 1296 256
2 5 32 739236864 4294967296 601080390 165636900 24010000 1679616 65536
3 1 3 2 8 2
3 2 9 62 512 56 8
3 3 27 5417630 134217728 5280932 175616 512
5 1 5 2 32 2
5 2 25 206282 33554432 206252 32
7 1 7 2 128 2
7 2 49 132282418046 562949953421312 132282417920 128
```
Columns p,a,N,union-count,total-count,individual-level counts. Exhaustively enumerated all binary masks for N≤16 and checked directly using equal residue counts; independently implemented the transfer for p∈{2,3,5,7}, a≤3 (and a≤5 for p=2). The following standalone Python reproduces the integer recurrence.

```python
def multiply(F,G):
    H=[0]*(len(F)+len(G)-1)
    for i,x in enumerate(F):
        for j,y in enumerate(G):H[i+j]+=x*y
    return H
def intersection(p,a,mask):
    F=[1,1]
    for j in range(a,0,-1):
        if mask>>(j-1)&1:
            G=[0]*(p*(len(F)-1)+1)
            for r,x in enumerate(F):G[p*r]=x**p
        else:
            G=[1]
            for _ in range(p):G=multiply(G,F)
        F=G
    return sum(F)
def zero_union(p,a):
    return sum((-1)**(mask.bit_count()-1)*intersection(p,a,mask)
               for mask in range(1,1<<a))
for p,a in [(2,4),(2,5),(3,2),(3,3),(5,2),(7,2),(7,3)]:
    print(p,a,zero_union(p,a))
```

## Transfer lenses and limits

- [Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3) motivates comparing actual generations rather than independent scalar reports.
- [Prime-power carry budget](https://github.com/eliottcassidy2000/math/commit/56ff9c08132d44645792a1cb6d4333eaf0564675) retains levels of valuation, as the order of a character must be marked here.
- [Hidden-cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05) distinguishes a descended direction from its full fiber. Equality of counts at a coarse level cannot be replaced by literal translation invariance.
- [Peer dyadic-ternary direct-bank finite-depth union](https://github.com/eliottcassidy2000/each-problem/commit/ece4de05950c6602a8bb4cf2b57cf8085409e497) likewise separates the size of an individual filter from the union across dependent levels, but that is an inverse Collatz problem, not cyclotomic evaluation.

The source's conditional uniform 3/π² floor has already been refuted in the two-bank finite scope; its nonzero prime-seven fact remains valid. The prime-power zero-mask decoder is exact, not a modular-cusp identification.
