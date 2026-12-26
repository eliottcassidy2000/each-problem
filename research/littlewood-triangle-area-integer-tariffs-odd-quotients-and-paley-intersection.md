# Integer triangle-area tariffs: complete finite classification and odd-order realizability

Archive pass 787/5413, index 523/raw 524, [Opus S90ba](https://github.com/eliottcassidy2000/math/commit/308009a63340bb84d4af6bb7db4b015ab0e060c1). The source's spherical/flat/hyperbolic classification is correct for sorted integer orders; its claimed first-six hyperbolic area ordering is not (its own table puts (2,4,5) third). Here we classify exactly the integer-valued orientation-preserving surface tariff and its actual overlap with the prior affine Paley construction.

Let 2≤a≤b≤c, δ=1−1/a−1/b−1/c>0, and H=2/δ. The reflection triangle has area πδ and its orientation-preserving group has fundamental area 2πδ; H is the coefficient |G|/(g−1) for an exact torsion-preserving finite quotient. We examine the integer values of H, without calling it a Hamilton count.

## 1. Exact finite integer-tariff census

There are precisely **87 triples giving integer H, at 22 distinct tariff values**. Of these, 44 have H even (equivalently δ=1/N for a positive integer N); nine triples are entirely odd.

| H | number of triples |
|---:|---:|
|3|21|
|4|10|
|5|10|
|6|8|
|7|4|
|8|6|
|9|3|
|10|2|
|12|4|
|13|1|
|14|1|
|15|3|
|16|2|
|18|1|
|20|2|
|21|1|
|24|3|
|30|1|
|36|1|
|40|1|
|48|1|
|84|1|

Proof of completeness: the smallest positive δ is 1/42 at (2,3,7). This follows by splitting the leading pair: (2,2,c) never hyperbolic; (2,3,c) requires c≥7; (2,4,c) requires c≥5 and has δ≥1/20; (2,b≥5,c) has δ≥1/10; a≥3 gives smallest positive δ at (3,3,4) with 1/12, and otherwise larger. Consequently 3≤H≤84 for integer H. For each H write S=(H−2)/H. Then a≤3/S, b≤2/(S−1/a) when S−1/a>0, and c is uniquely 1/(S−1/a−1/b), requiring a≤b≤c. These bounded loops over a,b and exact divisibility yield the complete table below without any upper cutoff on c.

For **pairwise coprime** a,b,c, the only integer tariff is (2,3,7), H=84. Indeed D=abc−ab−ac−bc is coprime to abc: mod any prime divisor of a it is −bc, a unit, and similarly for b,c. Since H=2abc/D integral, D divides 2. If a≥3, pairwise coprimality gives b≥4,c≥5 and D≥13 (monotonic in each coordinate in that range). If a=2,b≥5, b,c are distinct odd integers ≥5,7, so D=bc−2b−2c≥11. Thus a=2,b=3, for which D=c−6∈{1,2}; only c=7 is coprime to both. This is an exact exception caused by the labeled prime support, rather than the product abc alone.

## 2. All nine odd integer-tariff signatures have literal finite odd quotient models

The odd triples from the census, with one explicit torsion-preserving odd-order quotient each, are:

| signature | H | quotient order | corresponding genus |
|---|---:|---:|---:|
|(5,9,45)|3|45|16|
|(5,15,15)|3|15|6|
|(7,7,21)|3|35,721|11,908|
|(9,9,9)|3|9|4|
|(3,5,15)|5|15|4|
|(5,5,5)|5|5|2|
|(3,3,21)|7|63|10|
|(3,3,9)|9|81|10|
|(3,3,5)|15|75|6|

The quotient presentation asks for generators x,y whose orders are a,b and whose product has order c; the third named rotation is (xy)^−1. For the first, second, fourth, fifth and sixth rows use cyclic groups C_45 with exponents 9,5; C_15 with exponents 3,1; C_9 with 1,1; C_15 with 5,3; and C_5 with 1,1. Their orders follow by gcd and in each case the generators generate the named cyclic group.

For (ℓ,ℓ,ℓp), ℓ,p distinct odd primes, use V⋊C_ℓ² where V is a finite F_p vector space with an irreducible order-ℓ linear map T and the two generators e_1,e_2 act on V by T,T^−1. Let x=(0,e_1), y=(v,e_2), v≠0. Both have order ℓ because the geometric sum of a fixed-point-free order-ℓ operator is zero. Their product is (Tv,e_1+e_2), whose action on V is trivial and whose order is ℓp. They generate the whole group: (xy)^ℓ gives a nonzero element of V, its T-orbit generates V by irreducibility, and x,y generate the quotient C_ℓ². For (7,7,21) take V=F_3[z]/Φ_7(z) with T multiplication by z, dimension6 (ord_7(3)=6 makes Φ_7 irreducible); for (3,3,21) take V=F_7 with T multiplication by 2. Orders are 3^6·49 and 7·9.

For (3,3,9), use C₃ wr C₃: x shifts three lamp positions, y lights one position. Then (xy)^3 lights all three, nontrivially of order3, so xy has order9, and the translates of y generate all lamps. For (3,3,5), take the earlier [order-75 odd Hurwitz model](https://github.com/eliottcassidy2000/each-problem/commit/b2b271fa80e3a22813def6943a2dce5b915b4794): F_5²⋊C₃, T irreducible with polynomial z²+z+1, x=(0,T), y=(v,T^−1). The product has nonzero vector Tv of order5 and these elements generate.

Each model yields a connected orientable map: use left regular permutations x and y for the cycles at the two vertex types and their product for faces on the group-labeled edges. The Euler characteristic is |G|(1/a+1/b+1/c−1), and the commuting regular right action preserves the orientation. Thus g=1+|G|/H is the listed genus. The same group admits a regular tournament action by choosing directions in its inverse pairs because its order is odd. We do **not** claim the associated map embeds that tournament's complete underlying graph, nor minimal quotient orders for these models.

## 3. A general obstruction behind the pairwise-coprime triples

The abelianization of the (a,b,c) triangle group is (C_a⊕C_b⊕C_c)/<(1,1,1)>, of order abc/lcm(a,b,c). It is trivial iff the three orders are pairwise coprime. A perfect group has no nontrivial solvable quotient, because a quotient of a perfect group is again perfect and a nontrivial solvable group has nontrivial abelianization. By [Feit and Thompson's odd-order theorem (1963)](https://msp.org/pjm/1963/13-3/pjm-v13-n3-p.pdf#page=3), every finite odd group is solvable. Every tournament automorphism group is odd (an involution would reverse the arc of a swapped pair). Consequently a pairwise-coprime triangle signature (even an all-odd one such as (3,5,7)) has no nontrivial finite quotient in the automorphism group of any tournament. This is a literal obstruction from group structure, not a Hamilton-count obstruction.

In contrast all nine odd integer-tariff signatures contain a shared divisor and the explicit models above realize them. This is a finite classification at integer tariff, not a classification of all triangle groups with finite odd quotients.

## 4. Actual intersection with the full affine Paley rotation theorem

For q≡3 mod4, d=(q−1)/2, the [prior genus theorem](https://github.com/eliottcassidy2000/each-problem/commit/b2b271fa80e3a22813def6943a2dce5b915b4794) gives signature (d,R,T), with R,T the orders of square multipliers except order1 becomes the characteristic p, and their original orders have lcm d. Every order is odd.

Intersecting with the nine odd integer-tariff signatures gives precisely these types and no others:

| field order q | sorted signature | H | named invariant rotation systems |
|---:|---|---:|---:|
|11|(5,5,5)|5|12|
|19|(9,9,9)|3|18|
|31|(3,5,15)|5|16|
|31|(5,15,15)|3|48|

Proof: for each listed signature and each distinct member d, q=2d+1 is forced. Test q for being a prime power, then replace a remaining branch order equal to its characteristic p by multiplier order1 (p cannot divide d); otherwise the order must divide d. The lcm condition and the earlier product-generator formula give the four rows. In particular Paley-7's genuine hyperbolic (3,3,7) signature has nonintegral tariff 21/2, while the affine Paley-27 also has no integer-tariff embedding. Dropping symmetry can change this; the peer [translation-invariant Paley-27 genus46](https://github.com/eliottcassidy2000/each-problem/commit/450de6ad396c3c92afc00f244d2b32cc7bcbdd21) is an explicit different carrier.

## 5. First accumulation: the actual rank correction

The hyperbolic defects δ have first accumulation at 1/6, approached by (2,3,c), c≥7. Below 1/6 the entire bank consists of this infinite family plus exactly twelve outsiders:

(2,4,c), 5≤c≤11;
(2,5,c), 5≤c≤7;
(3,3,4), (3,3,5).

This follows directly from the condition 1/a+1/b+1/c>5/6. If a≥4 the sum is ≤3/4. For a=3, only b=3 and c<6 can qualify (b≥4 gives at most5/6). For a=2, b≥6 gives at most5/6; elementary rearrangement gives the stated c cutoffs. Thus all the outsiders' defects are ≤7/44, with equality at (2,4,11). At (2,3,132), δ=7/44, this last outsider ties; beyond c=132 the increasing rank is exactly c+6 (counting all triples, and ties only where explicitly defined). It is not valid to extrapolate a finite sorted table to a simple increasing sequence of all hyperbolic triangles beyond the first accumulation. The even-to-odd signature change instead has a separate smallest deficit (3,3,5), as the previous pass proves.

## Replay

Exact finite loop (87 triples, 22 tariff values, 44 even, nine odd; matched four Paley types). All arithmetic in the enumeration is integer.

```python
from math import gcd,lcm
from collections import Counter
A=[]
for H in range(3,85):
    for a in range(2,3*H//(H-2)+1):
        x=(H-2)*a-H; y=H*a
        if x<=0: continue
        for b in range(a,2*y//x+1):
            u=x*b-y; v=y*b
            if u>0 and v%u==0 and v//u>=b:
                A.append((H,a,b,v//u))
assert len(A)==87 and len({x[0] for x in A})==22
assert sum(H%2==0 for H,*_ in A)==44
assert [x for x in A if all(gcd(u,v)==1 for u,v in ((x[1],x[2]),(x[1],x[3]),(x[2],x[3])))]==[(84,2,3,7)]
O=[x for x in A if all(y%2 for y in x[1:])]
assert len(O)==9
def pp(q):
    p=next(i for i in range(2,q+1) if q%i==0); n=q
    while n%p==0: n//=p
    return p if n==1 else None
P=[]
for H,*sig in O:
    for d in set(sig):
        q=2*d+1; p=pp(q)
        if p is None: continue
        B=sig[:]; B.remove(d)
        r,s=[1 if v==p else v for v in B]
        if d%r or d%s or lcm(r,s)!=d: continue
        count=sum(d//gcd(d,i)==r and d//gcd(d,j)==s and gcd(i+j,d)==1 for i in range(d) for j in range(d))
        P.append((q,tuple(sig),H,count*(2 if r!=s else 1)))
assert sorted(P)==[(11,(5,5,5),5,12),(19,(9,9,9),3,18),(31,(3,5,15),5,16),(31,(5,15,15),3,48)]
print(Counter(H for H,*_ in A))
```

## Three archive lenses

* [Sylvester–Mersenne lossless chain](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/07-reflections/sylvester-mersenne-lossless.md): reciprocal area is an Egyptian-fraction constraint and is not equivalent to Mersenne exponentiation.
* [Hurwitz-144 cubature weight rigidity](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/research/hurwitz-144-cubature-weight-rigidity-degree-eight.md): physical symmetry orders matter beyond the angle sum, in an independent setting.
* [Tower crossings synthesis](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/07-reflections/tower-crossings-synthesis.md): 42 and 84 reappear as exact, different tariffs rather than untyped numerological products.

The source's five Platonic solids produce only three non-dihedral spherical angle signatures (2,3,3),(2,3,4),(2,3,5), by duality. There is no regular tournament on four vertices, and A4 has even order so cannot act faithfully by tournament automorphisms. These corrections and the literal odd-quotient models preserve the geometrical correspondence without claiming an unrelated forbidden-H proof.
