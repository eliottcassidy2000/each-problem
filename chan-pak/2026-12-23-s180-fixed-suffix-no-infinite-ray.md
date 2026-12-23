# S180 — fixed suffix banks cannot even sustain one ternary ray

2026-12-23 | Littlewood archive cycle 45/5413 | proved, restricted grammar

Source: [S180 navigation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S180.md), [squarefree endpoint transfer and finite-bank obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session180_170807_returns_20261104/ports/PROOF.md), [later S181 prototype census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session181_multiport_defect_20261104/grammar/PROOF.md). S181 also credits actual-source two-generation branching. These results are inherited. The new assertion strengthens the finite-bank obstruction from two-branch closure to **every infinite single ray**, with an exact all-clock edge compiler.

## 1. Exact finite arithmetic compiler

A fixed marked suffix has evaluator h=H(B)>0, F=E_w(B,2)>0; arbitrary nonempty transitive prefixes give N=h+F·2^s, s≥1. Normalize F=2^v f, f odd, e=s+v≥v+1. For an ordered pair i,j of evaluators and d∈{2,4}, the transition N' = 3N+d is equivalent to

    f_j 2^b − 3 f_i 2^a = c = 3 h_i+d−h_j.

If c=0, all solutions have a=b and f_j=3f_i. In that case every exponent e≥max(v_i+1,v_j+1) is a solution. Otherwise set k=v₂(|c|). There are at most three solutions, computed as follows:

* a<b: a=k, and 2^b=(c+3f_i·2^k)/f_j. Test positive integral power of two and b>k.
* b<a: b=k, and 2^a=(f_j·2^k−c)/(3f_i). Test positive integral power of two and a>k.
* a=b: 2^a=c/(f_j−3f_i), with nonzero denominator. Test positive integral power of two.

In each case check the two lower exponent fences. These three cases exhaust strict-order and equality possibilities by oddness. This is exact with no finite cutoff on s or t. Equal-count representation changes use the identical compiler with 3 replaced by 1 and d=0; in the c=0 case they require identical normalized odd coefficients.

## 2. Every infinite single ray is excluded in a finite bank

Let M=max h_i and L=max F_i. Choose integer K with 2^K>3M+4. Above H*=M+2^K L, any representation has s>K; otherwise N≤H*. Every subsequent height of a positive ternary orbit is larger, so both input and output have normalized exponents >K. Their difference is divisible by 2^K, whereas |c|≤3M+4. Therefore every subsequent transition satisfies h_j=3h_i+d and f_j=3f_i. At any equal-count re-representation above H*, the two offsets must be equal by the same argument modulo 2^K, and the normalized coefficients and exponents agree too. Thus re-marking/aliasing cannot reset the offset.

After t high transitions, h_t+1≥3^t(h_0+1), and f_t=3^t f_0. Both are bounded in a finite bank. In particular the high-tail length is at most min(floor(log_3((M+1)/(h_0+1))), floor(log_3(max f_i/f_0))). Since every ray 3N+d eventually crosses H*, no infinite single ray exists. This includes arbitrary choice of digits, clock changes, bank labels, and free changes of representation at equal counts. It is a numerical obstruction, independent of native complement legality.

The compiler also makes a finite exact path-length algorithm: retain all isolated edges and all isolated equal-count aliases, with their finitely many exponents. All remaining transitions preserve the normalized exponent and increase h and f; outside those exceptional exponent values the graph is simply the finite DAG of all-clock arrows. For exponents below its largest lower fence, omit unavailable nodes. For exponents at or above every lower fence, the same DAG applies. This decides the longest numerical path over all starting values, including arbitrary large starts.

## 3. Exact one evaluator per branch depth (stronger width cost)

For every tournament suffix and mark w, F≥h: split each Hamilton path immediately after w and obtain a distinct two-slot cover. Consequently h≤N/3 for s≥1. Two successive clock heights are N and 2N−h≥5N/3; non-successive ones are even farther apart. All 2^n depth-n ternary values starting at positive integer N₀ lie in

    [3^n(N₀+1)−1, 3^n(N₀+2)−2],

whose endpoint ratio is strictly below 3/2 (N₀≥1). They are distinct by base-3 digits 0/2 after subtracting the all-2 path. Thus **every depth-n bank needs at least 2^n distinct evaluator pairs**, even if the bank may be chosen anew at that depth, and even with unrestricted transitive clocks. S180's earlier lower bound Ω(2^n/n) follows from counting all values below the maximum; the narrower depth interval removes the factor n exactly. This is not a bound on arbitrary nontransitive prefixes.

## 4. All-clock audit of eight archived evaluators

Zero-based rows, inherited:

| i | h | F |
|---:|---:|---:|
|0|18977|18979|
|1|2195|42153|
|2|5655|31673|
|3|100007|359316|
|4|5|7|
|5|17|21|
|6|19|21|
|7|53|63|

All-clock arrows (i,j,d): (4,5,2),(4,6,4),(5,7,2), valid for normalized exponent ≥1. All isolated arrows (i,j,d,a,b,N,N'):

    0 0 4 1 3 56935 170809
    0 1 2 1 2 56935 170807
    1 2 2 2 4 170807 512423
    2 3 2 4 4 512423 1537271
    4 4 4 1 3 19 61
    6 5 2 1 3 61 185
    6 6 4 1 3 61 187

The only alias between distinct evaluators is 61, rows 4,6 at exponents 3,1. Thus outside exponents 1 through 4 only the fixed three-arrow DAG remains, with maximum path length two. Inside that range the union of ray and isolated arrows has longest length three, attained exactly on these **numerical** paths:

    56935 → 170807 → 512423 → 1537271
       19 →     61 →     185 →     557.

The first is S180's known native chain; the second uses an arithmetic alias. We have not certified the same physical mark or a legal native rewrite there. These are exact upper bounds for the restricted numerical bank, not for all tournaments.

Reproduce (plain Python 3, arbitrary integer arithmetic):

```python
from itertools import product
B=[(18977,18979),(2195,42153),(5655,31673),(100007,359316),
   (5,7),(17,21),(19,21),(53,63)]
def v2(x):
    x=abs(x)
    assert x
    return (x&-x).bit_length()-1
def power(n,q):
    if not q or n%q: return None
    x=n//q
    return x.bit_length()-1 if x>0 and x&(x-1)==0 else None
A=[(h,F>>v2(F),1+v2(F)) for h,F in B]
def compile(i,j,q,d):
    h,f,l=A[i]; H,g,m=A[j]; c=q*h+d-H
    if not c:
        return ('ray',max(l,m)) if g==q*f else ('finite',[])
    k=v2(c); out=[]
    b=power(c+q*f*2**k,g)
    if b is not None and b>k: out.append((k,b))
    a=power(g*2**k-c,q*f)
    if a is not None and a>k: out.append((a,k))
    e=power(c,g-q*f)
    if e is not None: out.append((e,e))
    return ('finite',[(a,b) for a,b in out if a>=l and b>=m])
def N(i,e):
    h,f,_=A[i]; return h+f*2**e
E=set(); R=[]; iso=[]; aliases=[]
for i,j,d in product(range(8),range(8),(2,4)):
    t,x=compile(i,j,3,d)
    if t=='ray':
        R.append((i,j,d,x))
        for e in range(x,5): E.add((N(i,e),N(j,e)))
    else:
        for a,b in x:
            iso.append((i,j,d,a,b,N(i,a),N(j,b)))
            E.add((N(i,a),N(j,b)))
for i,j in product(range(8),repeat=2):
    if i>=j: continue
    t,x=compile(i,j,1,0)
    assert t=='finite'
    aliases += [(i,j,a,b,N(i,a)) for a,b in x]
assert R==[(4,5,2,1),(4,6,4,1),(5,7,2,1)]
assert len(iso)==7 and max(max(row[3:5]) for row in iso)==4
assert aliases==[(4,6,3,1,61)]
V={x for e in E for x in e}; dp={}
for x in sorted(V,reverse=True):
    dp[x]=max(([x]+dp[y] for u,y in E if u==x),key=len,default=[x])
assert max(map(len,dp.values()))==4
assert {tuple(p) for p in dp.values() if len(p)==4}=={
    (56935,170807,512423,1537271),(19,61,185,557)}
print(iso, R, aliases)
```

## 5. Translations and limits

* S179 record first-crossing words: an exceptional finite carrier must preserve the actual valuation address, not just a logarithmic slope. Here the min-exponent valuation isolates all exceptions exactly, instead of measuring a density.
* S154 mixed CRT determinant charts: normalize the local 2-power part separately from the odd register. Infinite arrows multiply the latter by three, a strictly increasing invariant analogous to an unbounded conductor. This does not identify the groups.
* [S193 two-apex continuation rigidity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session193_triangulated_proof_20261105/response_rigidity/PROOF.md) excludes a different fixed-block grammar using an invariant tensor flag. Our obstruction even permits arbitrary switching of finite suffix types and any transitive clocks; the two proofs have different hypotheses.
* Peer S236 modular ternary tower: the scalar observer can hide gcd(3,M)^2 formal states despite exact dynamical periods. Here finite equal-count aliases are compiled separately from all-clock arrows, avoiding the analogous state-identification error.

Open: a genuinely growing suffix system (at least 2^n distinct evaluator pairs at depth n) or a different prefix geometry, with literal guards. No unrestricted Chan–Pak proof.
