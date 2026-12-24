# S94 transfer: exact exponential rate of root-height survival at critical ternary renewal boundaries

Source: [S94, pinned](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session94_recursive_ports_crt_clocks_20261029/dynamics/VALUATION_TREE_CLOCKS.md). This is chronological transfer 295/5415, index 4940. It gives a new **boundary-density** theorem for ordinary positive odd Collatz sources, not a proof of Collatz or a simulation of a Turing machine.

## Construction
Parse accelerated odd Collatz valuations a into independent critical ternary trees: the breadth-first queue starts at 1, adds 2 if a is even and subtracts 1 if a is odd, stops at zero, then restarts. Under odd Haar every finite valuation cylinder is a residue class of mass 2^(-D); digits are iid P(a=j)=2^-j. Each tree is finite almost surely. Define N=tree population, D=sum of its valuations, and Y=N log 3-D log 2, the log multiplier of the stopped affine map. Successive stopped blocks have iid (N,D,Y), since they read disjoint successive valuation digits at stopping times.

For 0<=s<=1 let M(s)=E exp(sY). By nonnegative recursion it is the least nonnegative solution
  M = a_s + b_s M^3,
  a_s=2*3^s*2^(-s)/(4-2^(-2s)),
  b_s=3^s*2^(-2s)/(4-2^(-2s)).
At s=0 the least root is 1 (critical); at s=1 it is 1 (a=.8,b=.2, subcritical). At 0<s<1 the sum a_s+b_s=E[(3/2^a)^s]<1 by strict Holder; thus the least root is <1. The derivative in M at that root is strictly less than 1 (the convex polynomial a+b M^3-M crosses from positive to negative before 1). Hence M is analytic in the interior, and continuous at 0 and 1 by domination of exp(sY) by 1+exp(Y). The law of Y is nonconstant, so log M is strictly convex. There is a unique interior minimizer s_* and rho=M(s_*)<1.
Numerically s_*≈0.3035746 and rho≈0.837559945 (illustrative floating point, not certified rounding). This is an exact constant defined by a one-dimensional minimization of the least cubic root.

At s=1, the weight exp(Y) changes the offspring probabilities from (2/3,1/3) to (4/5,1/5), exactly. The digit measure becomes P_1(a=j)=3*4^-j, and total-progeny mean becomes 1/(1-3/5)=5/2. Thus the size-critical tree is subcritical when weighted by its actual arithmetic multiplier. This change of measure retains the ordered valuation labels.

## Exact exponential rate
Let q_k be the limiting relative density among positive odd seeds for which the first k completed tree-boundary iterates all exceed the initial seed. (No requirement on intermediate iterates.) For fixed k, this density exists and is
  q_k=P(S_1>0,...,S_k>0), S_j=Y_1+...+Y_j.
Indeed any finite k-block word gives a disjoint positive odd residue class; its boundary endpoints are (3^n x+B)/2^d. The comparison for large x is exactly the comparison of 3^n and 2^d, which cannot tie. Finite clock cutoffs exhaust Haar mass 1, and upper/lower limiting natural density differ by at most the unexhausted mass, proving the equality without an invalid infinite-union interchange.

Upper bound q_k <= P(S_k>0) <= rho^k by Chernoff at s_*.
For a matching exponential lower rate, tilt each block by exp(s_*Y)/rho. Under this iid law E_*Y=0 and 0<Var_*Y<infinity (analytic mgf locally). The CLT gives P_*(0<S_k<=sqrt(k)) bounded below by a positive constant for large k. For any list with positive total, cut it after a minimum of the first k partial sums (including zero, excluding the final sum). Its cyclic rotation has every partial sum nonnegative; here no nonempty consecutive segment has log multiplier zero, by unique prime factorization of 3 and 2, so they are strictly positive. The iid tilted law is invariant under all k cyclic rotations. Consequently the probability that a list is both in this endpoint interval and stays positive is at least c/k. Undoing the tilt gives
  (c/k) exp(-s_* sqrt(k)) rho^k <= q_k <= rho^k.
In particular lim q_k^(1/k)=rho. This proves the exponent without claiming a sharper polynomial prefactor. Requiring descent at *every* intermediate odd visit could change the exponent; renewal survival is necessary for any positive seed that never drops, not sufficient. All limiting densities have k fixed before x tends to infinity. There is no uniform control over an infinite family of named positive integers.

## Exact finite replay
Enumerating stopped valuation compositions with D<=18 gives 2056 words in 25 (N,D) bins. For N=3r+1, D=4r+1+2h the count in each bin is binom(N,r)/N * binom(N+h-1,h), exactly. Replacing the cylinder weight 2^-D by 3^N 4^-D verifies the s=1 tilted law coefficientwise; the recursion proves normalization at all lengths.

Replay (Python 3, standard library):
```python
from collections import Counter
from math import comb
bins=Counter()
def rec(q,n,d):
    if not q:
        bins[n,d]+=1
        return
    for a in range(1,19-d):
        rec(q+(2 if a%2==0 else -1),n+1,d+a)
rec(1,0,0)
for (n,d),v in bins.items():
    r=(n-1)//3; h=(d-4*r-1)//2
    assert v==comb(n,r)//n*comb(n+h-1,h)
assert sum(bins.values())==2056 and len(bins)==25
```

## Cross-structure
- [Fixed-point genealogy and shared-root cycle inventories](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session94_recursive_ports_crt_clocks_20261029/ports/WEIGHTED_CYCLE_CARRIERS.md): critical branching alone does not retain arithmetic multiplier.
- [Golden eleven hostile](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session74_eleven_mechanisms_20261027/session74-clocks/RESULT.md): a different named root can change extinction, so only literal chronological returns count.
- [Antihydra counter barrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fixed_twists_conductors_reverse_potential_20261025/antihydra/ANTIHYDRA.md): a different additive stop can be universal in principle; our scalar queue does not encode it.
- Peer [least-counterexample receipt invariant](https://github.com/eliottcassidy2000/each-problem/commit/ddcfb9936cc45dfff82ee1c61a70c61f7fb5fdba) excludes noncanonical physical prefixes via smaller ancestors. The new renewal exponent offers a complementary density filter, not a way to upgrade a finite exclusion to universal halting. A natural next attempt is to measure the whole prefix-canonical survivor language under the s_* tilt, not assume independence.

