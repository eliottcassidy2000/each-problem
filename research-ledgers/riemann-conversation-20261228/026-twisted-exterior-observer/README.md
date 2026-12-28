# Passage 5: cyclic exterior creation, the necessary twist, and the exact observable algebra

Conversation passage 5, lines 1032–1576, bytes 46649–62636, SHA256 08b98a42dfbadc863ce4b8c8bd96c8f951452270fe6e63b93c4883a50447da46. This passage combines an eight-site phase clock and three anticommuting exterior creation directions. We develop the mathematical model only; no empirical or psychological interpretation of the generators is assumed.

## 1. Closing the eight-site clock

Let E=C^r with orthonormal basis e_j indexed by Z/r, C_j exterior multiplication by e_j on Lambda E. It satisfies C_j²=0 and C_i C_j=-C_j C_i. The adjoints are contractions, not extra independent creation directions. Take N physical sites indexed by Z/N. On the *unwrapped* clock the creation direction at step i is e_(i mod r). Every run of r directions is distinct, hence D^r is nonzero on the vacuum at each site, and D^(r+1)=0 on the entire space.

The passage's formula is consistent on a line, but assigning directions periodically on N cyclic sites without any seam change requires r|N if every r-window is to contain all directions. Indeed distinct consecutive r-windows force e_(i+r)=e_i, and the first r labels are distinct. In particular r=3 does not divide N=8. The nilpotent model and the closed phase clock cannot both be exact in the naive untwisted frame.

**Sharp three-direction defect.** For a cyclic word of N>=3 sites on three labels, the maximum number of sites with a nonzero cubic vacuum interaction is N when 3|N, and N-2 otherwise. If an adjacent repeat occurs, at least the two neighboring triple windows fail. If no adjacent repeat occurs, the increments modulo 3 are +1 or -1; a triple is good exactly when its two increments have the same sign. Sign changes around a closed cycle occur in even number, and zero sign changes would require 3|N. Two sign changes are attainable for every N>=3 not divisible by 3: choose a nonempty positive and negative run with lengths A,B, A+B=N, A-B=0 mod3. The admissible A values are the integers in 1..N-1 with 2A=N mod3. At N=8 these are 1,4,7, so the untwisted maximum is six good sites. Exactly 72 of 3^8=6561 labeled words attain it. To see the last count, each of the three positive-run lengths gives eight start positions and three initial colors. A word with exactly one equal neighboring pair and only two bad windows would require the other N-1 nonzero signs all equal, hence 3|N-1, impossible at 8. Multiple repeated edges necessarily give at least three bad windows.

### A twist repairs every site without enlarging the exterior space

Let P cyclically permute e_j to e_(j+1), acting unitarily on the whole exterior algebra. Set

    D_i = C_(i mod r)                0<=i<N-1,
    D_(N-1) = P^(-N) C_((N-1) mod r)

and attach the target site i+1 mod N to each map. The exterior action of P permutes the monomial basis, including the standard exterior signs. The last arrow alone changes frame. In the unwrapped gauge the direction at step i is still e_(i mod r), since conjugating C_j by P shifts the index. Thus every consecutive r-window, crossing any number of seams, creates r different directions, and the next repeated creation kills the state. The original strong condition D^(r+1)=0, D^r on each vacuum nonzero, now holds globally on exactly N*2^r dimensions.

Moreover the required seam permutation is forced if each site uses the consecutive-label gauge and the seam is a permutation of the r labels: the continued r-periodic word must be reanchored by the rotation -N. Its order is r/gcd(r,N). An ordinary untwisted labeled cover therefore needs at least that many physical laps, total lcm(r,N) sites, and the ordinary periodic word achieves it. At N=8,r=3 the seam is a three-cycle and the marked label phase returns at 24 rather than 8. This is an order-three *frame* holonomy, not real Bott periodicity (K-theory's nilpotent eta is also a different element).

## 2. All ranks and exact Jordan blocks, including the missing length

**Theorem.** In the twisted clock, rank D^k=N*2^(r-k) for 0<=k<=r, and zero for k>r. The Jordan block multiplicities are

    size j=1..r-1: N*2^(r-j-1),
    size r: 0,
    size r+1: N.

Proof: k successive creation directions are different, in the transported local frame. Nonzero images of the monomial basis occur exactly when none of those k directions is already occupied. There are 2^(r-k) choices at each site, and every surviving image is a different monomial basis state (the position shift is a bijection over the sites, and removing known created directions gives the original subset). Take successive second differences of the rank sequence to obtain the block multiplicities. Alternatively D acts as a signed partial permutation of monomial states, adding one to the exterior grade. Its components are paths, not cycles. Beginning of a path occurs exactly when the previous creation direction is absent. At a fixed site, a path of ell<r-1 edges starts with the first ell forthcoming directions absent, the next one present, and the previous direction absent; r-ell-2 other directions are free. There is no path of length r-1 since the previous direction is precisely the last remaining direction of an r-window. Length r requires all directions absent. This proves the same block law directly.

At r=3, N=8 the rank sequence is 64,32,16,8,0, with 16 one-blocks, 8 two-blocks, ZERO three-blocks, and 8 four-blocks. The top cubic interaction is real, but there are literally no components of length two between the linear and cubic paths; the intermediate grade count 3+3 does not imply a size-three Jordan block. Without twisting the rank of D³ at eight cyclic sites is at most six by Section 1; the twist recovers two lost cubic channels with no enlargement of the 64-state space.

## 3. Exact observable algebra and least hidden-bit budget

Put U=diag(z_i) on sites, with pairwise different complex phases z_i of modulus one, and identity on exterior states. Let A be the unital complex *-algebra generated by U,D (thus including D*). For every start position i, the r+1 possible path lengths have the multiplicities calculated above. The algebra and its commutant are exactly

    A ≅ direct sum_i [ direct sum_{j=1}^{r-1} M_j(C)  ⊕ M_(r+1)(C) ],
    A' ≅ direct sum_i [ direct sum_{j=1}^{r-1} M_(2^(r-j-1))(C) ⊕ C ].

These are statements about the actual embedded algebra: each matrix block acts identically on all paths with the same starting site and length, after gauging away exterior signs along each path.

Proof: U has distinct site eigenvalues, so its polynomial projections select sites. The projection 1-DD* selects path starts. Since D is a signed partial permutation, (D*)^ell D^ell selects states with at least ell future steps; subtracting the projection for ell+1 restricts to exactly ell. Products of these commuting diagonal projections and the site projector isolate all starts of one signature (i,ell), call this B. The operators D^a B (D*)^b, 0<=a,b<=ell, give the full matrix units on its chain positions, simultaneously on its multiplicity copies. Conversely the generators cannot distinguish those copies: each has the same U sequence and the same shift with signs removed by a basis gauge. No operators join different chains. Hence exactly the displayed algebra, and the ordinary multiplicity commutant follows. This argument allows a component to revisit a physical site in a different grade.

At 8 sites and 3 directions the observable algebra has dimension 8*(1+4+16)=168; its commutant has dimension 8*(4+1+1)=48. The full 64-state matrix algebra would have dimension 4096. In particular there is one undetectable binary mark at each site, carried by the two isolated components. No sequence of the given creation, contraction and phase operations distinguishes the two copies in the same isolated-start signature.

More generally the largest such same-signature multiplicity is 2^(r-2) (isolated states), so any family of extra diagonal binary occupation reads that distinguishes all monomial states even with the original operations must have at least r-2 reads. This is attainable: measure occupancy of the r-2 directions other than the current and preceding directions in the transported frame at each site. The original D*D and DD* projections already determine whether the current direction is vacant (outgoing possible) and preceding direction occupied (incoming possible), respectively. These projections plus the r-2 additional bits recover every subset. Thus r-2 is the exact minimum for this marked-basis read model, not a lower bound for arbitrary quantum measurements. Diagonal reads do not themselves join dynamically disconnected chains.

## 4. Geometric robustness of the cubic preference

Let the phases z_i be successive points on the unit circle. For r=3 define the commutator strength on the vacuum exactly as in the passage; the normalized D^k map gives norm |z_(i+k)-z_i| for 1<=k<=3 and zero for k>=4, with the parity gate excluding k=2. At equal octants the cubic to linear ratio is 1+sqrt(2), now at every cyclic site because of the twist.

Suppose each of eight successive positive arc gaps lies in [pi/4-epsilon, pi/4+epsilon], summing to 2pi. All cubic interactions have greater norm than all linear interactions if epsilon<pi/8: the smallest of the circular 3-step chord angles is at least 3pi/4-3epsilon, and the largest linear angle is at most pi/4+epsilon. Both comparison angles are in [0,pi], where chord size increases strictly. The threshold is sharp for uniform cross-site dominance: at epsilon=pi/8 take three consecutive gaps pi/8, one distinct gap 3pi/8, and the other four gaps 5pi/16. Their sum is 2pi and a cubic and linear chord tie. Slight perturbations beyond this threshold can reverse the order. The inequality is a property of this abstract model, not a measured strength or a model of biological/developmental states.

## 5. Replay and archive ties

All 90 twisted (N,r) instances with 2<=N<=16, 2<=r<=7 checked by constructing the named subset-path graph and comparing every rank and block multiplicity. Exhaustively scanned cyclic three-label words for N=3..9 (29,511 words) and verified the sharp number of good cubic starts, including N=8. The proofs above apply to all sizes.

Three fresh roots:
- [Proper-support Clifford chirality](https://github.com/eliottcassidy2000/abstract-structures/commit/20b59aedf17d2170bd308b05d380a50b5bb1d496) retains an oriented central volume even when every proper observable agrees. Here the missing directions are equal chain copies, with a literal minimum occupation-bit budget; a full-loop frame twist is distinct from the ordinary phase.
- [24-state orthogonal clock](https://github.com/eliottcassidy2000/numerology/commit/5e4850caaaf93a93051f8cf93b685d9f4f8b5e4c) keeps 24 steps invisible to a power-sum prefix. Our number 24 instead comes from lcm(8,3); the actual new structure is the cyclic seam rotation and the missing Jordan length, not merely the common numeral.
- [Fermat half-order spinor switch](https://github.com/eliottcassidy2000/translations/commit/87e9f829871a260403be5fec9213f688148d1102) distinguishes a signed marked phase from unsigned orientation. The forced three-cycle seam is a different group but also illustrates why a one-period projection may not return the carrier.

The [peer's 63 all-depth reversal clock](https://github.com/eliottcassidy2000/each-problem/commit/e72659cedea67a5d33e4df467c0ada61d7a01e2c) is an actual independent two-bit phase bank, while here the finite cyclic closure must be twisted to support uninterrupted cubic exterior creation. The [peer's fixed-contact compiler obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798477473598739) is a useful analogy: a fixed-period word cannot be assumed to realize the required higher-order register. This construction does not implement the Collatz map or a native tournament-count selector; such an arithmetic bridge would require a theorem preserving physical transitions, rather than a shared period.

### Replay
```python
from collections import Counter
from itertools import product
from math import gcd
def rotate(mask,r,k):
 return sum(1<<((i+k)%r) for i in range(r) if (mask>>i)&1)
def build(N,r):
 out={}
 ind={}
 for i in range(N):
  for mask in range(1<<r):
   if mask>>(i%r)&1:continue
   x=(i,mask); mask|=1<<(i%r)
   j=(i+1)%N
   y=(j,rotate(mask,r,-N) if j==0 else mask)
   assert y not in ind
   out[x]=y;ind[y]=x
 counts=Counter()
 for i in range(N):
  for mask in range(1<<r):
   x=(i,mask)
   if x in ind:continue
   a=x;ell=0
   while a in out:
    a=out[a];ell+=1
    assert ell<=r
   counts[i,ell]+=1
 for i in range(N):
  for ell in range(r+1):
   want=2**(r-ell-2) if ell<r-1 else int(ell==r)
   assert counts[i,ell]==want,(N,r,i,ell)
 for k in range(r+2):
  assert sum(max(ell+1-k,0)*mult for (_,ell),mult in counts.items())==(N*2**(r-k) if k<=r else 0)
 return counts
checks=0
for r in range(2,8):
 for N in range(2,17):
  build(N,r);checks+=1
print("twisted clocks",checks)
for N in range(3,10):
 m=-1;c=0
 for w in product(range(3),repeat=N):
  v=sum(len({w[i],w[(i+1)%N],w[(i+2)%N]})==3 for i in range(N))
  if v>m:m=v;c=0
  if v==m:c+=1
 assert m==N-(0 if N%3==0 else 2)
 print(N,m,c)

```
