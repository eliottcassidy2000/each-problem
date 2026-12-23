# S6047 — abelian skew conference exponent fence and exact order27 groups

Source: [odd center27](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_odd_center27_20261118/README.md). It constructs a Paley sign board on F27 additive group, excludes Z27, and distinguishes the integer Collatz 27-clock. The new result extends the obstruction to all odd-order cyclic groups and resolves the intermediate Z9×Z3 at order27.

## Exponent theorem

Let G be finite abelian of odd order n>1. A translation-invariant tournament sign f has f(0)=0, f(x)=±1 elsewhere, f(−x)=−f(x). Its Gram is nI−J iff every nontrivial Fourier eigenvalue λχ=Σ_x f(x)χ(x) is ±i√n, by diagonalizing the translation matrix and using skew symmetry.

First n must be a power p^a of a single odd prime. Indeed if distinct primes p,q divide n, G has characters of orders p and q. Then i√n belongs to both Q(ζ_p),Q(ζ_q). Their intersection is Q: the composite cyclotomic field Q(ζ_pq) has degree (p−1)(q−1), equal to the product of the degrees. This contradicts i√n being nonreal. A doubled regular tournament of odd order has common-outneighbor count (n−3)/4, so n≡3 mod4 (or derive from the integral Gram/row-sum conditions as in S6038). Consequently p≡3 mod4 and a is odd.

If G has a cyclic quotient of order p^e, push f down to g(t)=Σ_{x:π(x)=t} f(x), an integer odd function on Z/p^e. For every nontrivial character of that quotient its Fourier eigenvalue is still ±i√n, lying in Q(ζ_p), since a odd and the quadratic Gauss sum for p≡3 mod4 is sqrt(−p). All automorphisms ζ_{p^e}↦ζ_{p^e}^u with u≡1 modp fix these values, hence Fourier inversion gives g(ut)=g(t) for those u. In particular the p^{e−1} units with a fixed nonzero residue r modp have the same integer value g(r). Evaluate the order-p eigenvalue:

λ=Σ_t g(t)ζ_p^t=p^{e−1} Σ_{r=1}^{p−1}g(r)ζ_p^r.

The multiples of p in this sum cancel by oddness. Thus λ/p^{e−1} is an algebraic integer. Its squared absolute value n/p^{2e−2}=p^{a−2e+2} is a rational algebraic integer and therefore an integer. Hence

                 e≤(a+1)/2.

Every abelian p-group of exponent p^e admits such a cyclic quotient, so this bounds its exponent. In particular if G is cyclic, e=a and a≤1. **A cyclic translation-invariant doubly regular tournament of odd order >1 must have prime order p≡3 mod4.** The prime case exists by Paley; indeed the Galois action determines the Fourier sign pattern from one eigenvalue (the quadratic character of the cyclotomic Galois group), so Fourier inversion gives the Paley sign or its negative. Not an exclusion of nonabelian or arbitrary relabeling-invariant tournaments.

## All three abelian groups of order27

The theorem excludes Z27 and leaves Z9×Z3 by its exponent inequality, so an extra constraint is needed. A full signed board is specified by one sign on each of 13 antipodal pairs. Enumerate all 8192 possibilities on each group, and for each nonzero translation t test the exact autocorrelation Σ_x f(x)f(x−t)=−1. Results:

| group | valid sign boards | minimum number of failed nonzero translations |
|---|---:|---:|
| Z27 | 0 | 10 |
| Z9×Z3 | 0 | 12 |
| Z3³ | 288 | 0 |

Thus Z3³ is the only compatible abelian translation group at order27. The 288 are named sign boards, not iso classes. No assertion about uniqueness of DRT27 or about other abelian groups at larger exponents.

Exact replay:

```python
from itertools import product
for mods in [(27,),(9,3),(3,3,3)]:
    G=list(product(*(range(p) for p in mods)))
    I={x:i for i,x in enumerate(G)}
    def sub(x,y):return tuple((a-b)%p for a,b,p in zip(x,y,mods))
    M=[[I[sub(x,y)] for y in G] for x in G]
    pairs=[(i,M[0][i]) for i in range(1,27) if i<M[0][i]]
    assert len(pairs)==13
    good=0;best=26
    for mask in range(8192):
        f=[0]*27
        for k,(i,j) in enumerate(pairs):
            f[i]=1 if mask>>k&1 else -1
            f[j]=-f[i]
        bad=sum(sum(f[i]*f[M[i][t]] for i in range(27))!=-1 for t in range(1,27))
        best=min(best,bad);good+=bad==0
    assert (good,best)=={(27,):(0,10),(9,3):(0,12),(3,3,3):(288,0)}[mods]
```

Archive roots: stitched rational two-cycle {±1/4} mod27, Nagell–Ljunggren cubic valuation (18²+18+1=343 not27), and skew-Hadamard border. [S6038](https://github.com/eliottcassidy2000/each-problem/commit/274a8590a05d81c3b448f6fd250be63fc78ac6f3) defines the exact triangle-switch variance minimum; the new group obstruction rules out that minimum on the two non-elementary abelian order27 regular translation classes. Gauss's [square-sum common-neighbor Gram](https://github.com/eliottcassidy2000/each-problem/commit/b548ca43ba7815bb133f8faa03404f25358076fd) similarly retains actual Gram entries, rather than a scalar spectral moment. Not an absolute shtuka construction or a Collatz proof.
