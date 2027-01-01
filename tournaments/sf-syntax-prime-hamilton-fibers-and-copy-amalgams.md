# Self-reading SF syntax in a single Hamilton fiber, including prime fibers

Read [the SF basis source](https://github.com/sigilante/lean-ski/blob/50991e3471c2e2fd62d36d78ab4135fc3a255b3e/Ski/SFBasis.lean#L65-L122), its [size-two uniqueness theorem](https://github.com/sigilante/lean-ski/blob/50991e3471c2e2fd62d36d78ab4135fc3a255b3e/Ski/SFBasis.lean#L359-L383), [Glazer's definition](https://github.com/elliotglazer/coin-flips/blob/4bc54d807bc8760a9c54e8f856afce2ad10ad044/borel-prognostics.tex#L76-L105) and the separate [Mghirbi–Douglas preprint, Theorem A and §1.2](https://arxiv.org/html/2612.50377v1#S1). This is a mathematical encoding and an explicit graph-of-groups calculation, not a Lean rerun. The theorem concerns raw terms; arbitrary redexes do not acquire an SF factorization rule.

## 1. Every shape, not just every assignment to a fixed tree

Let B be a fixed strong tournament of order h>1. Read a bit string as the ordered join of strongly connected components, 0 for a singleton and 1 for B. Every arc between blocks goes from earlier to later. Use the two-bit alphabet

    application = 00,    S = 01,    F = 10.

Write a term in preorder. Thus the tournament constructor on raw codes is simply two leading singletons followed by the two child tournaments, all in ordered join. One may append j≥0 trailing singletons after the whole code. Each subterm is a consecutive interval of components, hence an actual module. Decode by reading the unique total order of SCCs, grouping tokens in pairs, with a pending-slot counter initially one: 00 raises it by one, either atom lowers it by one. Stop on reaching zero. The first complete parse after an application token extracts the exact left child and the next extracts the right. No vertex names are necessary. In fact raw sorted scores suffice: the partial sums attaining the Landau equality in increasing score order give exactly the ends of suffix unions of SCCs, since equality means no outgoing edge from that set.

For m leaves there are D_m=2^m Catalan(m−1) nonisomorphic raw boards on (h+3)m−2+j vertices. The generator X=S F has word 000110. On these codes one can implement SF reductions by peeling the prescribed subterms, copying, erasing and rejoining. In particular writing A=X X and C=A X the source's (A C) C uses eight X copies, not two, and reaches F in seven rewrites. A recovered F may split the factorable X by F X F (F F) → (F F) S F → S. A structural parser can inspect raw syntax more widely; for simulating SF we permit the compound rule only on the source's factorable cases. This is a variable-size rewrite system, not a claim about spontaneous graph dynamics or single-edge flips.

## 2. The full named Hamilton deck is blind

For every term on m leaves assign the same named sets to the m copies of B in their occurrence order and the same remaining labels to the singletons in their occurrence order. **All** named induced subboards of all D_m terms have the same path-cover polynomial, comparing the same label set in each board. Indeed, let P_T(k) count k ordered path slots covering the board, with empty slots allowed. Under ordered join, each slot is the concatenation of its restrictions to the blocks, reversibly, so these polynomials multiply. On restriction each factor depends only on its retained labels, not its position. On the full board U,

    P_U(k)=k^(3m−2+j) P_B(k)^m,     H(U)=P_U(1)=H(B)^m.

By the [maximal-run compression](https://github.com/eliottcassidy2000/math/blob/463f18a5c9346960362fe8d484624eee8b7bb0d8/research/chan-pak-vacancy-polynomial-module-congruence-backedge-cone.md), equality persists in every uniform module context: contracting the internal runs gives a skeleton independent of the internal paths. This also applies on named restrictions in such contexts. It is stronger than equality of just the spanning count. It is not blindness under [nonuniform padding that sees individual arcs](https://github.com/eliottcassidy2000/each-problem/commit/27520e3085667d072bf538af7a73c756938bd13b).

Wrap U by two new vertices a,b with U→a→b→U. This is strong. The three blocks are exactly the maximal proper modules: an outside vertex of the third block separates any two blocks touched by a proposed module, forcing the third block inside, then all blocks. U is the unique nonsingleton maximal block, so the parser survives. A Hamilton path either has the consecutive pair ab, splitting U into two possibly empty ordered slots, or is b followed by a spanning path of U followed by a. Therefore

    H(strong)=H(B)^m + 2^(3m−2+j) P_B(2)^m,     n=(h+3)m+j.

All named induced path-cover polynomials still tie, including with the new vertices present or absent. Thus any additional exact binary transcript distinguishing the terms needs at least ceil(log₂ D_m)=3m−(3/2)log₂ m+O(1) bits in the worst case.

## 3. Rigid blocks reach prime Hamilton fibers

For the cyclic triangle B, H(B)=3 and P_B(2)=12. For a more arithmetically useful block take the four-site transitive order 0→1→2→3 with the long arc 0→3 reversed, other edges forward. It is strong and rigid: its two score pairs cannot be swapped internally. Directly H(B)=5 and P_B(2)=2·5+2·(3+3+1+1)+6=32 (split off zero, one or two sites). The strong code therefore realizes the entire positive family

    H = 5^m + 2^(8m−2+j),     n=7m+j.

The following rows are explicit, not a heuristic on primes:

| m | j | n | H | distinct strong codes |
|---:|---:|---:|---:|---:|
| 1 | 1 | 8 | 133 = 7·19 | 2 |
| 2 | 6 | 20 | 1048601, prime | 4 |
| 3 | 1 | 22 | 8388733, prime | 16 |
| 4 | 6 | 34 | 68719477361, prime | 80 |

In particular, even the distinction between the unique two-leaf complete basis S F and the incomplete F S is hidden inside a single **prime** Hamilton fiber. This resolves neither prime family of the [Chan–Pak atom reduction](https://github.com/eliottcassidy2000/each-problem/commit/446aa8cdcfd52510158322c1d48715abac7bda5a). The displayed parametrization itself has only O((log X)²) values up to X.

Rigidity here is necessary, not a cosmetic choice. In **any** tournament, automorphisms act freely on Hamilton paths, so their order divides H. If H=p is prime ≥5 and there is a nonidentity automorphism, one has order p. On a p-site orbit the induced tournament is circulant; each of its (p−1)/2 steps generates a Hamilton cycle and contributes p paths, all different. Induced counts cannot exceed the whole count: insert each new vertex at the beginning, end or a consecutive orientation transition, choosing deterministically; deletion recovers the old path. Thus p≥p(p−1)/2, impossible. Similarly H=7p with p>15 allows no order-p automorphism and has automorphism order dividing 7. In particular any surviving internal C₃ rotation blocks both large prime targets and 7p targets with p≠3.

## 4. A literal P5 distinction in the S rule

Compare S u v z → (u z)(v z) with an operation using two independent inputs z,z′. Fix u,v, and give z full support on the D_m raw m-leaf terms. Read the two argument intervals on disjoint fixed vertex sets of the output, using their induced orientations. Such sets are fixed in advance since both intervals have known size and labels can be allocated to syntactic occurrences. The parser recovers each argument. The joint possibility matrix for the two outputs is the D_m by D_m identity under copying, versus all ones for independent draws. Its real rank and minimum number of all-positive covering rectangles are respectively D_m versus one. The indicator of equality of terms therefore needs D_m states in any linear factorization, even when the *joint law of every named Hamilton card* is identical under both mechanisms. Use matching label conventions within the argument intervals in both experiments.

This can be phrased on Glazer's actual bit space by reading the two output blocks from disjoint even/odd coordinate banks (push forward the ordinary probability to the coded edge bits, filling unused coordinates with independent coins). Prescribing two distinct terms then gives two nonnull events with null intersection in the copied-output law. This violates weak independence on that output; it is **not** a counterexample to Glazer's representation result. The code is not invariant under arbitrary coordinate permutations. On the original input tape those purportedly disjoint output events read the *same* input, so there is no P5 paradox. For uniform terms a blind independent splice is valid with probability exactly 1/D_m.

## 5. The graph-of-groups link is an actual computation

Use the triangular B for this part. Its raw code automorphism group is C₃^m, freely and transitively acting on the 3^m spanning paths (one independent rotation per leaf). Build the graph of groups attached to the two output children of S, **marking** the copied argument. If u,v have i,j leaves, use vertex groups A=C₃^(i+m), D=C₃^(j+m) and edge group C=C₃^m embedded as the argument rotations on both sides. Form Γ=A *_C D. This records the chosen identification, not a subgroup asserted to act faithfully on the finite board. Here Γ is C times the free product of the two complementary rotation groups, hence infinite.

Write e_K for averaging over finite K. In the group von Neumann algebra the matrix

    L = (1−e_C) + e_A + e_D

is positive, with kernel dimension

    1/|C| − 1/|A| − 1/|D| = 3^(−m)(1−3^(−i)−3^(−j)).

Indeed e_A,e_D have ranges in the e_C range, with zero intersection since a square-summable Γ-invariant function on the infinite group vanishes. Their closed sum has dimension the sum of their traces, by the projection dimension identity. Take the orthogonal complement inside the e_C range. Thus a single rational group-ring operator measures the shared argument size given i,j. If the two arguments are unshared, replacing C by the trivial group changes the kernel dimension by 1−3^(−m), while neither child's Hamilton count moves. This is a comparison of two specified gluings, not a way to infer the prior gluing from the two marginal boards.

Every finite subgroup fixes a vertex of the Bass–Serre tree, so d(Γ)=3^(m+max(i,j)). The dimension is in d(Γ)^(−1)ℤ as in [Theorem A](https://arxiv.org/html/2612.50377v1#S1). Its direct computation does not require that theorem. The visible Hamilton scalar, the identity relation on syntax, and the group-ring trace are three different reads of the same copy operation.

## Reproduction

Enumerating all coded words through eight leaves gives 2,4,16,80,448,2688,16896,109824 distinct strings. A direct Hamilton subset recursion on the four two-leaf triangle-block codes gives 9 before wrapping and 2313 after. The prime rows need only small trial division. Python verification for the rigid block and table:

```python
from itertools import permutations
from math import isqrt,comb
def H(S):
    return sum(all((i<j) != ({i,j}=={0,3}) for i,j in zip(p,p[1:]))
               for p in permutations(S))
V=set(range(4))
assert H(V)==5
assert sum(H(S)*H(V-S) for S in (set(i for i in V if k>>i&1) for k in range(16)))==32
for m,j,p in [(1,1,19),(2,6,1048601),(3,1,8388733),(4,6,68719477361)]:
    assert 5**m + 2**(8*m-2+j) == (7 if m==1 else 1)*p
    assert all(p%k for k in range(2,isqrt(p)+1))
    print(7*m+j,2**m*comb(2*m-2,m-1)//m)
```
