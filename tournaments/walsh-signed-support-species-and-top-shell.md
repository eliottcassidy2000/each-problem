# S72 transfer: exact signed support species and the missing even-order top shell

The manifest checkpoint [S72](https://github.com/eliottcassidy2000/math/commit/aa9a560240c40588eb689326baea12a522bc3368) contains only session metadata; its actual mathematical result is preserved in the [broadcast degree-drop proof](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/agents/broadcast/archive/MSG-195-from-kind-pasteur-2026-03-14-kind-pasteur-2026-03-14-s72-d.md). The reversal argument proves the vanishing of degree n−1 for even n; here we give the exact leading even shell and an all-degree signed species refinement of the [even-block Walsh formula](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38).

Let x_ij (i<j) be the forward orientation bits, s_ij=2x_ij−1. For any selected adjacency set F of m edges, the Walsh coefficient of H in the s coordinates can be nonzero only when F is a linear forest (all components paths, including isolated vertices). Reverse a chosen nontrivial block of odd edge length: among full vertex orders containing F this pairs opposite signs. If any odd block exists the coefficient vanishes. Otherwise let b=n−m be the number of blocks and c the number of nontrivial blocks. Each has even edge length; there are b! orders of blocks and 2^c internal orientations. Their common sign ε(F) is the product of the ascent-minus-descent signs along the chosen paths, independent of which orientation is used. Hence the exact coefficient is
    2^(−(n−1)) b! 2^c ε(F).
No permutations outside the block completions can contribute. This proves the exact degree 2 floor((n−1)/2) for n>=2, by exhibiting an even-edge path of that maximum size.

## Exact top coefficients in the original orientation-bit basis

For odd n>=3, the maximal support is an unoriented Hamilton path. Its coefficient in x variables is ±2 and there are n!/2 such monomials. For even n>=4, every maximal support has precisely two odd-cardinality blocks. If one is isolated, the coefficient in x variables is ±2; these supports number n!/2. If both are nontrivial odd paths, the coefficient is ±4; these number
    (n!/8)(n/2−2).
Indeed select a size a∈{3,5,...,n−3}, order both blocks as unoriented paths and divide by two for their unordered roles. Thus the entire even top shell has
    n!(n+4)/16
nonzero monomials. At n=6 there are 360 magnitude-two terms plus 90 magnitude-four terms =450. The missing lower bound and multiplicities are exact. At n=2 the polynomial is constant 1.

## Signed support species: tangent hyperbolic vs geometric

For each n,b,c let P be the number of nonzero Walsh supports with positive sign and Q the number with negative sign, with b components and c nontrivial components. Then the exponential generating functions, with u marking all blocks and v marking nontrivial blocks, are

    Σ (P+Q) z^n u^b v^c/n! = exp(u[z+v z³/(2(1−z²))]),
    Σ (P−Q) z^n u^b v^c/n! = exp(u[z+v (tanh z−z)/2]).

Proof: a nontrivial admissible block is an unoriented path on an odd number l>=3 of vertices. There are l!/2 paths, giving the geometric series. Its signed count is A_l(−1)/2, where A_l(t) is the Eulerian polynomial over all orders: reversal preserves the sign for l odd. The Eulerian exponential generating identity Σ_{l>=0} A_l(t) z^l/l!=(1−t)/(exp((t−1)z)−t) at t=−1 becomes 1+tanh z. Removing the singleton term gives the signed block series. Components are unordered disjoint labeled blocks, so the exponential formula gives the displayed pair. Adding/subtracting and dividing by two recovers both integer counts at each degree and each number of nontrivial blocks. Multiplying by the coefficient magnitude above additionally gives the exact signed Walsh mass.

Write T_l for the positive odd tangent numbers, tan z=Σ_{l odd} T_l z^l/l!. For odd n, positive-minus-negative top monomials equals (−1)^((n−1)/2) T_n/2. For even n>=4 the sign excess among magnitude-two terms is (−1)^((n−2)/2)nT_(n−1)/2, and among magnitude-four terms is
    (−1)^((n−2)/2)(T_(n+1)−2nT_(n−1))/8.
To see the latter, the two-block product sum is 1/8 Σ_{a odd,3<=a<=n−3} binom(n,a)A_a(−1)A_(n−a)(−1). The sign is constant across all such size splits, and tan²z=(tan z)'−1 gives the tangent-number identity after deleting singleton cases. Its sum with the first sign excess is (−1)^((n−2)/2)(T_(n+1)+2nT_(n−1))/8. For n=6 the two groups have sign splits 204/156 and 50/40, respectively, before any coordinate relabeling. The resulting signed imbalance depends on the chosen increasing-index bit chart, unlike magnitude distribution, so it is a marked observer rather than an unlabeled invariant.

Exact top-shell counts can independently be checked without summing tournaments: enumerate all path permutations, select unoriented representatives (first vertex<last vertex); in the even case split into ordered odd blocks, divide by the order of the two blocks (or impose increasing minimum vertex), record the sign product. This is a closed combinatorial proof with no numerical extrapolation.

This refines the archived path-reversal degree drop into an exact all-degree signature and relates the sign register to tangent numbers (not merely odd/even cancellation). It does not determine H-spectrum coverage or Chan–Pak.

## Integer top-shell replay

Enumerating permutations and masking the edge set, retaining exactly one instance of each unoriented block support, gives signed coefficient histograms:
```
n=3: +2:1, -2:2
n=4: +2:4, -2:8
n=5: +2:34, -2:26
n=6: +2:204, -2:156, +4:50, -4:40
n=7: +2:1192, -2:1328
n=8: +2:9536, -2:10624, +4:4816, -4:5264
```
```python
from itertools import permutations
from collections import Counter
for n in range(3,9):
    signs={}
    for p in permutations(range(n)):
        for cut in ([0] if n%2 else range(1,n,2)):
            edges=[];sgn=1
            for i in range(n-1):
                if i+1==cut:continue
                a,b=p[i:i+2]
                edges.append(tuple(sorted((a,b))))
                if a>b:sgn=-sgn
            c=1 if n%2 else (cut>1)+(n-cut>1)
            key=tuple(sorted(edges));value=sgn*2**c
            assert signs.get(key,value)==value
            signs[key]=value
    print(n,Counter(signs.values()))
```
