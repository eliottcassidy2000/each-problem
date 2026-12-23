# Riemann archive rotation 41 — S211: three-outsider clearance ladder and weighted CRT triangle

Source [opus S211, 2026-07-10](https://github.com/eliottcassidy2000/math/commit/fb1d4ce6aba7f88debb27caf532a18ab8b96b111), frozen index 3605. Its code actually discharges TwoDetunedClearing in Lean via the integer de-circling injection and union bound (LRCIntervalCount.lean / LRCTwoDetunedClearing.lean); the remaining d=3 case was merely suggested for all q>=8. We extend the result for all generic three-outsider orders to a stronger sharp threshold and extract a literal weighted graph triangle carrying the shared residues. No new Lean compile.

## A. Sharp first two clearance rungs for three detuned outsiders

As in [S210 continuation](https://github.com/eliottcassidy2000/each-problem/commit/998cc5e9786d2f4d17e32a3a35408e1ba9151537), order q counts distinct evenly spaced phases of an outsider on the j-fiber. At radius h, open bad arc length 2h gives at most ceil(2hq) marked bad classes. This follows directly from the archived de-circling injection: a bad branch c maps to integer p*c-q*n in an OPEN real interval of length 2hq; at most ceil(2hq) integers (strict endpoint matters; the source uses floor+1, a weaker bound). Each image has at most G/q preimages. On a residue class mod d|G use q'=q/gcd(q,d). This proves the bound also on the restricted class, not merely globally.

**Theorem.** At h=1/12, a complete cover of a fiber is possible only in the same three order types as at h=1/14: any pair of order2; (2,4,4); (3,3,3). At h=1/10, the ONLY additional types are (3,6,6) and (6,6,6). Every listed type can cover for suitable unit choices and phases. Thus noncritical triples always admit a branch of clearance >=1/12, and only the very first two types can have best-clearance infimum exactly 1/12. All other noncritical triples have clearance >=1/10.

Proof of h<=1/10 classification. For q>=3, ceil(q/5)/q <=1/3, equality only q=3 or6: for q>=7, (q+4)/(5q)<1/3; check 3..6. For h=1/12 similarly ceil(q/6)/q <=1/3, equality only q=3 (check q4..6; for q>=7 (q+5)/(6q)<1/3). For q>=2 at h<=1/10, the bad proportion <=1/2. With any two q2, at most two parity classes are killed; cover is possible (opposite marked parity), but if they do not occupy opposite parities the surviving parity can only be completely killed by a third q2. With exactly one order2, restrict to a surviving parity. Both restricted orders >=3 implies sum bad <=2/3 on it. Restricted order2 means original q4; keep a surviving mod4 class. The other original order, if not 4, has restricted order>=2, so cannot kill that entire class. If it is 4, the two q4 singletons can exactly fill the remaining two mod4 classes. With no order2, complete cover requires all three proportions equal 1/3 and their bad cylinders disjoint. At h=1/12 this is (3,3,3) (distinct singletons). At h=1/10 the possible orders are 3 or6. A (3,3,6) cover would require the order6 row to cover both elements of the remaining class mod3, separated by 3. Its at most two bad residues are consecutive under a unit step mod6, so impossible. For (3,6,6), take order3 bad class 0, the other two bad sets {1,2},{4,5} mod6. For (6,6,6) split mod6 into {0,1},{2,3},{4,5}. Since every prescribed consecutive block of this length fits in the open arc whenever h>1/12, these types have infimum exactly 1/12. No reliance on choosing all phases independently in a fixed real speed configuration: sharp *physical* infimum follows by the same rational phase approximation as S210 with G=lcm(q_i), delta_i=(G/q_i)(a_i+q_i L_i) and u=1/N, letting L_i vary. There is even a physical equality example (3,6,6): G=6, outsiders 4,1,7, u=1/2. At h>1/12 the q3 row kills j=1,4 while the two q6 rows kill {0,5} and {2,3}; at h=1/12 some branch survives and best clearance is exactly 1/12.

Consequence for actual thirteen-speed families: the ten harmonic core after division has clearance >=1/11 by LRC10. So every noncritical d=3 tuple has witness >=1/12, better than required 1/14. If tuple is not one of the two new order-six types, witness >=1/11 (min of 1/10 and 1/11). This latter guarantee is SHARP in this restricted class: core 5*[1..10], outsiders 1,2,3 (orders all5). The AP core alone has max 1/11; the counting gives a branch at that crest. We have not established sharp global 1/12 for the remaining two order-six types, only their phase-oblivious branch bound.

## B. Exact weighted triangle receiver for arbitrary three cyclic orders

This is the literal counterpart of the Cauchy/KPS and S141 balanced-component questions. Fix three q_i|G, L=lcm(q_1,q_2,q_3), d=gcd(q_1,q_2,q_3). Set
    a=gcd(q_1,q_2)/d,
    b=gcd(q_1,q_3)/d,
    c=gcd(q_2,q_3)/d,
    D=d*a*b*c,
    P_i=q_i/gcd(q_i,D).
Here a,b,c pairwise coprime; D = lcm(pairwise gcds); and the P_i are pairwise coprime with product L/D. Check at any prime: remove the minimum of its three exponents; then at most two positive exponents remain, and the smaller of these belongs to exactly one of a,b,c. After removal of the second-largest original exponent through D, only the largest can have a residual private power.

Fix j mod D, call this shared class. The three private phase orders P_i are coprime, so CRT makes their residual phase draws independent *within* that class. Let n_i(j) count good values among the P_i distinct values in the class. More explicitly, n_i(j) counts good row-i residues among j+tD, 0<=t<P_i, mod q_i. Thus n_i depends only on j mod gcd(q_i,D), respectively d*a*b, d*a*c, d*b*c. On each of the d classes h mod d write j=h+dz, and use z mod a,b,c as named edge variables x,y,z'. By CRT these three are independent. Define matrices A_h(x,y)=n_1(j), B_h(x,z')=n_2(j), C_h(y,z')=n_3(j); they are well-defined because changing the omitted variable does not change the coset in row i. **Exact number of simultaneous good lifts in Z/G**:

    (G/L) * sum_{h=0}^{d-1} sum_{x∈Z/a,y∈Z/b,z'∈Z/c}
                       A_h(x,y) B_h(x,z') C_h(y,z').

Proof: within each shared class the product counts allowed private assignments by CRT, then sum over all shared classes and repeat G/L times. This is a weighted *tripartite triangle count*, equivalently tr(A_h C_h B_h^T), not a tournament triangle census. A full cover happens iff the support graphs of all d weighted tripartite graphs are triangle-free. Representative extraction from a positive triangle and three private choices is constructive CRT. This works for arbitrary allowed residue sets, not only intervals.

At the structural level it generalizes the two-row split: if every pairwise gcd equals the global d, then all a=b=c=1. There are d shared labels and otherwise private orders coprime; the independent-phase minimax at arbitrary k outsiders with this property is min over nonnegative integer allocations k_1+...+k_m=d of max_i T_{q_i}(k_i), T_q(0)=0, T_q(k)=(q-d+k-1)/(2q). Proof: each full-kill label must be assigned to some row; the S210 open arc calculation supplies necessary row capacities, and with unit1 independent phase blocks can be aligned consecutively to meet the allocation. Physical sharpness uses the same rational common-u approximation. If pairwise overlap is larger than the global gcd, this scalar split no longer reconstructs the exact count; the weighted triangle is the extra carrier. General m has shared prime-power coordinates attached to subsets of rows, giving a factor hypergraph rather than necessarily pairwise matrices.

## C. Exact replays

For all sorted q in [2,14], take maximal cyclic bad blocks of length ceil(q/6) or ceil(q/5), allow every unit and start, lift to G=lcm(q), normalize the first nonempty block by translation to contain zero. Exhaustive counts 1,565,576 / 1,770,777 comparisons, complete covers 308 / 314. Precisely the order types above. Smaller blocks need not be checked for existence of cover, since any smaller interval can be extended to a maximal block. Independently 1,200 seeded three-order arbitrary residue boards or arc boards (q in [2,31]) have 2,553,651 literal full-fiber branch checks; all weighted triangle values agree.

```python
from math import gcd,lcm
from itertools import combinations_with_replacement,product
from random import Random
R=Random(211)
for widthden in [6,5]:
    n=dead=0;types=[]
    for qs in combinations_with_replacement(range(2,15),3):
        G=lcm(*qs);full=(1<<G)-1;banks=[]
        for i,q in enumerate(qs):
            z=(q+widthden-1)//widthden
            pats={frozenset((a+s*k)%q for k in range(z))
                  for a in range(q) for s in range(1,q) if gcd(s,q)==1}
            if i==0:pats=[p for p in pats if 0 in p]
            banks.append([sum(1<<j for j in range(G) if j%q in p) for p in pats])
        yes=False
        for a,b,c in product(*banks):
            n+=1
            if a|b|c==full:yes=True;dead+=1
        if yes:types.append(qs)
    exp=[qs for qs in combinations_with_replacement(range(2,15),3)
         if qs[:2]==(2,2) or qs in [(2,4,4),(3,3,3)]
         or (widthden==5 and qs in [(3,6,6),(6,6,6)])]
    assert types==exp
    print(widthden,n,dead)
N=total=0
for it in range(1200):
    q=tuple(R.randrange(2,32) for _ in range(3));L=lcm(*q);d=gcd(*q)
    a,b,c=(gcd(q[0],q[1])//d,gcd(q[0],q[2])//d,gcd(q[1],q[2])//d)
    D=d*a*b*c;P=[x//gcd(x,D) for x in q]
    assert lcm(*P)==P[0]*P[1]*P[2]==L//D
    if it%2:
        legal=[{j for j in range(x) if R.randrange(2)} for x in q]
    else:
        legal=[]
        for x in q:
            s=R.choice([v for v in range(1,x) if gcd(v,x)==1])
            h=R.randrange(x);z=R.randrange(x+1)
            legal.append(set(range(x))-{(h+s*i)%x for i in range(z)})
    direct=sum(all(j%x in B for x,B in zip(q,legal)) for j in range(L))
    weighted=0
    for h in range(d):
        A={};B={};C={}
        for z in range(a*b*c):
            j=h+d*z
            for table,k,i in [(A,(z%a,z%b),0),(B,(z%a,z%c),1),(C,(z%b,z%c),2)]:
                val=sum((j+t*D)%q[i] in legal[i] for t in range(P[i]))
                assert k not in table or table[k]==val
                table[k]=val
        weighted+=sum(A[x,y]*B[x,z]*C[y,z]
                      for x in range(a) for y in range(b) for z in range(c))
    assert direct==weighted
    N+=1;total+=L
print(N,total)
```

## D. Three new archive roots and peer bridge

* [Pair codegrees versus Ramanujan tensor norms](https://github.com/eliottcassidy2000/abstract-structures/blob/main/tensor-obstructions/book-codegree-and-spectral-bounds.md) separates entrywise triangle multiplicity from spectral norm (Erdős600's tensor fails at the Ramanujan scale). Here the CRT product is an exact triangle contraction; spectral estimates would be a separate bound on it, not a proof of generalized Ramanujan. Can the book extremizer inequalities give a meaningful lower bound when edges are cyclic interval capacities?
* [Local profile -> maximal-divisor owners -> CRT](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s54-local-profile-to-prime-atom-crt.md): the second-highest p-adic valuation is the maximal shared layer, and the private powers are the independent factors. Can a higher-order divisor hypergraph classify when marginal pair readouts cease to be sufficient?
* [Prism Mantel endpoint and six-chord Catalan seam](https://github.com/eliottcassidy2000/numerology/blob/main/6/prism-mantel-endpoint-and-catalan-seam-coordinates.md): 6 is separately the prism book ratio denominator and the number of free marked chords yielding 64 binary reversals. Here order6 is exactly the first equal-order triple able to occupy two forbidden slots apiece; it is a triangle-free support threshold, not an identity with the prism or the metagraph count. Could the six-slot seam be encoded in rooted tournament extensions to preserve the tripartite triangle mark?

Klein's [S298 prime-power crest](https://github.com/eliottcassidy2000/each-problem/commit/95d2e4cc9c45b4db5268865a24dadad2e2e1a200) has ordered missing-slope pairs; our triple extension retains all three *named* pair label intersections as a weighted triangle, and equality of scalar counts does not erase them. The [#142 frozen-shadow matching formula](https://github.com/eliottcassidy2000/each-problem/commit/3953bf6c73c8b4c6b380d50d323cde0bf5be39a9) similarly keeps local edge compatibility before a global optimum, but requires matching rather than mere triangle existence. KPS S91's same-sheet covariance alias shows why replacing the triangle by independent marginal means would lose a physical shared residue.

Status: all-order elementary counting upgrade and exact weighted triangle receiver; lower-order LRC citation only for global near-dilate consequence. Critical parity/ternary and unrestricted LRC remain open. Next S212.
