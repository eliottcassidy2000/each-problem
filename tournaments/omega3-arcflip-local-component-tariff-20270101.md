# Arc-flip local correction and sharp quadratic endpoint change

Transfer 915, actual [Opus S45](https://github.com/eliottcassidy2000/math/commit/950752fe908e469bfe0ea07ff531e8da4e7b4bff) and arcflip_algebraic.py diff. Standard regular GLMY, not the archive's distinct-path convention. We obtain an exact local Omega2 change, sparse graph update for the endpoint correction K, and an all-order large-flip family keeping Omega3 rank unchanged. This does not prove general arc-flip invariance of H2.

## 1. Exact triangle-incidence tariff

Flip an actual arc u->v to v->u. Partition remaining vertices into A={u->w->v}, B={v->w->u}, C (both endpoints beat w), D (w beats both endpoints); their sizes are a,b,c,d. Let tau(x,y) be the number of directed triangles containing the actual arc x->y. All quantities on the right below are BEFORE the flip. Then
```
Delta W2 = 2(a-b),
Delta J2 = 1[a>0]-1[b>0]
 + sum_{w in A}(1[tau(u,w)=0]+1[tau(w,v)=0])
 - sum_{w in B}(1[tau(v,w)=1]+1[tau(w,u)=1]),
Delta rank Omega2 = Delta W2 - Delta J2.
```
W2=sum d_i(n-1-d_i); since d_u=a+c+1, d_v=b+c, changing them by -1,+1 gives the first equation. J2 is the number of cyclic arcs, i.e. arcs in at least one directed triangle. The old triangle containing u,v disappears exactly for each w in B, and a new one appears for each w in A. All other triangles are unchanged. Each disappearing secondary arc loses cyclic status iff its old tau was 1; each new secondary arc gains status iff its old tau was 0. The flipped arc itself had b triangles, now a. This prices the actual named incidences, rather than using only shore sizes. Since each occurring forbidden row for Omega2 is precisely the reversed shortcut of a cyclic arc and those rows have disjoint column supports, Omega2=W2-J2 integrally and in every characteristic.

Also W3=sum_{x->y} e_x d_y=(n-1)W2 - sum_{x<y}d_x d_y, where e_x=n-1-d_x. Using sum d_i=binom(n,2) and W2=(n-1)sum d_i-sum d_i² gives Delta W3=(n-3/2)Delta W2=(2n-3)(a-b), in agreement with the earlier regular-path correction, not the source's n-3 distinct-path multiplier.

With the actual integral H1 classification, rank Z2=rank Omega2-binom(n,2)+n-1+beta1; hence Delta rank Z2=Delta Omega2+Delta beta1. This still says nothing about the rank of the full boundary image under an arbitrary flip.

The four shore sizes alone already fail at n=4: outgoing masks [0,1,3,7], flip 3->1, versus [4,1,2,7], flip 3->0. Both (a,b,c,d)=(1,0,1,0), but Delta Omega2 is -1 and 0. No smaller alias through n=3.

## 2. Endpoint K update: at most one edge per unmarked endpoint pair

Use [the exact endpoint correction formula](https://github.com/eliottcassidy2000/each-problem/commit/85f50a418a8f7aaa94031e7ad5e1730d57e51022): K=sum_{x,y} k_xy, where k_xy counts non-ground components of the regular forbidden network, ignoring unused isolated rows. For endpoints x,y not in {u,v}, their shores L,R,X (common in, common out, and x->intermediate->y respectively) are unchanged by the flip. Non-ground graph edges are R->L; ground edges arise from X->L or R->X. Thus the ONLY possible changed edge is the one using u,v as its two middle labels, either a non-ground edge or a single parallel ground edge. More precisely, the complete ordered list of affected types is:

| endpoint class (x,y) | network edge action |
|---|---|
| B x B | remove b=u -> c=v |
| A x A | add b=v -> c=u |
| D x B | remove right u's ground edge via v |
| B x C | remove left v's ground edge via u |
| D x A | add right v's ground edge via u |
| A x C | add left u's ground edge via v |

All other unmarked endpoint pairs stay exactly unchanged, including repeated endpoints where applicable. This follows by substituting the two middle labels into the shore conditions. For example both u in R and v in L require v->x->u and v->y->u, so x,y in B. For u in R and v in X one needs x->u,x->v and v->y->u, giving D x B. The other four follow identically.

Every such single-edge alteration changes k_xy by at most 1, even if a formerly occurring row becomes isolated and must be omitted: adding a new edge either merges existing components, creates one non-ground component, connects a component to ground, or changes no counted component. Deletion is the reverse. Parallel edges are retained before deciding whether a bridge has been cut. Thus the sharp support bound on unmarked endpoint entries is
```
a²+b²+(a+b)(c+d) = (a+b)(n-2)-2ab.
```
The pairs involving u or v themselves require separate recomputation (4n-4 ordered pairs). A simple exact implementation updates the unmarked endpoint graphs by one-edge connectivity tests and recomputes the marked endpoint graphs from their shores. This is substantially more information than a scalar surplus.

## 3. Sharp quadratic change yet zero Omega3 change

Let M be ANY m-site tournament, m>=1, with two added vertices u,v. Begin with the ordinal join {u}->M->{v}, u->v; flip just u->v. The result is the cyclic three-module join {u}->M->{v}->{u}. Thus A=M and B=C=D=empty. The quadratic substitution law gives Delta K=m²+2, of which exactly m² comes from the endpoint entries in M x M (every one increases by 1). This attains the entire unmarked support bound.

Nevertheless Delta rank Omega3=0 EXACTLY. Indeed Delta W3=2m²+m. Internal degrees in M do not change; before the flip no cross arc is cyclic and after it every cross arc is cyclic. For internal outdegree r_w in M, the newly cyclic u->w contributes d_u+e_w=2m-r_w and w->v contributes d_w+e_v=m+1+r_w; v->u contributes 2. Hence Delta J3=m(3m+1)+2. Consequently
```
Delta Omega3 = (2m²+m) - (3m²+m+2) + (m²+2) = 0.
Delta Omega2 = 2m - (2m+1) = -1.
```
The original has source/sink, hence H1=0; the cyclic join has H1=Z by the prior [carousel substitution classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/982f2365fac4bf3a6ae3fcb7fd6b1d35a0cb892e). Therefore Delta Z2=0 as well. This exact example shows why an enormous change in the intermediate forbidden component register can cancel against other raw counts. It only establishes rank stability in this particular family, not every flip.

## 4. Exact finite audit

For all labeled tournaments of orders3..6, all directed flip operations were checked. Computed the original and flipped d, cyclic triangle incidences and K matrices independently by adjacency loops, not by the formulas. For every flip verified Delta Omega2, Delta W2 and the permitted unmarked support and |Delta k_xy|<=1. Results:

| n | flips | permitted entries, accumulated | actually changed entries |
|---|---:|---:|---:|
| 3 | 24 | 12 | 12 |
| 4 | 384 | 672 | 288 |
| 5 | 10240 | 38400 | 10080 |
| 6 | 491520 | 3194880 | 615360 |

Total 502168 flips. Reproduce with the literal endpoint union-find function in [transfer 914](https://github.com/eliottcassidy2000/proven-conjectures/commit/fbc5d532971bbe30b08d10cce69fb1e039d1eb43): for mask from 0 to 2^binom(n,2)-1, generate A in lexicographic edge order; for each edge bit invert it, orient u->v according to the original board, calculate A,B,C,D, then check the stated formulas and compare every endpoint matrix entry whose endpoints avoid u,v. No floating-point rank or homology assumption used in this audit.

Three archive lenses: [arc reversal degree-drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203), [named outdegree versus inclusion](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2), [named boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3). The peer's scalar deletion observation recovers k_ij+k_ji, but the local update here retains which endpoint is in D and which in C. Ordered graph incidence, unlike symmetrized rank, exposes direction. General H2 vanishing remains open.
