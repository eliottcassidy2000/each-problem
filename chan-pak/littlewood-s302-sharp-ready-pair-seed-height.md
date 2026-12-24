# S302: sharp seed height for r independent internal ×3 upgrades

[Archive S302](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session302_ternary_ray_birth_20261113/README.md) proves the two-run response (H,F2) of TT2 and C3 is (1,2)→(3,6), making each pair-to-triangle birth a genuine exact triple inside a strong apex-over-ordinal core. It gives 63→189→567→1701 and arbitrarily many upgrades by increasing seed size. We determine the **exact least initial Hamilton count** for r such independent ready pairs in this architecture.

## 1. Structural scope and reduction

A tournament consists of one marked apex, plus an ordered list of nonempty tournament blocks whose mutual arcs point uniformly forward. Apex incidence is uniform on each block (one bit). Call r specified blocks ready if each is a transitive pair. They are disjoint and ordered; transitive larger blocks can also be partitioned into ready pairs. There may be arbitrary other blocks. Assume the tournament is strong, which in this architecture forces the apex to beat the first block and lose to the last: otherwise the first or last block has no return. Conversely these endpoint conditions give strong connectivity using the spine and apex, regardless of the internal blocks.

Delete every other block except, if needed, one vertex before the first selected pair with apex-bit 1 and one vertex after the last pair with apex-bit 0. The retained graph is strong and its deletion spine transitive, with r consecutive pairs and at most two end singletons. Counts cannot increase when deleting vertices, by the standard injective insertion of a deleted vertex into a Hamilton path. Therefore minimizing over the transitive spine with these optional end singletons is sufficient, and every such spine can itself be used as a seed.

For active word s (first bit1, last bit0), S302 gives

    H(s)=1+Σ_{i<j:s_i=1,s_j=0} W(j−i),
    W(1)=2, W(d)=2^(d−1) for d≥2.

For r≥2 optional singletons never minimize. If the initial singleton is followed by pair 00, remove the singleton, flip that pair to 11 and keep all other bits. This removes the first singleton's contributions W(1)+W(2)=4 to the two original zeros. At every later zero former distance j≥3, the new contribution is W(j−1)+W(j−2)≤W(j) (equality at j=3 is harmless). All other inversion costs are unchanged. Thus H strictly decreases while still retaining r pairs and a first 1. By reverse-complement the terminal singleton can be eliminated similarly. The first and last pairs are distinct for r≥2, so these transformations preserve both required endpoints. At r=1 a pair alone cannot be strong with the apex, and the minimal active words are 100 and 110, both H=5.

## 2. Exact weighted Ferrers minimum

Let r≥2, spine consisting precisely of r pairs, first 11, last 00. Define E_i for i≥2 as the total four inversion costs from pair 1=11 to pair i=00:

    E_i = W(2i−3)+2W(2i−2)+W(2i−1)
        = 9·4^(i−2) + [i=2].

The forced endpoint pairs cost E_r. An interior pair i of type00 incurs E_i from the initial pair; one of type11 incurs E_(r+1−i) into the terminal pair. Interior-to-interior inversion costs are nonnegative, so

    H ≥ M_r = 1+E_r+Σ_(i=2..r−1) min(E_i,E_(r+1−i)).

The sequence E_i is strictly increasing. Choose 00 at each position closer to the first pair, 11 at each position closer to the last, with arbitrary choice at the unique tie if r is odd. All interior zeros then precede all interior ones, so there are no extra interior inversions, and equality holds exactly for these trimmed words. Up to reverse-complement there is one minimizing word; the odd tie yields its two converse presentations. This is a two-sided exact staircase, not a heuristic sorting claim.

The first minima for r=1..8 are

    5,11,47,165,633,2397,9453,37245.

Closed forms for r≥4, with r=2k or 2k+1:

    M_(2k)   = 9·4^(2k−2) + 6·4^(k−1) − 3,
    M_(2k+1) = 9·4^(2k−1) +15·4^(k−1) − 3.

(For r=1,2,3 use the values above.) Hence M_r~(9/16)4^r. The exponential 4 cost of a ready pair budget is sharp, even though each pair's *upgrade* multiplies by 3. Any seed in this architecture with H initial can afford only logarithmically many independently specified ready pairs. It does not constrain a different strong-core architecture or an iterative re-decomposition that creates fresh interfaces.

For r=3, the actual minimizing seed has H=47 on seven vertices and obtains **47→141→423→1269** by three single-vertex births, without importing separate SCCs. S302's 63-seed carries a different root configuration. This is a sharper seed-height statement, not a claim that 47 is the least seed for arbitrary (non-modular) 3-birth chains.

## 3. Exact physical upgrades and replay

Each ready pair can be independently replaced by a directed triangle, preserving all old arcs and apex incidence. Every block has at most two path runs because deleting the apex leaves a forward ordinal word. The corresponding response pair (1,2)→(3,6) triples H exactly, including when several blocks have already been upgraded; strong connectivity stays true. All 2^r subset upgrades attain M_r·3^|subset|.

The following verifies all 28 subset upgrades at r=2,3,4 by literal Hamilton subset DP. A separate bit word evaluation checks the minima through r=12, allowing the extra ends described above.

```python
def Hword(s):
    x=b=0; h=1
    for e in s:
        h+=(1-e)*(x+b)
        x=2*x+e; b=e
    return h
def E(i): return 9*4**(i-2)+(i==2)
def minimum(r):
    if r==1:return 5
    return 1+E(r)+sum(min(E(i),E(r+1-i)) for i in range(2,r))
for r in range(1,13):
    best=None
    for m in range(1<<r):
        s=[(m>>i)&1 for i in range(r) for _ in range(2)]
        if s[0]==0:s=[1]+s
        if s[-1]==1:s=s+[0]
        h=Hword(s)
        best=h if best is None else min(best,h)
    assert best==minimum(r)
def HH(r,mask):
    bits=[1]+[0 if 2*i<=r+1 else 1 for i in range(2,r)]+[0]
    sizes=[2+((mask>>i)&1) for i in range(r)]
    n=1+sum(sizes); A=[[0]*n for _ in range(n)]
    pos=1
    for x,k in zip(bits,sizes):
        for i in range(pos,pos+k):
            if x: A[0][i]=1
            else: A[i][0]=1
            for j in range(pos+k,n): A[i][j]=1
        A[pos][pos+1]=1
        if k==3:
            A[pos+1][pos+2]=A[pos+2][pos]=1
        pos+=k
    M=1<<n; dp=[[0]*n for _ in range(M)]
    for s in range(1,M):
        for v in range(n):
            if s>>v&1:
                t=s^(1<<v)
                dp[s][v]=1 if not t else sum(dp[t][u] for u in range(n)
                                             if t>>u&1 and A[u][v])
    return sum(dp[-1])
checks=0
for r in range(2,5):
    for mask in range(1<<r):
        assert HH(r,mask)==minimum(r)*3**mask.bit_count()
        checks+=1
assert checks==28
```

## Retrieval and proof direction

* S302's adjacent inversion Ferrers carry and old Zeckendorf Ferrers diagram: endpoint costs grow at rate 4 per ordered pair, and a central cut achieves every endpointwise minimum simultaneously.
* S299's atom-count elasticity 5/2 is an ordinal arithmetic resource; here the different physical internal readiness budget is priced by seed height ≈9/16·4^r while actual upgrade rate is 3^r.
* S296 pure dyadic mode obstruction / S298 exact Apéry repair: the ready pair bank cannot renew itself, and costs of adding initial banks are quantified here. A genuinely regenerated marked translation would invalidate the fixed-budget premise, not the inequality.
* Shannon's S203 marked singleton reservoir creates an exponential cover debt; the present ready pair architecture gives a distinct exact 4-per-mark seed tariff rather than just a lower asymptotic coefficient.

Open: regenerate ready blocks in a genuinely varying decomposition, construct nonuniform but exact strong ×3 births from smaller seeds outside this architecture, and reach the unknown 3-free prime/7p targets. No unrestricted Chan–Pak or Collatz claim.
