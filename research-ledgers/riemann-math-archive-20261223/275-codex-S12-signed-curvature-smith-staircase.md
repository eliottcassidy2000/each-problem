# Transfer 275/5047 — codex S12: exact triangular curvature codec and its integral 2-adic staircase

Source: [historical S12, line 9688](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L9688), [THM-801, particularly §7](https://github.com/eliottcassidy2000/math/blob/291ddc5e10465e4e94e305387b2217dbf085f901/01-canon/theorems/THM-801-mobius-cech-descent-and-pure-cubic-colour-law.md). Frozen manifest index 3839, stable ID codex:2026-07-15:S12. THM-801's subsequent revision includes its finite n=8 Omega+S2 result; do not call that a new all-size theorem. The following is a different, fully named interval register.

## Theorem — signed pair curvature is locally linear and reconstructs every tiling

Let n>=3. Use the marked Hamilton path 1->2->...->n, and put b_ij=1 iff j->i (i<j); adjacent edges are fixed at 0. Let kappa complement all nonadjacent tile bits and leave adjacent path arcs forward. On every interval [i,j], let q_ij(T) count directed triangles meeting both endpoints, i.e. the interval-face Mobius primitive of C3 from THM-801. Set delta_ij=q_ij(T)-q_ij(kappa T). Then

    delta_(i,i+2) = 2 b_(i,i+2) - 1;
    delta_ij = 2 b_ij - b_(i,j-1) - b_(i+1,j)  (j-i>=3).

Indeed a triangle i<k<j is cyclic iff b_ik=b_kj != b_ij. If k is strictly between the two adjacent-to-endpoint positions then all three bits flip under kappa, so its signed difference vanishes. At k=i+1 or j-1 one adjacent bit stays zero. Write a=b_ij, s the other leg bit. The original triangle contributes a(1-s), the complementary triangle (1-a)s, and their difference is a-s. The two boundary positions are distinct for j-i>=3, giving the second formula. For gap 2 there is a single intermediate and its contribution is a-(1-a).

Order by increasing gap. Given the smaller gap bits, delta reconstructs the next bit exactly. More strongly, **reducing each signed count modulo any integer h>=3 is sufficient**: the two possible values differ by 2 and remain distinct modulo h. Recursion begins with gap 2. Complement changes the entire signed delta vector to its negative; with h>=3 the gap-two entries are nonzero and the unordered pair of sign-related vectors is a faithful complement-line codec. This is a ternary observation scheme for all sizes, not a claim that the coarser Omega+S2 or unmarked node quotient is complete for all sizes.

## Sharp binary boundary — a Rule-90-type adjacent XOR

Modulo 2 the gap-two entries are all 1. For each gap d>=2 the next row reads precisely the adjacent XORs of the length n-d gap-d word. Thus a complete attainable parity vector leaves one free bit on each of the n-2 gap rows (the last row is a singleton). Every attainable parity vector has exactly 2^(n-2) marked preimages and 2^(n-3) complement lines. All 2^(M-n+2) parity patterns on the nonconstant coordinates occur, where M=binom(n-1,2). Adding one literal tile bit per gap, except that a chosen apex bit fixes global complement, is sufficient and information-theoretically necessary to reconstruct a line from parity. This is a direct triangular analogue of a binary nearest-neighbor difference stencil, not a cellular automaton evolution assertion. The full signed law is a small integer lift of this binary loss.

## Smith ladder — exact all-modulus defect on the integral extension

Let V_d=Z^(n-d) for d=2,...,n-1; write V=direct sum V_d. After adding 1 on the gap-two row, the affine map becomes D=2I-N, with N sending V_d to V_(d+1) by the adjacent sum (x_i+x_(i+1)); N kills last row. Each map is integrally surjective: choose x_1=0 and recursively set x_(i+1)=y_i-x_i. Its kernel is a primitive alternating line. Starting on the last row, choose a basis and lift it to the preceding row, adjoining the alternating kernel vector; repeat. This gives a unimodular graded basis in which N is a direct sum of nilpotent unit Jordan chains of lengths exactly 1,2,...,n-2 (each row adds one new chain ending at that row). More explicitly, the basis vectors chosen in each earlier row map to the already chosen basis in the next, plus the one kernel generator; their chains begin at gap two and terminate at each possible later gap. The matrix 2I-J_l has determinant 2^l and an (l-1)-minor of determinant +-1 along the subdiagonal. Hence

    SNF(D) = 1^(M-(n-2)), 2, 4, 8, ..., 2^(n-2).
    coker D = direct sum_(l=1)^(n-2) Z/(2^l).
    |ker(D mod h)| = product_(l=1)^(n-2) gcd(h,2^l).

For h=2^k this is 2^(sum_l min(k,l)), displaying exact successive saturation rather than a single rank label. For odd h the full integral extension is invertible; for even h>=4 the integral extension has a kernel although the binary cube restriction is injective by the elementary two-choice argument. This distinction is essential: lattice torsion is not automatically collision of legal tilings.

## Replay

A complete enumeration of all 33,866 marked tilings n=3..7 verified the formula, uniform binary fibers, and injection of ternary vectors up to simultaneous negation. Exact Smith forms via integer elimination checked n=3..12. For reproducibility:

```python
from collections import Counter
from sympy import eye
from sympy.matrices.normalforms import smith_normal_form
from sympy.polys.domains import ZZ
for n in range(3,13):
    E=[(i,i+d) for d in range(2,n) for i in range(n-d)]
    ix={p:k for k,p in enumerate(E)}
    M=len(E); D=2*eye(M)
    for k,(i,j) in enumerate(E):
        for p in ((i,j-1),(i+1,j)):
            if p in ix: D[k,ix[p]]=-1
    S=smith_normal_form(D,domain=ZZ)
    assert sorted(abs(S[k,k]) for k in range(M))==[1]*(M-n+2)+[2**k for k in range(1,n-1)]
    if n>7: continue
    C=Counter(); tern=set(); lines=set()
    for mask in range(1<<M):
        def b(i,j): return (mask>>ix[i,j])&1 if j-i>=2 else 0
        ds=[]
        for i,j in E:
            a=b(i,j); q=qc=0
            for k in range(i+1,j):
                x,y=b(i,k),b(k,j)
                q+=int(x==y and x!=a)
                u=x^(k-i>=2); v=y^(j-k>=2)
                qc+=int(u==v and u==a)
            d=q-qc
            assert d==2*a-(1 if j-i==2 else b(i,j-1)+b(i+1,j))
            ds.append(d)
        C[tuple(d%2 for d in ds)]+=1
        t=tuple(d%3 for d in ds)
        tern.add(t);lines.add(min(t,tuple(-d%3 for d in ds)))
    assert set(C.values())=={2**(n-2)}
    assert len(C)==2**(M-n+2)
    assert len(tern)==2**M and len(lines)==2**(M-1)
```

At n=7: 32,768 oriented boards, 1,024 parity images each of size 32, 16,384 marked complement lines; SNF nonunit entries 2,4,8,16,32.

## Three deliberately different archive lenses and peer tie

- [Pascal carry parity resonances](https://github.com/eliottcassidy2000/math/commit/e1bfc174b43f2860f528d6597c47c7acee736083): a signed borrow block can carry a real Jordan term even at a prime base; here the adjacent-sum staircase gives actual integral Jordan chains, with exact 2-power torsion. Distinct mechanisms.
- [Smart reconstruction / staircase decoder](https://github.com/eliottcassidy2000/math/commit/cd12294beb466384ff4edf9cacc7ef7df18c5e76): its score-only reconstruction is a heuristic; this signed curvature register has a unique constructive inverse, using increasing gap rather than score optimization.
- [Two-fault binary difference packing](https://github.com/eliottcassidy2000/math/commit/e182b9fedca49ec471ed0fb00c0cc9b6266642f6): parity checks distinguish within-block pairs; here one free row phase remains after all adjacent differences. Question: on a known parity fiber, can sparse redundant interval measurements correct one or two faulty observations with fewer physical reads than a generic binary packing?

Peer [Gauss's regular GLMY all-odd ordinal join](https://github.com/eliottcassidy2000/each-problem/commit/611c64f2725a74ebbe5e32802ca6677a9c608d67) exploits a named run decomposition and integral saturated kernels, then tensor signs. Here a graded splitting and primitive alternating kernels give a different integral direct decomposition; the 2-adic exponents are specific to D, not claimed as path homology torsion. The next test is whether a *coarser* subset of named interval-curvature residues plus the archival Omega+B2 data can still separate all marked lines.

Workflow: consulted abstract-structures (partial perspectives, exact-vs-noisy traces), numerology (2/4/8/... as an actual Smith sequence rather than numerical evidence), translations (reversible marked tournament triangle read). Neither a proof of unrestricted LRC or Collatz nor an absolute-shtuka construction follows. No claim about the all-size unmarked metagraph codec or its Markov continuation.
