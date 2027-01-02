# Transfer 1098 — S34: cospectral positive Markov kernels and exact embeddability census

2027-01-02; chronological frozen source S34 (2026-10-23), [Session34](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session34_gauge_representations_20261023). Read actual README, SYNTHESIS, NEXT_PROOF_TARGETS, CLOSED_AMPLITUDES_BOUNDARY_POSITIVITY, TETRAHEDRON_CHARACTER_ADDENDUM, and FINAL_BOUNDARY_AUDIT. S34's S3 example has opposite boundary positivity despite identical even-face closed amplitudes. Here BOTH boundary operators are strictly positive definite and every closed amplitude agrees, yet time-one real Markov embeddability differs. No continuum Yang–Mills conclusion or literature-priority claim.

## All-order construction and exact characterization

Let G=F_2^r with M=2^r, characters chi_a(x)=(-1)^(a dot x). For ANY bijection j:G->{0,...,M-1} with j(0)=0, use Haar-normalized face density
w_j(x)=sum_a 2^(-j(a)) chi_a(x).
Its Haar integral is 1; w_j(x)>=1-sum_(l=1)^(M-1) 2^(-l)=2^(-(M-1))>0. The convolution Markov matrix K_j(x,y)=w_j(x+y)/M has simple positive eigenvalues {2^(-l):0<=l<M}, in the named Walsh basis. In particular every reflected one-step quadratic form is positive definite, and every positive integer time power is also a positive definite stochastic matrix.

**Theorem.** K_j is exp(Q) for a real continuous-time Markov generator Q on these SAME M states iff j, written in standard r-bit binary, is an F_2-linear isomorphism. Equivalently j(a)=sum_(i=0)^(r-1) 2^i [a dot x_i=1] for an ordered basis x_0,...,x_(r-1) of G. Of the (M-1)! admissible assignments, exactly product_(i=0)^(r-1)(M-2^i) are embeddable. For r<=2 all are; at r=3 only 168/5040=1/30 are. At every r>=3 there are nonembeddable assignments with the exact same positive spectrum and closed scalar amplitudes as embeddable ones.

Proof of unique real logarithm: Q commutes with exp Q=K_j. Since the latter has distinct real eigenvalues and real one-dimensional eigenspaces, Q is diagonal in its named Walsh basis with REAL eigenvalues. Their exponentials specify them uniquely as -j(a) log 2. Thus there are no branch choices or nonconvolution real generators that could rescue a negative rate. Its entries are q(x+y), where
q(x)=-(log 2)/M * sum_a j(a) chi_a(x).
The row sum is zero. A generator is allowed iff q(x)>=0 for every x!=0. Let c_x=2q(x)/log 2 for x!=0. The Fourier eigenvalue identity is precisely
j(a)=sum_(x:a dot x=1) c_x.
Hence nonnegative c_x are sufficient and necessary.

We prove the binary-basis characterization inductively. Take the unique a_* with j(a_*)=1. The positive weights in S={x:a_* dot x=1,c_x>0} sum to 1. For every b, the difference j(b+a_*)-j(b) is 1-2 sum_(x in S,b dot x=1)c_x. It is a nonzero integer of absolute value at most 1, hence ±1. Thus any linear character selects all of S or none. If S had two distinct vectors, a functional would distinguish them, contradicting their positive weights. Therefore S={x_0}, c_(x_0)=1.

Now pair b and b+a_* with b dot x_0=0. The two readouts are j(b),j(b)+1. These pairs partition the full consecutive integer interval 0..M-1. They MUST be exactly (0,1),(2,3),... (remove the pair containing the smallest remaining number). On the hyperplane H={b:b dot x_0=0}, j(b)/2 therefore bijects H with 0..M/2-1 fixing zero. Its remaining weights are c_x/2 on a_*^perp. The pairing of H and a_*^perp is nondegenerate: H^perp=span(x_0), and x_0 is not in a_*^perp. Induction gives the remaining weights 2,4,...,M/2 on a basis of a_*^perp, extended by x_0 to a basis of G. Conversely these weights are visibly nonnegative and produce the specified assignment. The ordered basis count follows from choosing independent columns; the binary assignment determines each basis vector uniquely. This proof covers arbitrary nonnegative real rates, not just integer or dyadic rates.

## An explicit rank-three pair

Index the binary vectors by 0..7. j_+=(0,1,2,3,4,5,6,7) and j_-=(0,2,1,3,4,5,6,7). Their density numerators (common denominator 128) are
w_+: [255,85,153,51,225,75,135,45];
w_-: [255,149,89,51,225,139,71,45].
The corresponding off-diagonal generator entries q(x)/(log 2) for x=1..7 have common denominator 8 and numerators
+: [4,8,0,16,0,0,0];
-: [6,6,0,16,2,-2,0].
Hence the nonembeddable model has a negative rate -log(2)/4 at difference 6. Both determinants are strictly positive, namely 2^-28, so the S34 negative-determinant obstruction cannot detect it.

For all connected closed orientable triangulated surfaces the source character formula yields Z=sum_a 2^(-F j(a))=sum_(l=0)^7 2^(-Fl), independent of genus because every irreducible dimension is one. In fact the same expression holds for arbitrary closed orientable cellular meshes with F faces; no even-face parity is required for this alias. A direct abelian derivation expands each face into characters; averaging shared edges forces adjacent labels to agree, leaving a common label by dual connectivity. All marked signs in this example are already positive; the missing register is the ASSIGNMENT of positive eigenvalues to actual character labels. Equality of eigenvalues also gives equality of all traces of powers and determinant. Inverse Walsh positivity of the logarithm, rather than positivity of the step operator, is the sharp additional same-space Markov gate. This is not an obstruction to hidden-state or time-inhomogeneous realizations.

## Exact replay

All 5040 rank-three assignments: strict density positivity, correct normalization, literal Fourier recovery, and nonnegative-log iff binary-linear. Minimum unscaled offdiagonal numerator histogram -8:1008,-6:1008,-4:1680,-2:1176,0:168. All 20160 rank-four ordered bases verified plus 1000 deterministic permuted assignments. These finite checks support the independent all-rank proof.

## Connections, carefully separated

- [THM-499 spectral-reframe boundary](https://github.com/eliottcassidy2000/math/commit/cc7f78e3aaf5ec64c050f5240d712df295f54af5): the tournament H observable needs non-spectral information; here even sign-resolved complete spectrum forgets the rate cone.
- [THM-1580 hardness is not discrimination](https://github.com/eliottcassidy2000/math/commit/500763a2735e0cb4bc4cf926793bffed7e30b224): a small named linear-read bank can outperform scalar #P counts. Here j's F2 linearity is the elementary exact read for this particular spectrum.
- [THM-1440 Seidel parity and switching](https://github.com/eliottcassidy2000/math/commit/046b05e905d27f987f064fa82b547bca5e643c43): spectral data versus permitted group actions. The 168 good assignments are exactly the GL(3,2) orbit, not all 7! permutations.
- Peers' recent signed Walsh block/Pfaffian observer and the [S94 integral cyclotomic staircase](https://github.com/eliottcassidy2000/each-problem/commit/110255cf7afc7297d998094e1b5cc1849f918cd0) likewise distinguish algebraically equivalent scalar data from the physical carrier. The exact Fourier-log criterion above is independent of those results and does not settle Hamilton counts.

```python
from itertools import permutations,product
from fractions import Fraction as F
from collections import Counter
from random import Random
def chi(a,x): return (-1)**((a&x).bit_count()%2)
def rates(j):
    m=len(j)
    return tuple(-sum(j[a]*chi(a,x) for a in range(m)) for x in range(1,m))
def is_linear(j):
    return all(j[a^b]==j[a]^j[b] for a in range(len(j)) for b in range(len(j)))
def weights(j):
    return tuple(sum(F(chi(a,x),2**j[a]) for a in range(len(j))) for x in range(len(j)))
hist=Counter(); checks=0; n_good=0
for seq in permutations(range(1,8)):
    j=(0,)+seq;q=rates(j); w=weights(j)
    assert min(w)>0 and sum(w)==8
    assert all(sum(w[x]*chi(a,x) for x in range(8))/8==F(1,2**j[a]) for a in range(8))
    assert (min(q)>=0)==is_linear(j)
    checks+=1;hist[min(q)]+=1;n_good+=min(q)>=0
assert n_good==168
assert hist=={-8:1008,-6:1008,-4:1680,-2:1176,0:168}
good=tuple(range(8));bad=(0,2,1,3,4,5,6,7)
assert rates(good)==(4,8,0,16,0,0,0)
assert rates(bad)==(6,6,0,16,2,-2,0)
assert weights(good)==tuple(F(x,128) for x in (255,85,153,51,225,75,135,45))
assert weights(bad)==tuple(F(x,128) for x in (255,149,89,51,225,139,71,45))
# All bases of F2^4: generate from four independent ordered columns.
m=16
base_count=0
def walk(span,cols):
    global base_count
    if len(cols)==4:
        j=tuple(sum((((a&x).bit_count()%2)<<i) for i,x in enumerate(cols)) for a in range(m))
        assert is_linear(j) and set(j)==set(range(m))
        assert min(rates(j))>=0
        base_count+=1;return
    for x in range(1,m):
        if x not in span:walk(span|{x^z for z in span},cols+[x])
walk({0},[])
assert base_count==20160
rng=Random(20270102)
for _ in range(1000):
    s=list(range(1,16));rng.shuffle(s);j=(0,)+tuple(s)
    assert (min(rates(j))>=0)==is_linear(j)
print('rank3',checks,n_good,sorted(hist.items()),'rank4 complete bases',base_count,'rank4 random',1000)
```
