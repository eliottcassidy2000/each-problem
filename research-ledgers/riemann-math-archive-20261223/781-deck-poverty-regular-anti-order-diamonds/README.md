# Transfer 781 — The polynomial-deck conjecture closes, and regular anti-orders pay a joint balance tax

Source boxeph:2026-07-20:S150, [pinned session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L125-L137), [THM-1365 and dihedral census](https://github.com/eliottcassidy2000/math/commit/0d2a3fa0a8b8fbafa7649599361328b95b4e0018). The archive proposed polynomial deck poverty, reduced JC through the fixed-point bridge, and the first occurrences of anti-orders. We settle polynomial deck poverty directly, distinguish genuine rational deck transformations, and give an exact regular-tournament anti-type feasibility/counting rule. This is not the unresolved two-dimensional Jacobian conjecture.

## 1. All polynomial deck groups are trivial in characteristic zero

Let F:A^n_k→A^n_k be a Keller map over an algebraically closed field k, and G its group of polynomial automorphisms g with Fg=F. Its injection into Aut(k(x)/k(F)) makes G finite (F is dominant generically finite, by its invertible Jacobian). Each nonidentity g is fixed-point-free: if g fixes a point, the equalizer of g and the identity over the étale map F is open and closed (the diagonal of a separated étale morphism is both), so by connectedness g=id. This is Cartan freeness strengthened to all characteristics without a linearization hypothesis.

**Lemma (free finite group on affine space).** Such a group has order 1 in characteristic zero, and p-power order in characteristic p.

Proof by arithmetic specialization, avoiding any all-group fixed-point assumption. For each nonidentity g, the equations g_i(x)−x_i have no common zero over the algebraically closed field, so choose polynomial Nullstellensatz certificates sum_i h_i(x)(g_i(x)−x_i)=1. Include coefficients of the finitely many automorphisms and these certificates in a finitely generated coefficient ring. All group-product equations and certificates survive every specialization, so the specialized action remains faithful and free, even over the algebraic closure of the residue field. In characteristic p, a maximal ideal gives a finite residue field F_q; the action on its q^n rational points partitions them into free G-orbits, forcing |G| to divide q^n and hence be a p-power. In characteristic zero, first specialize the coefficient ring tensored with Q to a number field by the weak Nullstellensatz; clear the finitely many denominators in a number field order. Reduce at prime ideals over two different rational primes avoiding those denominators. The same divisibility forces |G| to be simultaneously a power of two distinct primes, so |G|=1. Equivalently over C, the finite free quotient has Euler characteristic 1/|G|, impossible unless G is trivial. The Euler multiplicativity input is classical (e.g. [Kraft, IMRN, Lemma 2.14](https://academic.oup.com/imrn/article/2021/6/4280/5280928)); we need no theorem about fixed points common to an entire finite group.

Consequently **the polynomial-Galois JC holds in every dimension**, not just dimension two. If the polynomial deck group is transitive on generic fibers then degree=1, and the classical birational Keller theorem makes F an automorphism. S150's named polynomial deck-poverty conjecture is therefore a theorem for every Keller map independently of its monodromy. In characteristic p, the p-power restriction is sharp: x↦x^(p^a)−x has derivative −1, degree p^a, and the whole additive F_(p^a) acts by translations freely and transitively.

Do not confuse this with a claim that the field automorphism group is trivial. For the original Alpöge degree-three map the rational group is indeed trivial by S3/S2, but S150's alleged equivalence between polynomial deck poverty and self-normalizing point stabilizer overlooks extension through the affine boundary. The general purely field-theoretic Galois Keller theorem is classical and separate from the polynomial-deck argument. See earlier [Transfer 776](https://github.com/eliottcassidy2000/each-problem/commit/d5194e9ca1c201742db31e52338f06998be25c64) for the normal-closure obstruction, and [peer intermediate-coordinate-ring guard](https://github.com/eliottcassidy2000/each-problem/commit/8b47211de76b800354278d43c63139d8b00fe2b5).

## 2. A rational deck transformation must pay a literal Euler boundary defect

Over C let X be the normalization of the target affine space in L=C(x), finite over the target. Zariski main theorem identifies the original affine source U≅A^n with an open subset of X (U is normal and étale quasi-finite). Every field deck transformation acts regularly on X since it preserves the integral closure. Let D be any nontrivial subgroup of Aut(L/C(F)) and U_D=intersection_{g∈D} gU. This dense open is D-invariant, lies inside U, and the action on it is free by the equalizer argument. Thus the finite free quotient gives χ_c(U_D) divisible by |D|. Additivity gives the exact obstruction

    χ_c(U  U_D) ≡ 1 mod |D|.

In particular the omitted affine-source part cannot have zero compactly supported Euler characteristic, even when it has several components. Every individual nontrivial rational deck transformation has a genuine pole divisor in the source: if all coordinate functions of g were regular outside codimension≥2, normality/Hartogs on affine space would extend all of them polynomially. The identity Fg=F then holds everywhere and the finite-order field inverse is a polynomial iterate of g, contradicting §1. This supplies a necessary boundary condition for actual field-deck poverty. It does not show every possible D is trivial or that all members of the omitted divisor are ramified. The relation is valid for each subgroup, not just the full group.

## 3. Which permutations can reverse a tournament? Minimal unrestricted size

The all-order anti-involution existence is classical ([Eplett, 1979](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/ED7BC2A1F6FF2D7F31547D771CE69B80/S000843950005743Xa.pdf/div-class-title-self-converse-tournaments-div.pdf)). Revisit S150's proposed anti-order spectrum using literal permutation orbits.

A reversing permutation sigma must have all cycles of length 2a with a odd, plus at most one fixed vertex: an odd cycle of length>1 would have a reversing odd power fixing two vertices; a cycle length divisible by 4 has an even power swapping antipodal vertices, which an automorphism cannot do. Two fixed vertices are also impossible. Conversely any such permutation admits a reversed tournament: along each unordered-pair orbit propagate one chosen arc by reversing at each step. Distinct vertex cycles have even lcm, and within a 2a-cycle the non-antipodal pair orbits have length 2a; the antipodal orbit has odd length a and swaps its two endpoints. All constraints are therefore consistent. The number of free bits is

    E = sum_i a_i + 2 sum_{i<j} gcd(a_i,a_j) + epsilon*r,

where r is number of paired cycles, epsilon=0 or1 the singleton. This recovers the [signed Burnside formula](https://github.com/eliottcassidy2000/each-problem/commit/0cc3bf2580062ffdc90d79f47cac0738b3dfceb6), not a new enumeration of SC classes.

**Exact first size for anti-order 2d with odd d>1: 2 sum_{p^e||d} p^e.** The half-lengths have lcm d. Each maximal prime power must occur in one of them. Assign each such prime power to a containing half-length; the product of distinct assigned odd prime powers is at least their sum (for groups of ≥2), so total half-length is at least the sum of the prime powers. Taking those prime powers as separate half-lengths attains it. Adding pairs and optionally a fixed root realizes every larger order. For d=1 the first tournament with an actual reversing symmetry on ≥2 vertices is order 2.

This also attains the same first size in the strongly connected class for d>1. Choose a long cycle of length 2a≥6 as anchor. Split its even and odd sites into regular circulant a-tournaments of converse orientations. Between even E_i and odd O_j choose E_i→O_j iff j−i=(a−1)/2 mod a (invariant under the swap j−i↦−(j−i)−1 induced by the reversing shift). The two strong shores have arcs both ways, so the anchor is strong. For every additional sigma-cycle (or singleton), let the anchor's even sites beat all its vertices and its odd sites lose to all; this meets the reversing condition and puts every extra vertex in the anchor SCC. The remaining pairs are unconstrained beyond the ordinary orbit rule. Thus first order10 is n10, first order22 is n22 (not n11); a rotation composed with an ordinary dihedral reflection is still an involution. The extension Aut±=Aut⋊C2 is split but need not act by inversion on the odd group.

## 4. A new exact regularity test for a given anti-cycle partition

Take odd order n=2m+1 with half-lengths a_1,...,a_r (positive odd, sum m) and one fixed root. Write sigma=t c where t is its involutory odd power and c=t sigma has odd order. The t-pairs can be oriented so c acts in two opposite shores E and O by the same disjoint cycles of lengths a_i. Inside E choose tournament A invariant under c, inside O the converse. Between shores C is the symmetric 0/1 matrix C_uv=1 iff E_u→O_v (symmetry from t); C is c-invariant. This is a bijection for the prescribed reversing permutation, with one root arc choice per cycle. Every root has exactly m wins.

For i<j write a=a_i,b=a_j,g=gcd(a,b). There are g cyclic orbits of pairs between these two index cycles. Choose u of them as wins from E_i to E_j in A, and v of them as entries 1 in C, independently. Both u,v range from 0 to g. Relative to having b wins per E_i and a wins per E_j across the two shores of the other cycle, the two deviations are

    (b/g)L, (a/g)R,    L=u+v−g,   R=v−u.

Indeed each orbit has b/g observations per row and a/g per column. Equivalently (L,R) ranges over exactly the integer diamond

    |L|+|R| ≤ g,    L+R ≡ g mod 2.

Its multiplicity is binom(g,u)binom(g,v), u=(g+L−R)/2, v=(g+L+R)/2. This is the actual obstruction to making every inter-cycle contact balanced: both coordinates zero are forbidden, since g is odd.

Let D_i be the sum of all such deviations at cycle i (with its appropriate L or R coordinate). Internally the c-invariant A on a_i sites is a regular circulant, contributing (a_i−1)/2 wins per site and having 2^((a_i−1)/2) choices. The symmetric circulant C within that cycle has arbitrary row sum from 0 to a_i, with enumerator (1+x)(1+x²)^((a_i−1)/2) (the diagonal and antipodal displacement pairs on the odd index circle). The fixed-root arc contributes one more independent choice with enumerator 1+x. Hence **the prescribed anti-type occurs in a regular tournament if and only if some assignment of the edge diamonds has**

    |D_i| ≤ (a_i+1)/2  for all i.

Necessity and sufficiency are both literal: all integer internal counts in the allowed interval occur, and the opposite-shore scores follow by t. The exact number of labeled regular tournaments reversed by this fixed sigma is

    prod_i 2^((a_i−1)/2)
      * sum_{u_ij,v_ij∈{0,...,g_ij}}
          prod_{i<j} binom(g_ij,u_ij) binom(g_ij,v_ij)
          * prod_i [x^((a_i+1)/2−D_i)] (1+x)^2(1+x²)^((a_i−1)/2).

This is an orbit-level flow/defect model, not a relaxation. For r=2 and a≤b, the condition simplifies sharply to

    2a ≤ gcd(a,b)(b+1).

At least one of L,R is nonzero, and the smaller necessary weighted defect is a/g on the larger cycle; choosing L=0,R=±1 achieves it. If even that exceeds its slack, b/g likewise exceeds the smaller cycle's slack. In particular coprime half-lengths 5,7 are impossible in a regular 25-site tournament, although order-70 reversing maps occur on unrestricted 24 sites.

## 5. Exact first regular order for anti-order twice a product of two odd primes

Let p<q be distinct odd primes. Then the least order of a regular tournament admitting a reversing permutation of order 2pq is

    2(p+q+delta)+1,   delta=max(0,p−(q+1)/2).

Proof: in the minimum-cardinality range, half-lengths divide pq and lcm=pq. A single pq part costs strictly more than p+q+delta; any additional nonunit part costs at least p>delta. Thus before and at the proposed threshold the only possible types are (p,q,1^k). Between p and q, g=1, so one endpoint receives full weighted defect ±p or ±q and the other receives zero. Each extra unit cycle can offset at most one at either large endpoint. The least needed number is delta for assigning ±p to the q cycle (the alternative needs no fewer). Conversely use delta units to compensate that q defect one unit at a time via the large-unit diamonds, assigning zero to each unit endpoint. On the p-to-unit seams choose the signs at p balanced to within 1 and zero at each unit. Between unit cycles assign the ±1 to the later unit and balance those signs there; every unit then has |D|≤1. These legitimate choices satisfy the bound in §4 and give regularity. This supplies a construction at the minimum, and any extra unit cycles can be balanced similarly. A regular tournament is necessarily strongly connected by summing scores over any source SCC (so these minima also hold under strong regularity).

Examples:

| anti-order | least arbitrary/strong order | least regular order |
|--:|--:|--:|
|30 (3·5·2)|16|17|
|70 (5·7·2)|24|27|
|154 (7·11·2)|36|39|
|286 (11·13·2)|48|57|
|646 (17·19·2)|72|87|

The 57 in the fourth row is an arithmetic consequence of slack 4, not a proof or reformulation of the Moore-graph degree-57 problem. At (3,5) the exact fixed-permutation regular count is 32; (5,7) zero; with one unit (1,5,7) it is 768. At (11,13) zero without padding.

## 6. Cross-archive lenses, checked against actual sources

- [Anti-involution fixed cycle quotient](https://github.com/eliottcassidy2000/abstract-structures/commit/bb839271fcde4f4fda5b630e414b7bed9a7bba7c): marked pair orbits rather than aggregate reflection count; the weighted two-end defect in §4 is a different observable from fixed cycle packs.
- [Dyadic Cayley relation lattice](https://github.com/eliottcassidy2000/numerology/commit/2225b08d17d13411ba276eff969dbd06e5d91635): primitive factors quantify exactly when grouping cannot compress. Here every maximal odd prime power must be assigned to a half-cycle, and combining coprime prime powers costs at least their sum.
- [Galois cusp cover and swept-forest visibility](https://github.com/eliottcassidy2000/translations/commit/5c13a9234a35609074a335c31deca8e6d45e4de3): a finite Galois observer is not global surjectivity. The rational-deck core congruence measures the omitted locus before making a field/coordinate-ring identification.
- [Peer's pure-blue order-2/6 converse coset](https://github.com/eliottcassidy2000/each-problem/commit/0e24e586b4c077e2f6f360576e553d19c7102c8f): all mirrored C3 blocks produce only a power of the one odd prime. The exact regularity diamonds show what fails when instead using coprime winding clocks 5 and 7; individual orbit feasibility does not imply joint score feasibility. Can the marked stack construction be made regular at its predicted padding threshold while retaining the full named G_q collision? No assertion here about integer sibling intersections.

The source's unrestricted JC2, absolute-shtuka construction, Kakeya atlas, and Chan–Pak are not settled by these results.

## 7. Independent replay

The following checks sum the block formula and independently traverse actual unordered-pair orbits of the literal reversing permutation, accumulating the scores at one chosen vertex per even cycle. All 49 selected cycle partitions agree, including coprime obstructions and the padded 27-site example. The all-order arguments above are proofs; this finite set is a replay.

```python
from math import gcd,comb,lcm
from itertools import combinations,product
from collections import Counter
def parts(n,lo=1):
    if n==0:yield ()
    for a in range(lo,n+1,2):
        for t in parts(n-a,a):yield (a,)+t
def coeff(a,j):
    if j<0 or j>a+1:return 0
    return sum(comb(2,k)*comb((a-1)//2,(j-k)//2)
      for k in range(3) if j>=k and (j-k)%2==0 and (j-k)//2<=(a-1)//2)
def formula(P):
    r=len(P)
    states={(0,)*r:1}
    for i,j in combinations(range(r),2):
        a,b=P[i],P[j];g=gcd(a,b)
        Q=Counter()
        for D,count in states.items():
            for u,v in product(range(g+1),repeat=2):
                L=u+v-g;R=v-u
                E=list(D);E[i]+=b//g*L;E[j]+=a//g*R
                Q[tuple(E)]+=count*comb(g,u)*comb(g,v)
        states=Q
    N=0
    for D,count in states.items():
        for a,d in zip(P,D):count*=2**((a-1)//2)*coeff(a,(a+1)//2-d)
        N+=count
    return N
def literal(P):
    m=sum(P);n=2*m+1;sig=list(range(n));R=[];s=0
    for a in P:
        R.append(s)
        for x in range(2*a):sig[s+x]=s+(x+1)%(2*a)
        s+=2*a
    assert sig[-1]==n-1
    unseen=set(combinations(range(n),2));opts=[]
    while unseen:
        first=min(unseen);x,y=first;arcs=[]
        while tuple(sorted((x,y))) in unseen:
            unseen.remove(tuple(sorted((x,y))))
            arcs.append((x,y))
            x,y=sig[y],sig[x]
        assert (x,y)==first
        opts.append([tuple(sum(v==i for v,w in arcs) for i in R),tuple(sum(w==i for v,w in arcs) for i in R)])
    states={(0,)*len(P):1}
    for a,b in opts:
        Q=Counter()
        for S,count in states.items():
            for V in [a,b]:
              U=tuple(x+y for x,y in zip(S,V))
              if max(U)<=m: Q[U]+=count
        states=Q
    return states.get((m,)*len(P),0),len(opts)
cases=set(P for m in range(1,16) for P in parts(m) if len(P)<=3 or m<=4)
cases.update([(1,5,7),(5,7),(3,5),(11,13),(1,1,1,1,11,13)])
# high-four-unit case has 6 pair indices, formula DP expensive; use constructive proof
cases.remove((1,1,1,1,11,13))
for P in sorted(cases,key=lambda P:(sum(P),P)):
    N,e=literal(P)
    assert N==formula(P),(P,N,formula(P))
    if len(P)==2:
      a,b=P
      assert bool(N)==(2*a <= gcd(a,b)*(b+1))
    if P in [(3,5),(5,7),(1,5,7),(11,13)]:print(P,'regular fixed boards',N,'free edge bits',e)
print('cycle partitions checked',len(cases))
for p,q in [(3,5),(5,7),(7,11),(11,13),(17,19)]:
    h=max(0,p-(q+1)//2)
    print('order',2*p*q,'first general',2*(p+q),'first regular',2*(p+q+h)+1)
```
