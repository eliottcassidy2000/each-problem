# Full permutation character of labelled tournament curls

Weil chronological lap 219/5415, index4864 Oct23 S36. [Original labelled curl logarithm](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session36_information_curl_contexts_20261023/root/CURL_CONNECTED_GRAPH_ENUMERATION.md): a labelled signed curl is the cyclically ordered SCC list including internal tournaments, so its cardinality equals connected labelled graphs, but not equivariantly. This extends cardinality to the exact fixed-point character for EVERY permutation; it identifies precisely which relabelling cycles obstruct a fixed curl.

## Theorem

Let σ act on n labels with cycle lengths L=(l₁,…,l_c) (cycles individually named), g=gcd(L). For a list Q of *odd* positive lengths, define for a subset I of its cycle indices
    T_Q(I)=2^[Σ_(i∈I)(q_i−1)/2 + Σ_(i<j in I) gcd(q_i,q_j)], T_Q(∅)=1.
Define C_Q(∅)=0 and, for I≠∅ and any i₀∈I,
    C_Q(I)=T_Q(I)−Σ_(J proper subset I, i₀∈J) C_Q(J) T_Q(I\J).
Write C(Q)=C_Q(all indices). This is a finite exact integer recurrence. Then
    Fix_curl(σ)=Σ_(d|g, every l_i/d odd) φ(d) d^(c−1) C(L/d).
In particular a labelled signed curl fixed by σ exists **if and only if all its vertex cycles have the same 2-adic valuation**. This includes odd-order permutations and fixed-point-free involutions, excludes every transposition with an additional fixed vertex, and excludes mixed lengths 2 and4 even if all labels move.

For a uniform power-of-two cycle type L=(2^a)^c, this is φ(2^a)2^[a(c−1)] c_c, where c_c is the connected-labelled-simple-graph count on c vertices. In particular an involution of type 2^c has exactly 2^(c−1)c_c invariant curls. For an n-cycle it simplifies to Σ_(d|n,n/d odd) φ(d)2^[(n/d−1)/2].

## Proof

An invariant tournament on an odd-cycle permutation π has one free orientation bit for each orbit of unordered vertex pairs. No orbit can reverse its endpoints, since π has odd order. Within a vertex cycle q there are (q−1)/2 pair orbits (cyclic separations up to sign); between cycles lengths q,r there are gcd(q,r) pair orbits. This proves T_Q(I). Conversely if a permutation has a cycle of even length 2k, its kth power reverses the antipodal vertex pair, so no tournament can be invariant.

Let S_Q(I) count π-invariant strong tournaments supported on the entire indicated cycle index set. All SCC blocks of an invariant tournament are individually π-invariant (automorphism preserves their linear order), so each consists of a union of named π cycles. In the commutative square-zero polynomial algebra in variables z_i, put T=Σ_I T_Q(I)z_I and S=Σ_nonempty_I S_Q(I)z_I. Ordered SCC decomposition yields T=(1−S)^−1. The logarithm log T=Σ_k S^k/k counts circular SCC words with π fixing each block, as disjoint nonempty labelled blocks make the rotations free. Its coefficient is C_Q(I). Differentiating with respect to the distinguished index, or extracting the formal squarefree coefficient of z_i∂_i log T times T=z_i∂_i T before the square-zero reduction, gives the displayed recurrence. All terms are exact and nonnegative because of the circular word interpretation.

Now take any curl fixed by σ. In its cyclic list of k SCCs, σ induces a rotation by j. Let d=k/gcd(k,j), s=k/d. For any vertex cycle, its traversal follows one of the s orbits of block positions of length d, so d divides its length. On each representative block, σ^d acts on the internal strong tournament; its induced vertex cycles have lengths l_i/d, necessarily odd. Therefore the valuation condition is necessary. Conversely for each such d|g, we count all the possibilities.

Choose a starting gap (k choices for an actual curl); the positions are now numbered in order. There are φ(d) rotations of order d on these k positions. For a particular rotation there are s distinct position orbits. Assign each named σ-cycle to one position orbit, surjectively to ensure every block nonempty. For each cycle, choose the position of its smallest label in that orbit (d choices). This determines the full assignment of labels along its σ-cycle uniquely. Thus d^c phase choices, independent of assignment of cycles to position orbits. Choose one internal strong tournament on a representative block in each orbit, invariant under σ^d; the rest are forced by σ. The count for the assignment is the product of S_{L/d} on its s nonempty subsets. Every original list is counted once at each initial gap, so divide by k=ds. Summing over s≥1 yields φ(d)d^(c−1) times the coefficient Σ_s S^s/s = C(L/d). Summing over rotation orders proves the formula.

If the 2-adic valuations all agree at a, choose d=2^a: the quotient lengths are all odd and any invariant tournament on them provides a stationary circular SCC word. Thus C>0, proving the exact criterion. No equivariant bijection with connected simple graphs is implied. In fact their complete graph is fixed by mixed-valuation permutations for which curls have zero fixed points.

## Finite exact replay

Enumerate literal signed triangle curls on every labelled tournament through n=6, inverse-free (checking σ or σ⁻¹ has same fixed set). Evaluate one permutation per partition of n. 299,045 distinct-curl/type checks, all pass. Small fixed counts:
n3: (3)=4,(2,1)=0,(1³)=4.
n4: (4)=2,(3,1)=2,(2²)=2,(2,1²)=0,(1⁴)=38.
n5: (5)=8,(3,1²)=8,(4,1),(3,2),(2²,1),(2,1³) all0, (1⁵)=728.
n6: (6)=4,(5,1)=4,(3²)=34,(3,1³)=76,(2³)=16,(1⁶)=26704, every remaining partition mixed-valuation and zero.

```python
from math import gcd
from itertools import combinations
def parts(n,M=None):
    if not n: yield (); return
    for j in range(min(n,n if M is None else M),0,-1):
        for p in parts(n-j,j): yield (j,)+p
def phi(d): return sum(gcd(d,j)==1 for j in range(1,d+1))
def C(L):
    c=len(L); T=[0]*(1<<c); T[0]=1; A=[0]*(1<<c)
    for I in range(1,1<<c):
        q=[l for j,l in enumerate(L) if I>>j&1]
        T[I]=2**(sum((l-1)//2 for l in q)+sum(gcd(a,b) for a,b in combinations(q,2)))
        A[I]=T[I]; u=I&-I; J=(I-1)&I
        while J:
            if J&u: A[I]-=A[J]*T[I^J]
            J=(J-1)&I
    return A[-1]
def F(L):
    g=0
    for l in L: g=gcd(g,l)
    return sum(phi(d)*d**(len(L)-1)*C([l//d for l in L])
               for d in range(1,g+1) if g%d==0 and all((l//d)%2 for l in L))
checks=0
for n in range(1,7):
    edges=list(combinations(range(n),2)); idx={e:i for i,e in enumerate(edges)}
    triples=list(combinations(range(n),3)); orig=list(range(n))
    def s(m,i,j):
        if i>j: return -s(m,j,i)
        return 2*((m>>idx[i,j])&1)-1
    def key(m,P):
        return tuple(s(m,P[i],P[j])+s(m,P[j],P[k])+s(m,P[k],P[i]) for i,j,k in triples)
    bank={}
    for m in range(1<<len(edges)): bank.setdefault(key(m,orig),m)
    for L in parts(n):
        P=[]; a=0
        for l in L:
            P.extend(a+(i+1)%l for i in range(l)); a+=l
        direct=sum(key(m,P)==k for k,m in bank.items())
        checks+=len(bank)
        assert direct==F(L),(L,direct,F(L))
assert checks==299045
```
Related archive lenses S36 metric curl quotient, S36 ordered SCC cocenter, S34 sign-twist Reynolds channels. The precise common binary valuation is analogous to Fermat's common-sign local power clock and Germain's named parity matching obstruction, but is proved here for actual permutations of signed curls. It also sharpens the gap between full path-homology deletion profiles and a scalar connected-class inventory. No claim of efficient static A000568 enumeration; evaluating the recurrence may be exponential in the number of vertex cycles.
