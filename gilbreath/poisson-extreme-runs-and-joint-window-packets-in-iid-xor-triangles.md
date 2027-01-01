# A Poisson law for extreme XOR runs and the joint law of both window counts

Start with N independent fair bits. Row d+1 is the adjacent XOR of row d; use **left** indices. A run means a maximal constant interval in a row. This is an iid comparison for the [deterministic deep prime half-gap scan](https://github.com/eliottcassidy2000/each-problem/commit/808fe2a16b3b4e26c73ed1298f57ef51e452c68a), **not** a randomness claim for primes.

Let ℓ=ℓ(N) be an integer with N²2^(−ℓ)/4 → λ in (0,∞), passing to a subsequence as needed. The number of one-runs of length at least ℓ, anywhere in the whole triangle, converges to Poisson(λ). More precisely, counts of runs of exact lengths ℓ+t, t=0,1,…, converge jointly to independent Poissons of means λ·2^(−t−1). In particular

    Pr(longest one-run < ℓ) → exp(−λ).

The longest zero-run is one shorter than the longest one-run with probability tending to one. If A,B count **all windows** of length ℓ of ones and zeros respectively, their joint limit is

    (A,B) ⇒ Σ_{i=1}^P (1+T_i, T_i(T_i+1)/2),

where P is Poisson(λ) and the T_i are independent of P and one another, with Pr(T=t)=2^(−t−1), t≥0. The two variance/mean ratios of the limit are 3 and 13; its covariance is 10λ. Two separate Poisson approximations for the raw windows would lose this shared mark.

## Why the higher-order dependencies are negligible

Pair independence alone would not justify this theorem. The key is that a dependent new run has few possible locations, and normally depends on only one of the earlier locations.

Fix a maximum mark J and a factorial moment of total order r. Ignore the two row boundaries for now. An exact run event is a specified pattern 0, then L=ℓ+t ones, then 0. Call i the index of its first zero and d the depth. Its row-space of binary linear tests on the N inputs, represented as coefficient polynomials, is

    V(i,d,w)=x^i(1+x)^d · {polynomials of degree < w},  w=L+2≤D=ℓ+J+2.

Indeed an output bit with left index j has polynomial x^j(1+x)^d. There is no truncation because i+d+w≤N. A compatible system of rank h has probability 2^(−h). A tuple of events whose row-spaces form a direct sum is therefore independent.

In an ordered tuple of distinct events, greedily keep a space when it meets the span of those kept so far only at zero. Call the s kept locations the basis; their direct sum W has dimension at most rD. Every discarded space intersects W nontrivially, even though it need not be contained in W.

1. **Few discarded locations.** For a space W of dimension h, at most h distinct orders of vanishing at x=0 occur among its nonzero elements: distinct orders imply independence. Likewise at x=1. A nonzero common element of V and W has those orders in [i,i+D) and [d,d+D) respectively. Thus for fixed W there are at most (rD²)² possible discarded positions per prescribed mark.
2. **Exceptional bases are sparse.** Call a basis generic if its i's, d's, and i+d's are separately pairwise separated by more than 10D, and
       
       |i_a+d_b−(i_c+d_c)| > 4D   unless a=b=c.

   Among s-tuples at most O_r(D N^(2s−1)) fail: each forbidden condition is a slab about a nontrivial linear equation. Boundary constraints only shrink the count.
3. **A generic dependence is a pair dependence.** Take a nonzero element of V∩W, written as a sum of nonzero contributions from some basis locations. Among these contributions the least order at 0, least order at 1, and greatest degree are each uniquely attained by separation, so cannot cancel. The possible degree of the common element is in [i+d,i+d+D). Hence i is within D of the i_a giving the first minimum, d within D of d_b giving the second, and i+d within D of i_c+d_c giving the maximum. Genericity forces a=b=c. Any other contributing location would have both coordinates larger and therefore could not have smaller degree. Thus V∩W is contained in that one basis space (the same a is forced for every element by i-separation).
4. **The pair still pays almost full rank.** Consider just the ℓ or more *one* tests of the two events. At equal depth any overlap of one intervals either forces a neighboring zero to be one, or gives identical events, which factorial moments omit. At distinct depths any nonzero intersection of the one-test spaces makes the events incompatible. To see this, form the lcm of their two monomial factors x^u(1+x)^d, where u is the first one index. If any common nonzero polynomial fits the two degree ceilings, so does this lcm. Its prescribed value for each event is the sum of the quotient coefficients, hence the quotient evaluated at 1. This gives zero at the shallower depth and one at the deeper. Consequently in a compatible distinct pair the inner spaces are independent. Adding the two boundary tests for each event can create intersection dimension at most four. In a generic basis the first discarded event therefore adds at least ℓ−2 dimensions beyond W.

For s<r, sum the joint probabilities. Each basis costs at most 2^(−sℓ). Nongeneric bases thus contribute at most

    O_r(D N^(2s−1) (rD²)^(2(r−s)) 2^(−sℓ)) = o(1).

Generic bases with a discarded event contribute at most

    O_r(N^(2s) (rD²)^(2(r−s)) 2^(−sℓ) 2^(−ℓ+2)) = o(1).

The same bounds hold for their hypothetical products of marginal probabilities. This argument permits long-range algebraic dependencies; it does not assign disjoint input cones.

For a fixed mark t there are (1+o(1))N²/2 possible interior positions, each with probability 2^(−ℓ−t−2). Summing the products on distinct tuples gives the independent Poisson factorial moments. By the preceding bounds the actual mixed factorial moments have the same limits. This proves finite-dimensional convergence by the factorial-moment criterion. The probability of a boundary one-run of length ≥ℓ is O(N2^(−ℓ)), since the bits in each row are independent fair bits. The probability of any run of ones longer than ℓ+J is O(N²2^(−ℓ−J)). Sending J to infinity proves the stated marked law, including the maximum.

## A deterministic packet identity

At any positive depth, a maximal zero-run of length m arises from a unique maximal constant interval of length m+1 one row above. This holds at boundaries too: a neighboring zero in the child would mean the parent interval can be extended. Thus runs of ones at any depth and runs of zeros on row zero generate disjoint genealogies of zero-runs. This refers to distinct maximal-run records, not disjoint input supports.

A length L one-run contributes (L−ℓ+1)₊ one-windows and triangular((L−ℓ)₊) zero-windows at all later depths combined. A length L initial zero-run contributes triangular((L−ℓ+1)₊) zero-windows, where triangular(h)=h(h+1)/2. The latter vanish with probability tending to one. This proves the compound law by truncating the marks as above. Its moments follow from E[T,T²,T³,T⁴]=(1,3,13,75) componentwise. For the assertion about the two maxima, row-zero zeros exceed 1.5 log₂ N with probability o(1); the one maximum exceeds 1.5 log₂ N+1 with probability tending to one, by using a fixed but arbitrarily large downward shift of ℓ and then taking that shift to infinity.

Finite check of the packet identity on every nonempty binary tape through length 12 and every possible window length (90,114 tests):

~~~python
from itertools import groupby
cnt=0
for n in range(1,13):
 for x in range(1<<n):
  a=[x>>j&1 for j in range(n)]
  lens=[[],[]]
  for y,g in groupby(a):
   if y==0:lens[0].append(len(list(g)))
  row=[]
  while a:
   row.append([[],[]])
   for y,g in groupby(a):
    z=len(list(g));row[-1][y].append(z)
    if y:lens[1].append(z)
   a=[i^j for i,j in zip(a,a[1:])]
  for l in range(1,n+1):
   tot=sum(max(0,z-l+1) for (c,d) in row for z in c)
   f=lambda k:k*(k+1)//2
   assert tot==sum(f(max(0,z-l)) for z in lens[1])+sum(f(max(0,z+1-l)) for z in lens[0])
   cnt+=1
print(cnt)
~~~

This is a lattice limit, not a single unshifted continuous extreme-value distribution. The proof requires fair independent initial bits; the finite observed record on prime gaps is separate.
