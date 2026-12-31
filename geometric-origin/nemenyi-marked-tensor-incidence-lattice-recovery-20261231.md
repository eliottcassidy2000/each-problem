# Tensor-origin recovery by a marked incidence lattice

2026-12-31. A scoped unconditional tensor-operation theorem, using the usual closure of geometric-origin local systems under tensor products, duals, subquotients and finite-monodromy twists (Langer–Simpson, [arXiv:1604.03252](https://arxiv.org/abs/1604.03252), Prop. 2.10). It does not assume Christopher D. Long's proposed general central-isogeny theorem.

Source audited: Christopher D. Long, *Geometric Origin of Tensor Factors on Smooth Quasi-Projective Varieties*, Hexagon 2612.12768v1, 30 Dec 2026, PDF SHA256 f814392943c7b22b7ce70ecb86e56e0f005f4c77ca324e3af2b4b2add75b858e. The same numerical identifier on arXiv is a different paper. Long's introduction distinguishes geometric origin of End from that of the system itself; Proposition 8 uses End as a multiplication algebra, not a dimension or character; Theorem 9 is the proposed full-frame horizontal Hecke comparison, and Theorem 16/Corollary 17 use it to recover lifts. None of those categorical comparisons is required below.

## The marked lattice theorem

Let V_1,...,V_m be nonzero semisimple complex local systems of ranks r_i on a smooth connected complex quasi-projective variety, each with finite determinant. For integer rows a_j in Z^m, suppose the marked tensor T_j=⊗_i V_i^{[a_{ji}]} is geometric, where a nonnegative exponent means a tensor power and a negative exponent means the corresponding dual tensor power. Define
L = sum_i Z r_i e_i + sum_j Z a_j ⊂ Z^m.
If e_i belongs to L, V_i is geometric. Thus the full marked recovery is certified by the Smith normal form of the matrix of rank rows and tensor rows (all invariant factors 1). This is sufficient for actual local systems; it is also necessary for universal extraction by tensor operations from the named representations and determinants.

**Constructive proof.** Choose integer coefficients c_j such that E=sum_j c_j a_j equals e_i modulo the rank rows. Form U=⊗_j T_j^[c_j], geometric by closure. Reorder the actual labeled slots and pair positive and negative copies of each V_k by evaluation. Each pairing is surjective, so U has a quotient consisting of positive powers if E_k>0 or dual powers if E_k<0. For k≠i, E_k is divisible by r_k; wedge each full block of r_k slots to its determinant or dual determinant. For k=i, if E_i≥1, wedge all but the last slot in full rank blocks. If E_i≤0 and r_i>1, wedge dual slots into full blocks except for r_i−1 slots and use Λ^(r_i−1) V_i^* ≅ V_i⊗det(V_i)^*. If r_i=1 the factor is already a finite-monodromy determinant, so no extraction is needed. This gives a quotient isomorphic to V_i tensored with a product of finite determinant lines. Those lines have geometric origin: a finite étale cover realizes every finite character in its degree-zero cohomology. Twist back to recover V_i. All maps are equivariant, on the original actual local systems; this is not reconstruction from a multiset of traces.

The coefficients from Smith or integer elimination give an explicit finite tensor budget: sum_j |c_j| sum_k |a_jk| input slots, followed by evaluation and alternating projections. There is no proposed geometric Langlands comparison hidden in this construction.

**Sharp universal obstruction.** For the abstract product group G=∏ SL(r_i,C) with its standard representations, the central elements (ζ_i I) act trivially on every supplied T_j precisely when ζ_i^r_i=1 and ∏ ζ_i^a_ji=1. This group is Hom(Z^m/L,C^×). It acts trivially on all tensor/dual/direct-sum/subquotient constructions from the supplied representations. If e_i is nonzero in the quotient, a character of the finite abelian quotient detects it, acting nontrivially on V_i. Hence no universal construction of V_i using those inputs and determinant lines exists. An actual monodromy subgroup can have a smaller center/kernel, and geometric origin by other means need not be obstructed. In particular this is NOT a counterexample to Long's claimed general theorem.

## The rank-coprime branch and graph law

For two factors with ranks r,s and only V⊗W known geometric, L=< (r,0),(0,s),(1,1)>; quotient is cyclic of order gcd(r,s). Thus coprime ranks prove both geometric unconditionally, without the general End-to-lift criterion. More generally for a single product of m factors the obstruction has order (∏r_i)/lcm(r_i); complete extraction is possible exactly for pairwise coprime ranks in the universal model. The image of e_i has order gcd(r_i,lcm_{j≠i}r_j), from the possible values of ζ_i and the product relation.

Now suppose each edge of a connected graph supplies the geometric tensor V_i⊗V_j. All equations are ζ_j=ζ_i^-1, exactly the unoriented edge version of an alternating shore register. Put g=gcd(r_1,...,r_m).
- Bipartite graph: residual central group μ_g, with a single parameter and its inverse on the two shores.
- Graph containing an odd cycle: residual group μ_gcd(g,2); the odd closed walk forces ζ=ζ^-1.
For a bipartite component, adding a geometric tensor on signed exponent row a kills precisely the scalar power sum_i ε_i a_i, where ε_i=±1 is the shore sign. New residual order is gcd(g,sum ε_i a_i). For a nonbipartite component, use the ordinary parity of sum a_i instead.

Examples: three factors of rank 3 with all three pair products geometric are geometric individually (3 is odd). Three factors of rank 2 have a common sign obstruction on the three edges, but a geometric triple product removes it; the three pair reads plus one ternary read are a genuine 3+1 completion. Even for a two-edge path on three equal arbitrary ranks, the triple product has signed shore sum ±1 and suffices. A connected tree plus any triple with a 2+1 shore split suffices for arbitrary finite-determinant ranks. No claim that those extra products are automatically geometric is made.

## Historical structural connections

The [integral tensor separation and named continuation submodule](https://github.com/eliottcassidy2000/math/commit/80020bcc600c79db3303695133eefe03e1542849) motivates preserving the embedded row lattice rather than just its rank; [perpendicular boundary matching](https://github.com/eliottcassidy2000/math/commit/4ee030eb6cb0c4242770bc7bd41e41b7153c11f1) keeps the seam and unknown relative sheet signs; [linked versus separate Kummer overlap](https://github.com/eliottcassidy2000/math/commit/b6d53120c83e1f7f53a43bb85e5c206e6a77a03a) likewise retains a shared tower label. Here the missing label is a finite central character, with explicit Smith quotient and a constructive algebraic decoder.

## Exact finite graph verification

The graph parity law can be checked without numerical complex arithmetic by taking exponents in Z/lcm(r_i). The following exhaustive small example verifier checks every connected simple graph on up to four vertices and every rank tuple in {2,3,4,5}; it is only a check, the proof is above.
```python
from itertools import product,combinations
from math import gcd,lcm
from functools import reduce
checks=0
for n in range(2,5):
    edges=list(combinations(range(n),2))
    for mask in range(1<<len(edges)):
        E=[e for b,e in enumerate(edges) if mask>>b&1]
        colors={0:0}; bad=False
        old=-1
        while old!=len(colors):
            old=len(colors)
            for u,v in E:
                if u in colors and v in colors: bad|=colors[u]==colors[v]
                elif u in colors: colors[v]=1-colors[u]
                elif v in colors: colors[u]=1-colors[v]
        if len(colors)!=n: continue
        for rs in product(range(2,6),repeat=n):
            q=lcm(*rs); g=reduce(gcd,rs)
            K=[a for a in product(*[range(0,q,q//r) for r in rs])
               if all((a[u]+a[v])%q==0 for u,v in E)]
            assert len(K)==(gcd(g,2) if bad else g)
            for row in product(range(2),repeat=n):
                L=[a for a in K if sum(x*y for x,y in zip(a,row))%q==0]
                signed=sum((-1)**colors[i]*row[i] for i in range(n))
                predicted=gcd(gcd(g,2),sum(row)) if bad else gcd(g,signed)
                assert len(L)==predicted
                checks+=1
print(checks)  # 157760; exact replay completed
```

This isolates a strong family of solved branches and the exact information that a genuinely geometric lifting argument must add in the remaining central quotient.

## Removing determinant hypotheses: a separate rational-rank gate

Write R_j=rk(T_j). The determinant of T_j is the character ∏_i det(V_i)^(a_ji R_j/r_i). Whenever a_ji=0 the exponent is zero; otherwise R_j/r_i is an integer. Since rank-one geometric systems have finite monodromy (Langer–Simpson Prop. 2.10), every row of A diag(1/r_i) annihilates the determinant character vector modulo finite-order characters. Multiplication by a nonzero rational scalar is interpreted after clearing denominators. If A has full rational column rank, integer row elimination shows a nonzero power of each determinant is of finite order, hence each determinant itself is finite order. The earlier integer lattice test now applies with *no* determinant hypothesis. If rank(A)<m, choose an integral nonzero vector z in its kernel. On a variety admitting a nonfinite rank-one character χ (e.g. C^×), take V_i=χ^(z_i)⊗1^(r_i). All T_j are trivial but any z_i≠0 gives a nongeometric V_i. Thus rational rank is a genuine sharp obstruction to a universal all-factor theorem without determinant assumptions, whereas the residual Smith quotient is the separate finite central obstruction to tensor-only extraction.

For a connected graph, the edge row matrix has full rational rank exactly when a cycle is odd: the rational null vector has alternating signs and closes only on bipartite components. Thus all three rank-3 factors with geometric pair products are individually geometric even without prior determinant hypotheses. Likewise a connected tree plus one triple with 2+1 shore split has full rational rank AND residual central group trivial, proving all factors geometric for arbitrary ranks. This is a complete scoped theorem independent of the proposed Hecke comparison.

If End(V_i) are already geometric, a supplied word T_j need only have one nonzero geometric constituent: End(T_j) is the tensor product of the individual endomorphism systems (including duals), and evaluation on a nonzero constituent surjects onto T_j. The End(V_i) themselves are available by normalized partial trace from any fully geometric tensor word containing V_i. This gives a finite, marked route to apply the same test even when only selected constituents are known.
