# S205: uniform six-hit limit for selector-free unary rebuilding

Source [S205 unary-ray barrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session205/unary-ray-menu-barrier/UNARY_RAY_BARRIER.md). It proves every fixed morphism with fixed end contexts has only finitely many plus hits on 1^n. Here we make the limit uniform over all contexts and all image lengths, by sharpening the transfer's minimal-polynomial bound.

**Theorem.** Let f(w)=p φ(w) q with arbitrary fixed context words p,q and arbitrary word-valued letter morphism φ. Among all positive n the equality H(f(1^n))=2H(1^n)+1 holds at most one time if φ(1) is empty, at most five times if its length is one, and at most six times if its length is at least two. In particular a menu of K such morphisms can serve at most 6K unary inputs, regardless of their size or context lengths; covering L distinct unary exponents requires at least ceil(L/6) menu entries.

Proof. Use the source's 28-state matrices A_a, common triangular order and diagonal multiset. Every nonempty image word v has product matrix M=A_v with rank 18: rank≤18 by the rank of each factor, rank≥18 because the diagonal principal submatrix on the 18 nonzero sites is triangular and invertible. The same applies to M², hence its zero eigenvalue is semisimple for EVERY product (not just individual letters).

Build the DAG on the common ordered states with an edge j→i whenever ANY A_a[i,j] is nonzero and i≠j. For eigenvalue label d=A_0[i,i], compute the maximum number of d-labelled sites on any directed path, counting endpoints. The exact values for d=0,1,2,3 are 3,3,2,1, respectively. This is a finite check of the source's already certified endpoint-forest matrices; independently regenerated in JS. A minimal replay appended after its verifier builds A and order:
```python
for d in range(4):
    dp = [0]*28
    for i in order:
        dp[i] = int(A[0][i,i]==d) + max(
            [0]+[dp[j] for j in order if pos[j]<pos[i]
                 and any(m[i,j]!=0 for m in A)])
    print(d,max(dp))
# 0 3; 1 3; 2 2; 3 1
```
Any off-diagonal product entry M[i,j] follows a path in that DAG. The resolvent of a triangular matrix expands over increasing paths; a path contributes a numerator of off-diagonal entries divided by the product of (t-diagonal site) along the path. Concatenating its product-matrix edges gives a path in the original union DAG, possible repeated shared endpoints counted only once. Thus the pole order of (tI-M)^(-1) at d^k for d>0 (k=|v|) is bounded by the maximum count of d-labelled original sites. Together with semisimple zero this proves the uniform annihilator
```
t (t-1)^3 (t-2^k)^2 (t-3^k).
```
Hence for n≥1 every context scalar is P_1(n)+P_2(n)2^(kn)+c3^(kn) with degree P_1≤2, P_2≤1. Subtract the target 2^(n+1)+3. For k=1 this is a nonzero exponential polynomial in a six-dimensional real Chebyshev system. It cannot vanish identically because at n=1 it would give a physical tournament of count 7, forbidden by the source's credited all-order theorem. For k≥2 the additional basis 2^n is distinct, with nonzero coefficient, so the system has dimension seven.

For completeness, a nonzero exponential polynomial sum p_j(t)e^(λ_j t) at distinct real λ_j has at most sum(deg p_j+1)-1 distinct real zeros: divide out the first exponential and differentiate deg p_1+1 times, using Rolle at each step, to eliminate that polynomial, and induct on the number of exponents. If the derivative vanishes identically, the original was a polynomial after rescaling and obeys its own degree bound. This proves at most five or six positive integer hits. Empty images are constant, giving at most one. The finite menu bound follows by union.

Connections: S171's finite linear character receiver, S192 real-rooted path-count law, S203 continuation lattice distinguish formal dimension from the actual observable transfer; here the common triangular path labels give a substantially smaller uniform degree bound than the 28-register characteristic polynomial. This is an obstruction only to selector-free morphisms and fixed contexts; arbitrary finite-state or input-dependent rewriting and unrestricted Chan–Pak remain open.
