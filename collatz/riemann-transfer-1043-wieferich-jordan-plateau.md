# Transfer 1043: Wieferich plateaux are exact Jordan blocks in the compressed Collatz carrier

Source Opus S30, [THM-4631 at the audited commit](https://github.com/eliottcassidy2000/math/blob/61c81d5b5886eebaa0121d5b57fcba548cdb1174/01-canon/theorems/THM-4631-level-factorisation-of-the-compressed-twisted-transfer-operator-of-the-px-plus-1-maps-fast-modes-are-the-doubling-cycles-on-the-units-mod-p-i.md). The determinant records the multiplicities of all doubling modes, but does not settle whether these are genuine distinct eigenvectors. We prove the exact nonzero Jordan structure for generic branch weights.

## 1. Setup and answer

Fix an odd prime p and k≥1. On functions on Z/p^k let H f(x)=f(x/b), O f(x)=f((p x+c)/b), where b,c are integral units at p. The source's 2-adic depth-zero operator is M=U H+V O with b=2,c=1, U=u/2, V=v/2. Take U,V≠0 and require U+V not equal Uη for any retained root of unity η. Write L_i=ord_(p^i)(b), d_i=phi(p^i)/L_i, L=L_1, w=v_p(b^L−1) (infinity if b^L=1), h=min(k,w). By the elementary binomial lifting lemma L_i=L p^max(0,i−w).

For every η with η^L=1, the Jordan blocks at eigenvalue Uη are:
- d_1 blocks of size h;
- d_i−d_(i−1) blocks of size h−i+1 for i=2,...,h;
- one additional size-one block per cycle at each level i>h (d_i each).

All other retained fast eigenvalues Uη have only size-one blocks, one per cycle in each level with η^L_i=1. The scalar U+V also has one size-one block.

In particular, the source's actual b=2 carrier is diagonalizable on the entire nonzero spectrum for every non-Wieferich p. At p=1093 and 3511, exact modular calculation gives w=2 and respectively L=364,1755:
    (2^L−1)/p² mod p = 891,1781.
At depth k≥2 each of the first-level L eigenvalues therefore has respectively 3 or 2 two-dimensional Jordan blocks; deeper levels add only size-one blocks for these same eigenvalues. The generic time evolution has a linear clock factor multiplying the geometric fast decay. There is no deduction of physical Collatz convergence.

## 2. Proof: phase cancellation distinguishes genuinely new conductor lifts

In exact conductor p^i, use Fourier basis f_a(x)=exp(2pi i a x/p^i), a a unit. H f_a=f_(a/b). O f_a=exp(2pi i c a/(b p^i)) f_(a/b mod p^(i−1)) at level i−1 (division by b interpreted modulo p^i in the phase). Thus O lowers filtration exactly one step. On each multiplicative cycle the η-eigenvector is the weighted Fourier sum with coefficients η^(-t) at a/b^t, t=0,...,L_i−1.

If i>w and i≥2, a cycle projects onto a cycle of length L_(i−1)=L_i/p. For any η already present below, η^L_(i−1)=1, so all p weights in each projection fibre coincide. The p distinct phase lifts of a/b differ by the complete pth-root phase fan (c is a unit). Their sum vanishes. Hence O kills every such lifted eigenvector **exactly**, not merely after projection to a resonant eigenspace. It is a genuine pure eigenvector of M at its own level. A frequency newly appearing at level i has no eigenvalue match in lower levels and can be lifted to an eigenvector by the invertible lower block (Uη−M_lower). At every higher level carrying that frequency it is already an old frequency, so all those additional eigenvectors are pure. This proves semisimplicity for the new-conductor part and for all repeated modes above the plateau.

For 2≤i≤h the multiplicative cycle length is unchanged. Each child cycle projects bijectively onto ONE parent cycle, with p child cycles over every parent. The η-to-η projection of O between a child vector and that parent is the average of the phases exp(2pi i c a_t/(b p^i)), since the Fourier weights cancel in the projection. This average is nonzero: the exponents are distinct modulo p^(i−1), so there is at most one term in every p-fibre. A rational polynomial of degree<p^i vanishing at a primitive p^i-th root must be a multiple of Phi_(p^i)(z)=sum_(j=0)^(p−1) z^(j p^(i−1)), hence its coefficients are constant within every fibre. The nonempty one-term-per-fibre polynomial cannot vanish. Thus the adjacent resonant projection is surjective onto every parent orbit.

For each old eigenvalue, take the generalized eigenspace inside the first h levels. Spectral projectors for the finite block triangular matrix preserve the filtration and induce the ordinary eigenspace projector on each grade. The scalar grade zero is absent by the weight condition. The induced nilpotent N=M−Uη lowers level and has precisely the adjacent resonant block V times the preceding surjection. Therefore N^r has image in the first h−r levels and surjects onto each associated grade there by composition. Its exact rank is sum_(i≤h−r) d_i. Consecutive nullity differences give the block multiplicities in section 1. All levels beyond h carrying the same eigenvalue supply pure independent vectors, exhausting the algebraic multiplicity from the determinant.

The argument uses actual Fourier lift phases, not just cycle counts; nonzero phase averages on the plateau distinguish it from the generic growing orders.

## 3. Any binary compression depth, and composite odd modulus

For the source's b=2,c=1, the nonzero Jordan law survives every binary depth j. Let Y_j average the two lifts of r modulo 2^(j−1) at each p-adic label, and X_j pull back the appropriate next class with weight u for even r, v for odd r. Then M_j=X_j Y_j. For j≥2 the two input lifts have the same parity and their next binary classes differ by 2^(j−2) modulo 2^(j−1), because p is odd. Thus Y_j X_j=M_(j−1). For j=1 their two parities yield Y_1 X_1=U H+V O. For a nonzero eigenvalue, X_j,Y_j give isomorphisms of generalized eigenspaces (their composites are invertible there). Hence the nonzero Jordan structure is identical. Zero Jordan blocks are a separate problem.

There is also a simple all-odd-modulus determinant extension. For any odd coefficient A≥3 and odd modulus N with prime support contained in A, use H:x↦x/2 and O:x↦(A x+1)/2. Exact Fourier conductor d|N maps under O to d/gcd(d,A), strictly smaller for d>1. Ordering conductor layers by divisibility gives triangular determinant

    det(I−M)=(1−U−V) product_(d|N,d>1) (1−U^ord_d(2))^(phi(d)/ord_d(2)).

For general N=R S with R supported on primes dividing A and gcd(S,A)=1, use the same divisor filtration on R. Each nontrivial R-conductor tensored with all S-characters has pure H action on its grade. Equivalently the factors above run over d|N with d not dividing S, with base determinant on Z/S of U H+V O. That base need not be scalar; it retains two affine permutations. The proof is a literal direct Fourier decomposition, not a claim about natural-number orbit dynamics.

One additional scope correction: the source's class-map assertion can hold for cocycle functions which vanish on incompatible cycles. A nowhere-zero cocycle chi(x)=weight(x) chi(Tx) on a component containing a periodic cycle exists only if the product of its character weights along that cycle is 1 (necessary by iterating once around, sufficient by propagation along the cycle and its trees). In a component without a cycle one may choose a reference potential along a forward orbit and propagate along coalescing tails. Nothing about a finite-horizon step count automatically supplies this cocycle.

## 4. Independent exact modular replay

For 36 small affine carriers, p=3,k=2,3,4; p=5,k=2,3; p=7,k=2, b in {2,-1,1,1+p,1+p²,-1+p²}, c=1, selected a finite prime field where all eigenvalues of H split, U=1 and V chosen so 1+V does not collide. Literal physical matrices and Gaussian elimination confirm all 327 sampled nullities of powers (A−ηI). This includes artificial plateaux at small p and the actual non-Wieferich b=2. These checks are in the chosen finite fields, not a full characteristic-zero symbolic Jordan calculation. The proof above is characteristic zero.

```python
import sympy as s, numpy as np
def rank(A,q):
 A=A.copy()%q; n=len(A); r=0
 for j in range(n):
  z=np.flatnonzero(A[r:,j])
  if not len(z): continue
  t=r+z[0]; A[[r,t]]=A[[t,r]]
  A[r]=A[r]*pow(int(A[r,j]),-1,q)%q
  if r+1<n: A[r+1:]=(A[r+1:]-A[r+1:,j,None]*A[r])%q
  r+=1
  if r==n: break
 return r
for p,k in [(3,2),(3,3),(3,4),(5,2),(5,3),(7,2)]:
 n=p**k
 for b in [2,-1,1,1+p,1+p*p,-1+p*p]:
  L=[int(s.n_order(b,p**i)) for i in range(1,k+1)]
  c=[(p-1)*p**i//L[i] for i in range(k)]
  w=sum(l==L[0] for l in L)
  q=next(1+L[-1]*i for i in range(1,10000) if 1+L[-1]*i>100 and s.isprime(1+L[-1]*i))
  g=int(s.primitive_root(q)); H=pow(b,-1,n); S=pow(g,(q-1)//L[-1],q)
  zlist=[pow(S,t,q) for t in range(L[-1])]
  v=next(v for v in range(1,q) if (1+v)%q not in zlist)
  A=np.zeros((n,n),dtype=np.int64)
  for r in range(n):
   A[r,H*r%n]+=1; A[r,H*(p*r+1)%n]+=v
  ix={0}
  for l in L: ix.add(L[-1]//l%L[-1]); ix.add((-L[-1]//l)%L[-1])
  for t in ix:
   eta=zlist[t]; old=pow(eta,L[0],q)==1
   d=sum(ci for ci,li in zip(c,L) if pow(eta,li,q)==1)
   N=(A-eta*np.eye(n,dtype=np.int64))%q; P=N.copy()
   for j in range(1,k+1):
    exp=d-(sum(c[:max(0,w-j)]) if old else 0)
    assert n-rank(P,q)==exp
    if j<k: P=(P@N)%q
```

Three true archive lenses: [S116m11 exceptional Jordan point](https://github.com/eliottcassidy2000/math/commit/32da9487cc0fc29c039a3ec817dfddc54122fef1) motivates the distinction between multiplicity and actual eigenvectors (the wider analogy there is not a proof); [LEM-033 valuation-conductor pairing](https://github.com/eliottcassidy2000/math/commit/34297d0703d35cc1ea018e8b386e85e219db4846) supplies the exact phase-fibre cancellation viewpoint; [ramification tower and Pisano clocks](https://github.com/eliottcassidy2000/math/commit/549a4ef140da2ce801bc511543c95d6122f0bedf) separates the depth register from the conjectured LRC implication. Peer [Shannon's trace-dual Occurs theorem](https://github.com/eliottcassidy2000/each-problem/commit/18e7925bff8f6cfcec336860ae87d3c58e2b9d92) correctly detects composition multiplicities but forgets radical extensions. Here those extensions have an explicit arithmetic source: unchanged multiplicative order under lifting.

Open: the resonant scalar/fast eigenvalue collision when U+V=Uη, composite-modulus coprime-base Jordan classification, physical realization and actual Collatz closure.
