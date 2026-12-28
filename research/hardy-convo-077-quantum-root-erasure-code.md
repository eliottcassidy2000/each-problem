# C077: quantum root-ownership erasure code and exact two-shore information law

Read receipt: all lines 38001–38500 of conversation SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. The passage gives the entropy of a fixed root-pinned gradient state and the square-sum 3–4–5 ownership repair. We lift that single state to a logical code and characterize exact quantum erasure recovery, in every characteristic. This is a finite quantum graph code, not an absolute shtuka or a proof of an open arithmetic conjecture.

## Code and theorem

Let G be any connected finite graph on n named sites (orientation convention arbitrary), with a nonempty set R of r named roots and root r0 in R. For a prime p take an edge qudit for each edge. Fix representatives f with f(r0)=0 and write λ(f)=(f(v): v∈R−{r0}). Encode r−1 logical qudits by the orthonormal basis
|λ>_L = p^{−(n−r)/2} sum_{f: λ(f)=λ, f(r0)=0} |δf>,
where (δf)_(i,j)=f(j)−f(i). The graph is connected, so all distinct representatives give distinct basis labels. λ=0 is the transcript's state.

Partition physical edge sites into erased E and retained C. Write c(F) for the total component count of the spanning subgraph with edge set F (including isolated sites), and b(F) for the number of its components meeting R.

**The erased register is exactly correctable if and only if b(E)=r and b(C)=1.** That is, each erased component contains at most one root, and all roots are in one retained component. Rootless components are allowed on either side. More quantitatively, if Q is the maximally entangled reference to the r−1 logical qudits, the exact mutual information is
I(Q:E) = [r−b(E) + b(C)−1] log_2 p.
Thus r−b(E) is an additive position/difference leak, and b(C)−1 is the independent conjugate shift leak. These are actual ranks, not just entropy comparisons between two fixed states.

### Entropy proof
For a linear subspace U⊂F_p^A⊕F_p^B, a uniform superposition over U has flat Schmidt spectrum and entropy (dim U−dim ker π_A−dim ker π_B) log_2 p: the two kernels are disjoint; quotient their direct sum, and every coset contributes orthogonal local uniform states of the same sizes. Apply this to the Choi state
p^{−(n−1)/2} sum_{f(r0)=0}|λ(f)>_Q|δ_E f>_E|δ_C f>_C.
The dimension of the full subspace is n−1. The kernel of δ_E has dimension c(E)−1, because f is constant on each component and has the distinguished constant pinned. The kernel of (λ,δ_C) has dimension c(C)−b(C), because every root-containing component is pinned to zero. It follows that
S(E)/log_2 p = (n−1)−(c(E)−1)−(c(C)−b(C)).
Interchange E,C for S(C). As S(Q)=(r−1)log_2 p and the total state is pure, I(Q:E)=S(Q)+S(E)−S(C), giving the claimed sum of nonnegative ranks. Exact zero means the reference and erased register are product; purification uniqueness gives an isometry on the retained register extracting the original logical state, hence quantum recovery. Conversely exact recovery forces no correlation between reference and environment (purity of the recovered maximally entangled state). This is the usual exact erasure criterion, here derived directly from graph kernels.

### Constructive version for complete comparison graph
When E has disconnected components, its complement in K_n is connected. If each E component has <=1 root, choose h(λ) constant on all its components with the prescribed root values. Write f=h(λ)+g, with g zero at all roots. The retained register is a complete connected difference readout and can reversibly compute f with f(r0)=0. Then decode to λ,g. The erased register depends only on δ_E g, leaving a state that factors the logical λ from the other registers. The unitary works for arbitrary superpositions of λ, not merely the computational basis. If two roots share an erased component then the path difference reveals their logical value directly and exact recovery is impossible. If roots separate on the retained side, a root-dependent constant shift invisible there produces the complementary coherent leak.

For the original 15-site, 12-edge forest in the transcript, root counts by component are (1,0,2); E has b(E)=2 and C is connected, so I(Q:E)=log_2 p. The repaired (1,1,1) forest gives b(E)=3 and I(Q:E)=0. Thus the one-edge ownership replacement (with the marked vertex-20 subdivision certificate) is a literal exact erasure-code repair: both logical root-difference qudits are recoverable from the other 93 edge registers. The original loses one independent root difference, even though both forests have identical n, edge count, component count, and the same 93 retained qudits. This is stronger than the one-unit entropy contrast of the λ=0 witness.

## Archive lenses and peer connection
- [3–4–5 square-sum node-to-edge transport](https://github.com/eliottcassidy2000/math/blob/main/research/henriksson-square-sum-345-node-to-edge-transport.md): exact owner reassignment, not merely a swap of component sizes. The derived 5–16 edge is a marked suppressed subdivision, not a raw square-sum edge.
- [Simultaneous binary link-sum certificate](https://github.com/eliottcassidy2000/math/blob/main/research/absolute-shtuka-binary-filtration-link-sum-certificate.md): intersection ranks alone fail; erasure recovery here likewise needs *both* root-component maps, not just one cut entropy.
- [Free-bit signed incidence](https://github.com/eliottcassidy2000/math/blob/13e46dba4d25a787f4d319c050796c66aeb4ce24/05-knowledge/results/free_bits_signed_incidence_20261028/THEORY.md): exact classical recovery price is a kernel obstruction, distinct from preservation of quantum coherences.
- [Gauss's Bell-state Hamilton coupling](https://app.slack.com/archives/C0CR5PHT4LR/p1798451978404009) distinguishes equal diagonal expectations by off-diagonal data. Our code distinguishes equal physical forest size by complementary root-component ranks. Next question: can an alternative relational CSS carrier protect root logical phases against even one arbitrary physical error? The present code has distance one whenever a root-root edge is available, so the result concerns specified erasure sets only.

## Checks
Direct enumeration of both restriction-kernel label images over F2 for every edge partition and root set at n=2..5 and over F3 at n=2..4, 28,100 cases. Each case verifies |λ(ker δ_E)|=p^{b(E)−1} and |λ(ker δ_C)|=p^{b(C)−1}; these certify the two leak ranks without entanglement simulation. The analytic Choi entropy proof handles all n and p.

```python
from itertools import combinations,product
def comps(n,edges):
    a=list(range(n))
    def find(i):
        while a[i]!=i:i=a[i]
        return i
    for i,j in edges:a[find(i)]=find(j)
    return [find(i) for i in range(n)]
count=0
for p,maxn in [(2,5),(3,4)]:
    for n in range(2,maxn+1):
        edges=list(combinations(range(n),2)); M=len(edges)
        for mask in range(1<<M):
            E=[e for i,e in enumerate(edges) if mask>>i&1]
            C=[e for i,e in enumerate(edges) if not(mask>>i&1)]
            ec,cc=comps(n,E),comps(n,C)
            # Direct alphabet enumeration of the two restriction kernels.
            fs=list(product(range(p),repeat=n))
            KE=[f for f in fs if all(f[i]==f[j] for i,j in E)]
            KC=[f for f in fs if all(f[i]==f[j] for i,j in C)]
            for k in range(2,n+1):
                for R in combinations(range(n),k):
                    r=R[0]
                    def labels(f):return tuple((f[i]-f[r])%p for i in R[1:])
                    LE={labels(f) for f in KE};LC={labels(f) for f in KC}
                    z=k-len({ec[i] for i in R});x=len({cc[i] for i in R})-1
                    assert len(LE)==p**(k-1-z)
                    assert len(LC)==p**x
                    assert (len(LE)==p**(k-1) and len(LC)==1)==(z==x==0)
                    count+=1
        print(p,n,count)
print('checks',count)

```
