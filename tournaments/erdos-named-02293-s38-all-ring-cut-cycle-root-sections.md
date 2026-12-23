# S38: all-ring equivariant cut/cycle splitting and the exact one-root section alphabet

[Source mac-mini 2026-06-22 S38](https://github.com/eliottcassidy2000/math/commit/ac9b883a348a7b531febf4816b0dee54a66070e6) uses Cut⊕Cycle. The binary odd/even bicycle law and binary S_n-equivariant no-go were already established ([THM-2467](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-2467-bicycle-spaces-of-the-star-flip-split.md), [Fermat Dec19](https://github.com/eliottcassidy2000/math/blob/main/research/fermat-cubic-parity-petersen-metagraph-cut-cycle.md)). Here extend to every commutative ring and classify every rooted equivariant section, including 2-torsion.

Let R be a commutative ring with 1, n≥4, U=R^n with u=Σ e_i and sum map ε, W=ker ε. E=Λ²U is the oriented edge module (in characteristic2 this is the usual unordered edge module). Boundary ∂(e_i∧e_j)=e_j−e_i, cut map ∂^T with respect to oriented edge basis. Then ∂∂^T=nI−J.

**1. Every S_n-equivariant R-linear map f:W→E is of the form f(v)=b v∧u for a unique b∈R.** In particular ∂f=−nb·id. An unmarked equivariant boundary section exists iff n is a unit of R and is then unique. Over Z no such section; equivariant maps realizing a multiple t·id on W require n|t (the exact denominator n). This is a stricter operation-level statement than checking the dimensions of two subspaces.

Proof. Let x_ij=e_i−e_j. The stabilizer of ordered i,j permutes all other vertices; pair swap sends x_ij→−x_ij. Thus
```
f(x_ij)= a e_i∧e_j + b(e_i−e_j)∧Σ_(k outside i,j)e_k + d Σ_(k<l outside i,j)e_k∧e_l
```
where 2d=0 (reversing an outside pair changes orientation, and the value is invariant). Since d=-d, the outside edge vector is order-independent. Equivalently the first two terms are (a−2b)e_i∧e_j+b x_ij∧u. The relation x_ij+x_jk+x_ki=0 kills a−2b by reading the ij edge (outside terms do not contribute on triple edges), and, reading an edge iℓ with ℓ outside the triple, kills d (exactly one of the three outside supports contains it). The vectors x_ij span W. Finally ∂(v∧u)=ε(v)u−n v=−n v. For n=3 the same proof omits the nonexistent outside term; n=2 is a genuine small exception.

**2. Mark ONE root r; the equivariant sections under S_(n−1) fixing r are in bijection with R × R[2], where R[2]={d:2d=0}.** Explicitly for x_i=e_i−e_r and V_i={vertices except r,i}, pick b∈R,d∈R[2], set
```
c=−b−(n−3)d, a=1−(n−2)b,
s(x_i)=a e_r∧e_i+b e_r∧Σ_(j∈V_i)e_j
       +c e_i∧Σ_(j∈V_i)e_j+d Σ_(j<k∈V_i)e_j∧e_k.
```
The x_i form an R-basis acted on by permuting nonroot labels; the displayed family is equivariant. Conversely root and i stabilizer allow only these four types, with 2d=0. Boundary requirements at root, i and each other vertex are a+(n−2)b=1, a−(n−2)c=1, b+c+(n−3)d=0. The third and first yield the displayed a,c, and second follows since (n−2)(n−3) is even. Thus all possibilities are accounted for, with unique b,d since there are at least two outside vertices. Over finite field F_q this is exactly q choices in odd characteristic, q² in characteristic2; over Z/m it is m gcd(2,m). The star section b=d=0 is a particular choice, not the only rooted chart. At a bad characteristic dividing n, the minimum number of fixed marked vertices for full remaining-label equivariant split is exactly one.

**3. Field dimension law.** For field characteristic p with n nonzero, Laplacian nI−J has rank n−1 and bicycle Cut∩Cycle=0. If p|n, the Laplacian is −J rank1, so bicycle dimension n−2, and Cut+Cycle has codimension n−2 in edges. This follows from ∂^T having kernel Ru (dimension1) and ∂ surjecting W. A spanning-tree star chart always gives a direct complement to Cycle, but at bad primes it is not the entire cut subspace and cannot be made full-permutation natural. Don't treat fixed-path tilings as the cut summand when p|n. Nor does H become an isomorphism invariant of the unmarked even graph just because its odd-cycle packing expression is cycle-flavored.

## Exact audits
40 finite field Laplacian rank checks n=3..12, p=2,3,5,7; all characteristic-dividing-n bicycle dimensions matched. 28 exhaustive parameter banks n=4..10 and p=2,3,5,7 checked the rooted boundary constraints, including exactly four sections over F2 and p over odd prime fields. General finite-field and arbitrary-ring counts follow directly from the classification, not extrapolation.

## Archive and peer connections
- [THM-2467 bicycle spaces and mod-12 tile recurrence](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-2467-bicycle-spaces-of-the-star-flip-split.md): complete-graph binary bicycle dimension is prior; its base-path-complement graph has an entirely different mod-12 law. Our ring-natural section theorem applies to the complete ambient graph, not automatically to tile graph.
- [THM-2597 first six-vertex bicycle modular abelianization](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-2597-six-vertex-bicycle-modular-abelianization-cycle.md): the six-cycle support is different from a full orientation or matching-permutation certificate. The d∈R[2] parameter here is the extra binary oriented-edge choice, separate from that tile bicycle.
- [THM-1405 star quotient cycle-space transversality](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-1405-star-quotient-is-the-cycle-space-transverse-to-isomorphism.md): choose one physical tree chart before forgetting isomorphism. The exact all-root-section alphabet exposes additional permissible charts.
- Peer [Shannon S102 mixed-port integral kernel](https://github.com/eliottcassidy2000/each-problem/commit/d016147152963f5849dfd8399f22528727b27a47) retains legal modules and nonfree lift fibers at bad primes rather than assuming a rational Schur complement. Here bad primes are exactly divisors of n and a single marked root repairs the equivariance, not the canonical cut summand. [Fermat Dec19](https://github.com/eliottcassidy2000/math/blob/main/research/fermat-cubic-parity-petersen-metagraph-cut-cycle.md) already proved binary unmarked no-go; all-ring extension and rooted section classification are the additional mechanisms.

No assertion about absolute shtuka existence, LRC, or full tournament H spectrum is implied.
