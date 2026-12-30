# Pinned seventh-cycle correction: doubly regular flatness persists

2026-12-30. Extend [Hardy's pinned sixth-cycle theorem](https://github.com/eliottcassidy2000/each-problem/commit/00167b2aabe244124b782d5aab144bebf26589f8). Let A be ordinary tournament adjacency, T the bank of directed triangles and Q the bank of directed simple quadrangles, each cyclic word taken modulo rotation. Let B,C be their vertex-incidence matrices and O the rectangular intersection matrix O_TQ=1[T∩Q≠∅]. For distinct u,v set W_k(u,v)=Σ_{j=1}^{k−1}(A^j)_uv(A^(k−j))_vu; J_k counts simple directed k-cycles containing both.

## Exact correction in every tournament

The formula is
    J_7(u,v) = W_7(u,v) − [B diag(O1) B^t + C diag(O^t1) C^t + B O C^t + C O^t B^t]_uv.

Proof: every nonsimple 7-walk has at least one repeated site; cutting at a repeated vertex splits it into simple directed cycles of lengths 3 and 4 (no loops or digons, and another repeat inside either piece would require length ≥6). Every repeated site occurs twice, since three occurrences would require length ≥9. Each nonsimple cyclic word has r repeated sites, r=7−|support|, and no nontrivial rotation period because 7 is prime. Cutting at all r sites gives precisely r triples (T,Q,splice vertex). Conversely every intersecting pair with intersection size r gives r such splices, and each resulting word has exactly r repeated sites. Thus weighting each splice by 1/r and summing over the r shared sites of a fixed pair gives weight one for that pair. This is valid even if different cuts change the actual triangle and quadrangle; no unique decomposition is assumed. The contribution to W_7 from a cyclic word is the product of its multiplicities at u and v, by cutting at each occurrence of u and marking an occurrence of v at directed displacement j. This product is (B_uT+C_uQ)(B_vT+C_vQ) in every decomposition. Simple words contribute J_7. Expanding the correction proves the matrix identity.

## Doubly regular tournaments: the whole correction is flat

Suppose n=4c−1, d=2c−1, A²=−A+c(J−I), AJ=dJ. Triangle incidences on any vertex or pair are h=dc and c. Quadrangle pair incidence is g2=3c(c−1) by the A² recurrence (no repeats at length four); vertex incidence is g1=(n−1)g2/3=2dc(c−1).

For any fixed triple of distinct sites, its quadrangle incidence equals a=3(c−1) when cyclic, and b=c when transitive. Indeed a cyclic triangle admits insertion of a new vertex along each of its three directed arcs; each arc has c−1 possible two-step replacements. For a transitive triple i→j→k with i→k, the only possible directed cycle uses i→j→k→x→i, with c possible x. A four-site tournament with a directed quadrangle has exactly one such cycle and exactly two cyclic triples: the two internal diagonals force two outdegrees 1 and two outdegrees 2. Therefore the intersection degree of a triangle is 3g1−3g2+a and that of a quadrangle is 4h−6c+2 by inclusion-exclusion. The two diagonal terms in the correction together are
    Ddiag = c(3g1−3g2+a)+g2(4h−6c+2).

Now fix distinct u,v. Let e=c(c−1)/2. The number of unordered pairs {i,j} away from u,v with both triples uij and vij cyclic is e, as in the sixth-cycle proof: for u→v they are x→y with x common outneighbor, y common inneighbor. Both common shores have c−1 sites. If x has internal outdegree k in the common outshore, its outgoing counts to each mixed shore are c−1−k by double regularity; its remaining 1+k outgoing arcs go to the common inshore. Sum yields e.

The cross term (BOC^t)_uv counts triangle-quadrangle pairs containing u in the triangle and v in the quadrangle. Inclusion-exclusion on the shared sites gives K1−K2+K3, where
    K1 = h g2 + c g1 + (n−2)c g2,
    K2 = 2c g2 + c[c a+(n−2−c)b]+(h−c)b+e(a−b),
    K3 = c a + h−c−e.

For K1 partition the shared single site into u,v,others. For K2 partition the common marked pair into {u,v}; pairs containing u only; pairs containing v only; and pairs containing neither. The first and third contribute c g2 each. The second has c cyclic triples at v and all others transitive. The fourth runs over the h−c triangles through u not containing v, exactly e of which also give a cyclic triple at v. For K3, the c triangles through both pins have a quadrangles each. Of the h−c triangles through u not containing v, each admits insertion of v precisely when v has both orientations to the triangle. Failure means all three vertices are in the same v-shore (the shore containing u). Each v-shore is a regular tournament on d=2c−1 sites with internal degree c−1 by double regularity. In any regular tournament of order d, the number of cyclic triangles through a given vertex is (c−1)^2−binom(c−1,2)=e. This gives the last subtraction. These formulas are unchanged when u,v switch, so the other cross term has the same value.

Consequently D7=Ddiag+2(K1−K2+K3)=80c^4−183c^3+124c²−21c. For u→v the two offdiagonal adjacency-power sequences F_j,R_j have initial values F1=1,R1=0,F2=c−1,R2=c and recurrence U_(j+2)=−U_(j+1)−cU_j+cd^j. Substitution gives W7=48c^5−136c^4+153c³−80c²+15c. Subtraction and factorization prove:
    J_7(u,v) = 12c(c−1)(4c³−14c²+14c−3).
Thus every DRT is pair-flat at length seven, although the rectangular overlap bank itself is highly nonuniform in general tournaments. At c=2,3,4,5,6 the profile is 24,1512,12240,52080,158760. In particular the proposed first nonflat layer is not seven.

## Exact controls

15,768 named pairs checked: all labeled tournaments on n=3,4,5 and 80 seeded masks each for n=6,7,8. For each board enumerate cycles lengths 3,4,7 by DFS beginning at least vertex; accumulate the literal overlap multiplicity product for every triangle–quadrangle pair, then compare adjacency-power W7 minus correction with J7 from simple words. Generator state uint32 initially 1234567, update s=(1664525s+1013904223) mod 2^32, use top bit. All agree.

For independent physical DRT controls, make C_0=[[0,1^t],[-1,S]] from Paley skew adjacency S. It is skew conference, C_0²=−pI. Double C=[[C_0,C_0+I],[C_0−I,−C_0]], for which C²=−(2p+1)I. Switch diagonal signs to make the root row positive, delete the root, take positive entries as adjacency of the resulting DRT. Enumerating the resulting orders 15,15,23 (doubling Paley7, two doublings Paley3, doubling Paley11) found 61,200,61,200,1,912,680 seven-cycles, with profiles 12,240,12,240,158,760. This tests imprimitive conference constructions as well as prime cyclic examples. All proof statements precede the computation.

## Archive mechanisms
[Complement-support overlap weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0): weight each splice by inverse physical overlap rather than demanding a unique cut.
[Three distinct binary joints](https://github.com/eliottcassidy2000/each-problem/commit/259fa65f15f08992d30a27360fff4ffeb4d75977): endpoint type controls the correction even when length is fixed.
[Shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943): inclusion-exclusion keeps the exact two pins instead of only global cycle counts.
[The shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) suggests the rectangular overlap bank as a distinct local interface, not an assumption of independence.

No Hamilton extremal or Chan–Pak conclusion. Next layer eight brings both triangle/pentagon and quadrangle/quadrangle splices; their equal-length periodic case needs a separate weight.
