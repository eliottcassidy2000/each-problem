# Fano line-switch clock: perfect correction, but a named exit carries memory

**Transfer 1171**. Historical S206: [Fano/QR7 optimum](https://github.com/eliottcassidy2000/math/commit/1d2c2d156d7741b9ec5744019985a04770e03c1e). The prior project already has the Fano/Hamming affine code; the new result is its exact random first-return and named exit law. No extension of the all-order Hamilton extremal conjecture is claimed.

Use vertices 1,...,7 as nonzero vectors of F2^3. In order, the lines are 123,145,167,246,257,347,356. A binary mask reverses the ascending cyclic orientation on exactly its named lines. Every mask gives a regular tournament, because each vertex lies on three lines and wins one arc on each. Distinct lines partition all unordered pairs.

The signed basis gauge is the image G of the point-line incidence map F2^7 -> F2^7; it has dimension four. Direct finite replay gives H=189 exactly on the affine coset 8+G (binary XOR with decimal mask 8), and H=171 elsewhere among the 128 orientations. For clarity, the sixteen decimal masks at 189 are
8,15,17,22,34,37,59,60,67,68,90,93,105,110,112,119.
The three independent syndrome checks may use masks 30,45,75 (their XOR span is 0,30,45,51,75,85,102,120). Each column of this 3-by-7 matrix is a distinct nonzero word. Thus every suboptimal orientation has exactly one physical line reversal to the optimum within this Fano family. These are line flips of three arcs, not single-arc metagraph edges.

## Fresh theorem: the first-hit clock and its exit mark

Choose a uniformly random line independently at every discrete step. For mask x let s be the syndrome of x XOR 8. A step adds one of the seven nonzero binary triples, each once. The syndrome graph is exactly K8 without loops, regardless of the gauge state. Its transition P=(J-I)/7 has nonconstant eigenvalue -1/7. In particular, from a good initial mask, probability of the good coset at step k is (1+7(-1/7)^k)/8. Under independent Bernoulli(p) flips of all seven named lines instead, that probability is (1+7(1-2p)^4)/8 since every nontrivial dual word has weight four. The affine orientation's H is 171+18 times the good indicator. On the stationary uniform cube the variance is 567/16 and the lag-k covariance is (567/16)(-1/7)^k.

Start at any nonzero syndrome s. Let T be the first step hitting zero and J_exit the nonzero syndrome column of the physical line used for that hit. The seven live states have substochastic transition Q=(J_7-I_7)/7. Thus P(T=k)=(6/7)^(k-1)/7 and E T=7. Keeping the exit label changes the law:
 
    P(T=k,J_exit=j)=(Q^(k-1))_(s,j)/7
    P(J_exit=j | T=k)=1/7 + (-1/6)^(k-1)*(1[j=s]-1/7)
    P(J_exit=s)=1/4, P(J_exit=j)=1/8 (j != s).

Proof: diagonalize Q into the constant and perpendicular subspaces (eigenvalues 6/7 and -1/7), and sum the convergent geometric series; equivalently (I-Q)^(-1)=(7/8)(I+J_7). Starting good, the first positive return has expectation 8. At a given exit time the label distribution differs from uniform by exactly (6/7)*6^{-(k-1)} in total variation. A random walk that records only H retains the whole first-hit time distribution but loses the named optimal-repair line. In contrast the three syndrome bits determine both. Uniform physical parity is not mixed by seven-cube walk at each fixed time; the eight-state quotient has no such parity obstruction.

## Replay (standalone Python)
```python
from collections import Counter
L=[(i,j,i^j) for i in range(1,8) for j in range(i+1,8) if i^j>j]
def H(m):
    a=[[0]*8 for _ in range(8)]
    for r,(i,j,k) in enumerate(L):
        if m>>r&1: j,k=k,j
        a[i][j]=a[j][k]=a[k][i]=1
    D=[[0]*8 for _ in range(128)]
    for i in range(1,8): D[1<<(i-1)][i]=1
    for S in range(1,128):
        for i in range(1,8):
            for j in range(1,8):
                if a[i][j] and not (S>>(j-1)&1):
                    D[S|1<<(j-1)][j]+=D[S][i]
    return sum(D[127])
G=set()
for v in range(128):
    G.add(sum((sum(v>>(i-1)&1 for i in line)%2)<<r
              for r,line in enumerate(L)))
assert len(G)==16
assert {m for m in range(128) if H(m)==189}=={8^g for g in G}
assert Counter(H(m) for m in range(128))=={171:112,189:16}
dual=[x for x in range(128) if all((x&g).bit_count()%2==0 for g in G)]
assert {x.bit_count() for x in dual}=={0,4}
assert sorted(sum(((x>>i)&1)<<j for j,x in enumerate([30,45,75]))
              for i in range(7))==list(range(1,8))
```

## Archive and peer crosswalk

- [Absolute LRC core-band cap](https://github.com/eliottcassidy2000/math/commit/9071432b353cc1a2dc6e34fa556aaa37eea859d3): first isolate a uniformly finite residual; here seven live states give an exact resolvent instead of an unbounded search.
- [Transitive permutohedron](https://github.com/eliottcassidy2000/math/commit/b7a9b47d0b006c53bce4d1faf523bccc3d9cc423): physically neutral moves need a named chart; the Fano line-switch graph is instead a cube whose syndrome quotient is a complete graph, and whose optimum has no neutral line reversal.
- [Rapidity integrality criterion](https://github.com/eliottcassidy2000/math/commit/b35159640a26e0f4f51289ec195f1ade2d215a94): an operation closes on a discrete subset iff its residual vanishes; here three additive binary checks express exactly the residual, not a scalar height.
- Littlewood's [first-hit transducer and hidden RAW start](https://github.com/eliottcassidy2000/each-problem/commit/169c9763f4856265b77b295dcf6c1f37aaaab0d0) distinguishes return range from its named address. Here the scalar hit clock is exact, while the selected repair line is hidden; its entire conditional bias is calculable. The abstract-structures Golay affine-centroids card motivates retaining the full syndrome rather than just an error count.

The finite first-hit analogy is not a Gilbreath descent estimate on actual primes. It isolates a repair-clock phenomenon: even a perfect one-step correction scheme does not imply that random exploration retains its correcting address.
