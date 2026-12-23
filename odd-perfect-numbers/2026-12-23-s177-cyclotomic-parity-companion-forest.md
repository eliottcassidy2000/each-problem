# S177: cyclotomic parity companions and exponent-lift forests

December 23, 2026. Littlewood archive pass 42/5413 (index 5191).

[S177 Euler-aware order support](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session177_odd_perfect_20261104/oddperfect/odd_order_support_theorem.md) gives the maximal allowable sigma graph and its strong-connectivity condition. Its [LCM neighborhood closure](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session177_odd_perfect_20261104/oddperfect/lcm_neighborhood_closure.md) captures joint edge selection. The later exact valuation interface linked there already gives a finite-support decision procedure. Here we add a **support-order-only cap on nonprimitive transfers to primes 3 mod4**, using parity at each cyclotomic layer instead of the entire divisor sum. It rejects actual supports passing the maximal graph and both abundance bounds and supplies a named supplier-budget forest. It does not prove odd-perfect nonexistence or claim historical priority for cyclotomic factor chains.

## 1. Exact layer of a nonprimitive factor

Let N be odd perfect with Euler prime q, and S its complete odd prime support. Write p^a for one component, n=a+1 and r∈S, r≠p an odd target. Set d=ord_r(p) and V=v_r(p^d−1). For every positive integer m,

    v_r(Φ_m(p)) = V   if m=d,
                  1   if m=d r^j for some j>=1,
                  0   otherwise.                           (1)

This is elementary from the factorization p^u−1=prod_(m|u)Φ_m(p) and odd-prime LTE: its r-adic valuation is zero unless d|u, and otherwise V+v_r(u/d). The cumulative sum of the proposed right side over divisors of u is exactly this expression, since gcd(d,r)=1. Induction over u determines the individual cyclotomic valuations uniquely. In the geometric sum σ(p^a), m runs through the divisors of n other than 1, so d=1's primitive Φ_1 is excluded, recovering the archived denominator exception.

If m=d r^j with j>=1, r is the unique possible *nonprimitive* odd prime divisor of Φ_m(p): in a representation m=ord_s(p) s^k with k>=1, all prime factors of ord_s(p) divide s−1 and are smaller than s. Therefore s must be the largest prime factor of m, which is r. All other prime factors s of this layer have actual multiplicative order m by (1).

## 2. The residue-character companion theorem

Assume r=3 mod4. Call the nonprimitive layer m=d r^j parity-charged when the source/target satisfies

- d>1; or
- d=1 and p=3 mod4.

These conditions are sufficient for the allowed Euler exponents. If p is non-Euler and 3 mod4, then n is odd, so m is odd>1 and Φ_m(p)≡Φ_m(−1)=1 mod4 (for odd m>1, Φ_m(−1)=Φ_(2m)(1)=1). If p=1 mod4 and d>1, the index m contains at least two distinct primes, hence Φ_m(p)≡Φ_m(1)=1 mod4. This includes the Euler source, where the order d may be even. The elementary values at 1 follow from the identity product_(s|m,s>1)Φ_s(1)=m: Φ_m(1) equals the underlying prime if m is a prime power, and 1 otherwise, by induction. The −1 identity follows from the roots for odd m. The excluded case d=1,p=1 mod4 is real: Φ_(r^j)(p)≡r mod4, so the nonprimitive r already supplies the character and no companion is forced by this test.

If d r^j divides n in a parity-charged case, Φ_m(p) divides σ(p^a). It is odd and r occurs with valuation exactly one by (1). Its remaining factorization must multiply to 3 mod4. Therefore:

**Companion theorem.** There exists a prime s in the complete support S, with s=3 mod4, s>r, ord_s(p)=d r^j, and v_s(p^(d r^j)−1) odd.

Indeed the odd valuation of a 3-mod4 cofactor is forced by the residue character, and every factor other than r is primitive at layer m. No factor2 can be present because the layer is odd. Since m|s−1, s>=m+1>r, and if m is odd then s>=2m+1. This proves that a nonprimitive extra r-factor cannot be paid in isolation: it forces a *named larger prime of specified order*.

For 11-mod12 sources and odd layers, the stronger evaluation Φ_m(p)≡1 mod12 holds. If the nonprimitive target r is 11 mod12, the primitive companions collectively have product 11 mod12: both quadratic-character parities must be supplied. Primes 5 and7 mod12 can supply these separately, so one cannot always insist the companion itself is 11 mod12. This is a layer refinement of the archived mod12 outgoing parity, not just the same aggregate character.

## 3. Exponent-lift caps and a forest budget

For a specified complete support S and p,r with charged role, define J_{p,r} as the largest initial consecutive run of j=1,2,... for which S contains some s=3 mod4, ord_s(p)=d r^j and v_s(p^(d r^j)−1) odd. Since s must exceed r, this is a finite exact computation of orders and valuations on named support primes. If some jfails, every later lift on that arc is unavailable even if later orders happen to exist: a later exponent includes all earlier cyclotomic layers. Whenever the actual p→r edge occurs,

    v_r(n) ≤ J_{p,r},
    v_r(σ(p^a)) ≤ V + J_{p,r}   (d>1);
    v_r(σ(p^a)) ≤ J_{p,r}       (d=1).

For d>1 the valuation at the base primitive layer V is fixed and the rest is restricted by this cap. If d=1 and charged, the whole edge is nonprimitive. The bound is necessary, not sufficient: the companion may introduce other factors or demands.

There is also a **joint forest constraint in each supplier row**. For every required charged pair (r,j) with j<=v_r(n) on an occurring edge, choose one companion s as above and draw r→s. Each s can serve at most one such pair for this fixed p, because its order is a single m, and the largest prime divisor of m is exactly r with j=v_r(m). In particular choices for different layers cannot silently reuse the same companion even if the endpoint is admissible for many other prime sources.

All arcs strictly increase prime value, and each vertex has indegree at most one. The resulting graph on outgoing 3-mod4 targets is a forest (an undirected cycle with an acyclic orientation would force a vertex of indegree two). Thus if R_p is the actual set of 3-mod4 targets of p,

    sum_(r∈R_p, charged) v_r(a_p+1) ≤ max(0, |R_p|−1).

The stronger order-label cap J is often more useful on a small support; the forest inequality gives a uniform per-supplier restriction regardless of the exponents. It is not an assumption that the original sigma digraph is acyclic: this auxiliary graph tracks **nonprimitive valuation payments within one supplier**, and the actual sigma graph still must be strongly connected.

In particular, if r is the largest prime of the complete support and r=3 mod4, then all sources have p<r and hence d>1. There is no larger companion, so every attainable incoming arc has **fixed** valuation V. It follows that r's required positive even exponent must be a sum of the available primitive V values, with no contribution from nonprimitive exponent lift. If their sum is at most1, the support is excluded for this Euler choice, irrespective of all higher exponents. More generally the same bound holds for the largest 3-mod4 support prime when no source has the uncharged d=1,p=1 mod4 exception; the case of a larger 1-mod4 source fitting that exception cannot be dropped.

## 4. Exact complete-support hostile after cheap filters

Take

    S={3,7,29,37,41,43,53,59,71,79}, Euler q=37.

The maximal Euler-aware graph has the following outgoing lists:

    3: 59,71
    7: 3,29,37,59
    29: 7,59,71
    37: 3,7,41,43,53,59,71,79
    41: 43,59
    43: 3,7,71
    53: 7,29,37,43,59
    59: 29,41,43
    71: 7,37,59
    79: 3,7,43,59,71

All vertices reach 37 and are reachable from it (the displayed lists suffice to verify). Both minimum Euler-form abundance and asymptotic support ceiling permit the candidate:

    min σ/N = 1382157910856580369761886/691927404122268449023039 < 2,
    max limit=1144108883233/549487411200 > 2.

Yet the only allowed supplier into 79 is 37: all other distinct ordinary primes have Legendre symbol −1 mod79, a direct Euler-criterion check. The order of 37 modulo79 is78 and 37^78≡6163=1+78·79 mod79², so primitive valuation is 1. As 79 is the largest support prime, no larger companion can occur; its incoming total is at most1. But 79 is ordinary and must have positive even exponent, at least2. Contradiction for every possible Euler-compatible exponent choice. This is an actual exclusion after the selected support-level filters, **not** a claim that the support passes every known odd-perfect sieve or that the general prime-count frontier improves.

A transparent smaller factor-chain example: source p=7, target r=3 has d=1. The layers Φ_3(7)=57=3·19 and Φ_9(7)=117993=3·37·1063. Thus 3|n forces order3 companion19, while 9|n forces an additional odd-valuation 3-mod4 companion1063 of order9. The 1-mod4 factor37 cannot pay the mod4 parity debt. A proposed complete support with 7,3,19 but no eligible order9 3-mod4 prime therefore allows v_3(n) at most1, even if the plain LCM closure would permit arbitrary multiples of nine. No full perfect candidate is asserted.

## 5. Reproduction

Exact controls: for 10 odd prime sources <=31, 24 odd target primes <=97 (excluding p=r), indices1..80, direct cyclotomic integer evaluation by divisor recursion verified 18,400 valuations against (1), including 29 charged nonprimitive mod4 layers and 1,794 mod12 evaluations with duplicated target-index controls. The following standard Python replays these and the support exclusion:

```python
from fractions import Fraction
from math import prod
def prime(n): return n>=2 and all(n%d for d in range(2,1+int(n**0.5)))
P=[p for p in range(3,98,2) if prime(p)]
def order(p,r):
    x=1
    for d in range(1,r):
        x=x*p%r
        if x==1: return d
    raise ValueError((p,r))
def val(n,r):
    k=0
    while n%r==0: n//=r;k+=1
    return k
cnt=cc=cm=0
for p in [x for x in P if x<=31]:
    phi=[None]
    for m in range(1,81):
        z=p**m-1
        for k in range(1,m):
            if m%k==0: z//=phi[k]
        phi.append(z)
    for r in P:
        if r==p: continue
        d=order(p,r); V=val(p**d-1,r)
        for m in range(1,81):
            z=m
            while z%r==0:z//=r
            ex=V if m==d else int(m>d and z==d)
            assert val(phi[m],r)==ex
            cnt+=1
            if m>d and z==d and r%4==3 and ((p%4==3 and m%2==1) or (p%4==1 and d>1)):
                assert phi[m]%4==1;cc+=1
            if p%12==11 and m>1 and m%2:
                assert phi[m]%12==1;cm+=1
assert (cnt,cc,cm)==(18400,29,1794)
S=[3,7,29,37,41,43,53,59,71,79]; q=37; r=79
G={p:{s for s in S if s!=p and (order(p,s)%4!=0 if p==q else order(p,s)%2==1)} for p in S}
def reach(p):
    seen={p}; todo=[p]
    for i in todo:
        for j in G[i]-seen: seen.add(j);todo.append(j)
    return seen
assert all(reach(p)==set(S) for p in S)
assert {p for p in S if r in G[p]}=={q}
assert order(q,r)==78 and pow(q,78,r*r)==6163
assert prod(Fraction(p+1,p) if p==q else Fraction(p*p+p+1,p*p) for p in S)<2
assert prod(Fraction(p,p-1) for p in S)>2
assert 7**2+7+1==3*19 and 7**6+7**3+1==3*37*1063
assert all(prime(s) for s in (19,37,1063))
assert order(7,19)==3 and order(7,1063)==9
```

## 6. Archive dictionary and peer links

Three previous exact carriers: [S177 LCM closure](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session177_odd_perfect_20261104/oddperfect/lcm_neighborhood_closure.md) fixes edge *presence*; [S170 Smith jet] (https://github.com/eliottcassidy2000/each-problem/commit/aa9f2b4351aa4b80d6b9175ab4e28a2fde8c60f7) prices exponent-layer loss; [S175 triangle-packing capacity](https://github.com/eliottcassidy2000/each-problem/commit/423c335d7ac2d89ac1e84538db1a8b7edb0dde0a) shows why disjoint structural payments cannot be charged to the same unit. The new companion forest gives the analogous arithmetic enforceable budget, with actual order labels rather than an inferred tournament motif. S177's mod12 graph universality remains intact: induced directed shape alone never certifies closure, while the parity companion requires actual primes beyond the chosen induced graph. Peer S128 graded Ferrers conductor and S230 prime-power sieve likewise distinguish successive named grades from raw scalar support. The open target is a global arithmetic obstruction that survives *all* choices of complete support, not one finite support or one frozen exponent branch.
