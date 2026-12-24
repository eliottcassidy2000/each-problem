# S180 — All-order small-count strong extension normal form

Status: proved all-order structural theorem, exact complete birth-only classification of the archived marked source, and checked one-reversal/one-birth supplement. Does not rule out a changing suffix using reversals or nonuniform attachments, nor settle Chan–Pak.

## 1. A threshold that turns arbitrary strength into sequential strength

For a tournament A define P_A(2)=Σ_{U⊆V}H(A[U])H(A[V\U]), with H(empty)=1. By existence of Hamilton paths on every induced subtournament, P_A(2)≥2^|A|.

**Strong extension normal-form theorem.** Suppose A is strong and T is a strong induced extension of A with H(T)<H(A)+P_A(2). Then all added vertices can be ordered so that every intermediate induced tournament is strong *provided H(T)<H(B)+P_B(2) for every strong intermediate B*. A sufficient uniform hypothesis is H(T)<H(A)+2^|A|. Under that hypothesis, strength-preserving single births exhaust the entire extension family, without any bound on the number of added vertices assumed.

Proof: H is monotone under induced tournament extension, by inserting a new vertex in a Hamilton path, choosing a deterministic legal position; deleting that new vertex recovers the source. At any strong intermediate B≠T, if an exterior vertex has both an in- and out-neighbor in B, adjoining it preserves strength. Otherwise each exterior vertex either dominates all of B (shore S) or is dominated by all of B (shore D). If either shore is empty T is not strong. If no edge D→S then S dominates B and D, again contrary to strongness. Hence some d∈D,s∈S satisfy d→s. The induced tournament on B,d,s is the cyclic substitution B→d→s→B. Its Hamilton paths consist of three possible orders of the contiguous blocks (3H(B)), or two nonempty B-runs separated by d,s in that order (P_B(2)−2H(B)); no other run pattern is possible. Thus H(T)≥H(B)+P_B(2), contradicting the hypothesis. There always exists a mixed exterior vertex; choose it and repeat until T is exhausted. Under the uniform sufficient hypothesis H(B)≥H(A) and P_B(2)≥2^|B|≥2^|A|. □

This is not compression of all strength-preserving graphs: it is a normalization for low-H strong induced extensions. In particular, a source/sink intermediate cannot hide an alternative construction at these heights.

## 2. Exact cut compiler, and a marked birth read

The previously proved [THM-4128 cut identity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4128-johnson-slice-support-envelope-and-exposure-centrality-criterion.md) provides the needed exact monotone budget. For the new vertex x, let I be old vertices beating x, O its complement. Let E_i,S_i count Hamilton paths ending/starting at i, J_ij ordered two-nonempty-slot covers with first ending i, second starting j. Then

    H'=Σ_{i∈I} E_i + Σ_{j∈O} S_j + Σ_{i∈I,j∈O} J_ij
       =H+Σ_{i∈I,j∈O,j→i}(J_ij+J_ji).

The second identity follows by balancing good path gaps using E_i−S_i. Thus a single complete pair matrix evaluates every birth cut in O(n2^n) arithmetic by Gray changes. The first is an independent path partition check. For each vertex i define F_i=E_i(T,2), marked first end, other slot possibly empty. In particular a birth's new mark has the simple exact linear law

    F_x(T+x)=H(T)+Σ_{i∈I} F_i(T).

Proof: if the first slot is the singleton x, the other is an arbitrary Hamilton path on T. Otherwise remove final x from the first slot, retaining its predecessor i∈I and the untouched second slot. The bijection proves the formula. In contrast, for a fixed old mark w, use a virtual extra root r beaten only by w. Then

    F_w(T+x) = H(T+x+r) − H(T+x) + S_w(T+x).

Indeed paths in T+x+r that start at r contribute H(T+x)−S_w(T+x); all other paths split uniquely at r and have preceding vertex w. To compare cuts for x, first adjoin r to T and put r in the in-neighbor shore of x. Both birth count terms are quadratic in the cut bits; S_w(T+x) is quadratic by the same path split with first old path constrained to start w. Hence the entire marked old-port field has degree≤2, recoverable from its empty/singleton/pair evaluations. This is an exact all-cut transfer, not a scalar substitution for arbitrary future rewrites.

## 3. The actual170807 source: all-size induced extension closed

The archived source is the fourteen-vertex suffix of the initial170807 state. Recover it by reversing the two internal edits in the [512423 candidate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session180_170807_returns_20261104/returns/candidate.json). In this order,

    names = [1,2,4,6,7,8,14,21,22,31,32,33,40,54]
    rows  = [11134,632,2682,112,512,80,528,9087,126,296,13311,10234,11263,894].

Rows are out-neighbor bitmasks. Direct subset DP gives H=2195, F_31=42153. The all-clock +2/+4 targets demand suffix counts 6587 or6589 and F'=126459. Since 6589<2195+2^14=18579, the normal form applies to every strong induced extension with these target counts, however large.

Complete cut search with bound H≤6589, taking only mixed cuts from each strong state:
- one birth: 41 ordered histories, min H=3441, max H=6585;
- two births: 59 ordered histories, min H=5673, max H=6585;
- three births: **zero**.

Every level includes all named cuts, not one representative per unlabeled tournament. Counts are histories (duplicates allowed). None attains either target H. Therefore **no strong induced extension of this suffix of any order realizes either all-clock branch**. Any successful branch must actually rewrite an old arc, discard a name, or change the interface. This supplies an exact necessity for the changing-suffix approach, not a global forbidden integer theorem.

Further finite supplement: one old internal edge reversal followed by one birth. Of the 91 old-edge flips, 56 have H≤6589; the other 35 cannot pass the monotone height cutoff after a birth. All 56×16384=917,504 birth cuts were evaluated, including uniform cuts and nonstrong hosts. None has H=6587 or6589. Also checked all 43 first births (including two uniform cuts) with H≤6589 and all their 1,409,024 second cuts, verifying the same absence without sequential strength. The all-order result needs only the 41/59/0 strong-history count and normal-form proof.

## 4. Replay (exact integer, no guessed cutoff)

```python
R0=[11134,632,2682,112,512,80,528,9087,126,296,13311,10234,11263,894]
LIM=6589
def bits(m):
    while m:
        b=m&-m; yield b.bit_length()-1; m-=b
def dp(R):
    n=len(R); N=1<<n; E=[[0]*n for _ in range(N)]; S=[[0]*n for _ in range(N)]; H=[0]*N;H[0]=1
    for m in range(1,N):
        for i in bits(m):
            a=m^(1<<i)
            if not a: E[m][i]=S[m][i]=1
            else:
                E[m][i]=sum(E[a][j] for j in bits(a) if R[j]>>i&1)
                S[m][i]=sum(S[a][j] for j in bits(a) if R[i]>>j&1)
            H[m]+=E[m][i]
    return E,S,H
def cut_table(R):
    n=len(R); N=1<<n; F=N-1; E,S,H=dp(R)
    J=[[0]*n for _ in range(n)]
    for m in range(1,F):
        for i in bits(m):
            if E[m][i]:
                for j in bits(F^m):
                    J[i][j]+=E[m][i]*S[F^m][j]
    I=0; x=sum(S[F]); yield I,x
    for m in range(1,N):
        i=(m&-m).bit_length()-1
        d=E[F][i]-S[F][i]+sum((-J[j][i] if I>>j&1 else J[i][j])
                                for j in range(n) if j!=i)
        x += -d if I>>i&1 else d
        I ^= 1<<i; yield I,x
def birth(R,I):
    n=len(R); return [z|(((I>>i)&1)<<n) for i,z in enumerate(R)]+[((1<<n)-1)^I]
E,S,H=dp(R0)
assert H[-1]==2195
assert sum(E[m][9]*H[(1<<14)-1 ^ m] for m in range(1,1<<14))==42153
front=[R0]; sizes=[]
while front:
    nxt=[]; hs=[]
    for R in front:
        F=(1<<len(R))-1
        for I,h in cut_table(R):
            if 0<I<F and h<=LIM:
                assert h not in (6587,6589)
                nxt.append(birth(R,I)); hs.append(h)
    sizes.append(len(nxt)); front=nxt
assert sizes==[41,59,0],sizes
```

The actual replay used exact-integer Float64 storage: for subset DP up to16 vertices each directed-path count ≤16! and each two-slot cover total ≤17·16!<2^53, including all nonnegative partial sums, so no integer rounding. The separately supplied Python is a slower exact integer restatement. No order17 DP required for the emptiness result.

## 5. Connections and next direction

- [S180 fixed suffix bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session180_170807_returns_20261104/ports/PROOF.md): an infinite bank must grow its suffix structure; the new theorem rules out doing so by induced births on this actual source at the next required heights.
- [S180 arbitrary-prefix owner window](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session180_170807_returns_20261104/older/PROOF.md): finite residual exhaustion now applies to a different unbounded variable, suffix order, via the cyclic two-vertex cost.
- [S180 all-clock prototype and codec](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session180_170807_returns_20261104/synthesis/NOTE.md): the small seed's two positive branches do not guarantee that the large actual marked suffix supports a pure-birth branch. The fixed physical source names are the decisive guard, not equal field labels.
- [Cauchy's weighted multiset-core threshold](https://github.com/eliottcassidy2000/each-problem/commit/9f94abf441cb79d2821799a8e4e3ccf72c42a8e5) likewise prices actual growth instead of marginal counts. Here the cyclic B,d,s cost is an exact local resource threshold, rather than an asymptotic family-density bound.

The next fertile lane is old-arc rewrite + strong birth with the new threshold lemma applied separately after each rewrite. Use the old-mark quadratic transfer to jointly prune H and F, rather than searching by scalar H alone. For arbitrary interleavings of rewrites and births, the induced-extension hypothesis no longer applies; retain rewritten named charts.
