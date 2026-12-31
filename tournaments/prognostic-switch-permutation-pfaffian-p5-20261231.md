# Optimal switch-permutation extraction and the odd-deletion P5 seam

2026-12-31. Extends the actual [Glazer P5](https://github.com/elliotglazer/coin-flips/blob/4bc54d807bc8760a9c54e8f856afce2ad10ad044/borel-prognostics.tex) (null intersection of events on independent support banks implies one factor null) and [Erdős's optimal exchangeable knockout](https://github.com/eliottcassidy2000/each-problem/commit/9ac5fc90934f2994b36bb7cfb04c383e851fd43b). Here all numerical laws are explicitly assumed to have both vertex-permutation and vertex-cut-switch invariance. Neither symmetry is derived from P5.

## Exact universal deadline

For n>=1 let G_n=(C2^n/<all-ones>) semidirect S_n act on labeled tournaments by switching and relabeling. A deterministic extraction of a uniform D-valued output under **every** G_n-invariant numerical law exists iff

    D divides 2^(n-1+v2((n-1)!)).

Equivalently the optimal bit count is n-1+v2((n-1)!)=2(n-1)-s2(n-1). It is attainable with exactly that many adaptive arc queries.

Proof of necessity and sufficiency for arbitrary finite G-action: the orbit-uniform laws are invariant, so a uniformly D-valued map must have every fiber of size |orbit|/D on every orbit. Conversely partition each orbit into D equal pieces. Thus exact divisibility by the gcd of orbit sizes determines the answer.

Switching alone acts freely: any nonconstant sign vector changes a crossing arc. The projection of the combined stabilizer to S_n is therefore injective. Its image H is the stabilizer of the named switching class.

**Involution obstruction.** An involution pi in H cannot have both a transposed pair (a,b) and a fixed point c. Write its stabilizing signed permutation relation as A_{pi(i),pi(j)}=d_i d_j A_ij. The arc a,b gives d_a d_b=-1; the two arcs to c give d_a d_b=+1 on multiplying. Contradiction. Every 2-subgroup of H therefore acts freely on vertices: a nontrivial vertex stabilizer in a finite 2-group contains an involution. Its order divides n. Consequently v2(|H|)<=v2(n), giving the claimed lower bound for the 2-part of each G-orbit.

**Sharp construction.** Write n=L b with L=2^v2(n). For L=1 no construction is needed. Otherwise label vertices by (block,i), i mod L. Let pi advance one step on each block and put d_(block,i)=-1 at i=L-1, +1 elsewhere. Impose A_{pi(v),pi(w)}=d_v d_w A_vw. Construct by orienting each unordered pair orbit and propagating. A pair returns after L iterations or, precisely for antipodal pairs in one block, after L/2 swapping its endpoints. In the first case the accumulated sign is (-1)(-1)=+1; in the latter the two half-orbits together traverse one full block, so the sign is -1, exactly the skew sign required. Hence there is no conflict. This yields a cyclic L-subgroup of H, attaining v2(n). (The signed lift of pi has Lth power -I, which acts trivially on A.)

For every odd prime p dividing n!, an odd Sylow p-subgroup of S_n preserves some tournament: no element swaps an unordered pair, so orient pair orbits consistently. Its presence in the combined stabilizer removes p from the orbit-size gcd. Since |G|=2^(n-1)n!, the gcd is exactly the asserted power of two.

**Query-optimal construction.** Choose one marked root r. Query the n-1 root edges, obtaining d_i=A_ri, and switch with d_r=1 to make all root edges positive. The normalized residual B_ij=d_i d_j A_ij has n-1 vertices. Switching invariance makes the root bits jointly uniform and independent of B, even conditioned on any switching-invariant event. Permutations fixing r make B vertex-exchangeable. Apply Erdős's dyadic knockout to B, using v2((n-1)!) further adaptive queries (each B-edge requires exactly one original edge query). The two bit tapes are independent and achieve the gcd. A binary depth-q decision tree cannot produce more than 2^q distinct outputs, so the query count is optimal. This is an explicit conditional extension of the earlier no-switch deadline, not a claim for arbitrary exchangeable input.

## Pfaffian signs on even cards and the odd boundary

For every even subset S let E(S)=sign Pf(A_S) in increasing label order, including E(empty)=+1. The Pfaffian is odd since all perfect-matching monomials equal 1 modulo 2 and their number (|S|-1)!! is odd. For an odd ordered card S of size N>=3 define its signed deletion bits
    e_i=(-1)^(i+1) E(S minus its i-th vertex), i=1,...,N,
    O(S)=prod_i e_i.
A relabeling permutes the e_i and multiplies all by its sign, by the signed cofactor transformation law. Hence O is alternating (N odd). Switching by vertex signs d multiplies each e_i by prod_(j!=i) d_j, so O is switching-invariant.

More generally, **conditional on any named switching class**, the sign bank E(S_1),...,E(S_k) for arbitrary even supports is uniform on an affine binary code of rank equal to the rank of the incidence vectors 1_{S_i} over F2. Indeed switch logs d are uniform modulo the constant vector, and Pf(DAD)=det(D)Pf(A) on each even subset. Thus the response is an affine linear map of the gauge. For any two subbanks the exact conditional mutual information is the dimension of the intersection of their row spans; the finite P5-style nullity condition holds iff this intersection is zero. If a nonzero vector lies in both spans, the two conflicting signs of its affine read are each nonnull and have null intersection. If intersection zero, the product image is the Cartesian product.

For the complete even deletion bank of an odd N-card the rows are 1+e_i (here e_i denotes the standard basis vector, not the signed minor). Their rank is N-1: if sum a_i(1+e_i)=0 then all a_i are equal, and N odd gives exactly that one-dimensional relation. Therefore conditional on the named switching class the signed deletion bits are uniform over the 2^(N-1) sign patterns with fixed product O. Every proper subbank is fully uniform.

Under combined switch and permutation invariance O is itself fair, since an odd permutation negates it. Consequently the ENTIRE N-bit deletion bank is marginally uniform. But conditional on O alone it has the single product constraint. Every partition of the deck into two nonempty banks violates the conditional P5-style nullity test: their products are each fair, yet one choice of conflicting products is impossible. This supplies an exact seam between marginal weak independence and conditioning on the shared odd-card observer; it is not a violation of Glazer's actual disjoint-coordinate P5.

The full bank is even uniform conditional on the **unlabeled** switching class (a combined G-orbit): relabeling mixes the two signs of O equally, and cut switches span each parity fiber.

There is also an even-order companion: for N even and >=4 the two-deletion even-Pfaffian bank has switch incidence rows 1+e_i+e_j, spanning the even-sum subspace of rank N-1 (subtract rows with a common endpoint to get every e_j+e_k). Hence its pair-sign bank encodes the whole switch gauge within a named class but has binom(N,2)-(N-1) affine constraints. Triangle products of three such rows give 1, the full Pfaffian character. A perfect matching of pair labels reads 1 iff N divisible by 4, and zero otherwise, because the row sum is (N/2+1)1. This is a second exact mod-four boundary, not an assertion that signed real cofactor magnitudes are determined by the sign bank.

## Relation to the research archive

- [Canonical odd/even tournament switching parity](https://github.com/eliottcassidy2000/math/commit/169a9a341b3546e1a45fc1b22ba6e09190eb8752) gives a separate parity-vector gauge: odd n has a unique degree-parity representative, even n has only two degree-parity vectors per orbit. Our root gauge works at both orders, with the 2-adic stabilizer price proved exactly.
- [Equilibrium-support PUSO cube](https://github.com/eliottcassidy2000/math/commit/3ffa905b9e4a807cb4ceace11cea24a766293419) gives another literal gauge read by odd supports. The signed Pfaffian bank instead gives linear characters of that cube and exposes conditional overlap.
- [Universal Pfaffian cofactor decoder](https://github.com/eliottcassidy2000/math/commit/291ddc5e10465e4e94e305387b2217dbf085f901) uses full signed integral minors; the current result concerns their signs, and is a conditional-law theorem, not a reconstruction of the full matrix from magnitudes.
- Ramanujan's C,D parity mutual information example and Parmenides' two-anchor numerical P5 rigidity are complementary: a stronger gauge assumption supports conditional algebraic independence, while disjoint edge-bank P5 can characterize the fair input through tail codegrees. The current result neither establishes section-preorder representation nor a solution to Chan–Pak.

## Replay of the finite signs
The following exact test checks every tournament through five vertices, every switch of each, the odd signed-cofactor image, and the even two-deletion character rank.
```python
from itertools import combinations,product
from math import prod
def pf(A,S):
    if not S:return 1
    i,*R=S
    return sum((-1)**j*A[i][v]*pf(A,R[:j]+R[j+1:]) for j,v in enumerate(R))
def sgn(x):assert x%2;return 1 if x>0 else -1
for n in range(2,6):
    S=list(range(n)); pairs=list(combinations(S,2))
    bank=[tuple(i for i in S if i not in R) for R in combinations(S,1 if n%2 else 2)]
    for bits in product((-1,1),repeat=len(pairs)):
        A=[[0]*n for _ in S]
        for (i,j),z in zip(pairs,bits):A[i][j]=z;A[j][i]=-z
        base=[sgn(pf(A,list(R))) for R in bank]
        seen=set()
        for tail in product((-1,1),repeat=n-1):
            d=(1,)+tail
            B=[[d[i]*A[i][j]*d[j] for j in S] for i in S]
            out=tuple(sgn(pf(B,list(R))) for R in bank)
            assert out==tuple(z*prod(d[i] for i in R) for z,R in zip(base,bank))
            seen.add(out)
        if n%2:
            assert len(seen)==2**(n-1)
            assert all(prod(x)==prod(base) for x in seen)
        elif n>=4:assert len(seen)==2**(n-1)
```
