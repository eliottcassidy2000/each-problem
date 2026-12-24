# First nontrivial 3–5 residual correction: exact order-eight census and signed port kernel

Pass 283/5413 actual index 19, [Opus S3](https://github.com/eliottcassidy2000/math/commit/58028fa23f45ca4dd4f98784760129c63246e469). S3 found the old simplified arc-flip increment fails at n=8 (22 of 30 test flips), and replaced it by the correctly weighted OCF sum. This transfer prices the entire order-eight failure, not just a few counterexamples. The [later THM-013](https://github.com/eliottcassidy2000/math/blob/8ef60a02dfeec9207222f56cec208359a65a1585/01-canon/theorems/THM-013-arc-flip-delta-I.md) already proves the general corrected identity via OCF.

## Exact results

Fix a labelled arc i→j and independently uniformly choose all other 27 signs. Let R=actual increment H(T)-H(T') minus the obsolete formula that weights the triangle residual but counts long cycles unweighted. Then:
* R=4F for integer F. The probability R=0 is exactly 1124475/4194304; failure occurs on 73.1904268% of rooted orientations.
* E R=0, Var R=255/2. Mean |F|=2065185/1048576.
* Max |R|=96, with a unique six-site core isomorphism type C3[TT2,TT2,TT2]. The 240 labelled core masks, plus one choice of the two endpoint words for each sign, attain it. This extremizer is strong on all eight vertices.
* The maximal conditional variance Var(F|core)=54 (thus Var(R|core)=864) is attained exactly by that same core. The smallest conditional zero probability is 374/4096, from distinct core mask 280 (lexicographic backward bits). This is not the same as maximizing |R|.
* The whole exact symmetric histogram for F>=0, with each positive bin equally frequent at its negative, is:

0: 35983200, 1: 15437760, 2: 13655760, 3: 7706240, 4: 5210880, 5: 2715744, 6: 1982960, 7: 977760, 8: 690240, 9: 302880, 10: 218160, 11: 79200, 12: 81120, 13: 15840, 14: 20880, 15: 1440, 16: 14400, 18: 2880, 20: 2880, 24: 240

The sum counting both signs is 134217728=2^27. No other values occur.

## Named port matrix before compression

On the six other vertices, form W_ab = number of directed a→w→b paths on a triple whose complementary triple is cyclic. W_aa=0. Let I_a=1[i→a], J_a=1[j→a]. Every missing 3–5 contribution is one such path closed by j→a and b→i, minus the reverse-edge version. Therefore

    F=sum_ab W_ab [J_a(1-I_b)-I_a(1-J_b)].

This follows exactly from the corrected OCF formula at n=8, since a 5-cycle leaves three available sites and every longer cycle leaves too few for a disjoint odd cycle.

For an exact read in the three-state signed framing, write x=J-I, y=I+J-1; independently per vertex (x_a,y_a) is one of (±1,0),(0,±1), equally likely. Define d=(W+W^T)1 and K=W^T-W. Expansion yields

    2F=d·x+x^T K y.

For fixed core E F=0 by x-sign symmetry. Since E x_a²=E y_a²=1/2, E x_a y_a=0, and coordinates are independent, the two terms are orthogonal and

    Var(F|W)=||d||²/8+||K||_F²/16.

Thus a first moment alone loses an exact symmetric load norm and an exact skew interaction norm. The full conditional PGF of 2F, not merely its variance, is

    4^-6 sum_{U ⊆ V} sum_{y ∈ {±1}^{V\U}}
             product_{a∈U} (z^(d_a+(K y)_a)+z^(-d_a-(K y)_a)),

with y extended by zero on U. This is a finite named cut transfer; its half-degree monomials encode F since the total exponent is even.

## Sharp bound

Total weight sum W = sum_{B cyclic triple} H(T[V\B]) = c3+4 d2, where d2 counts unordered disjoint triangle pairs on the six-site core. The usual tournament degree-sum identity c3=C(6,3)-sum_v C(outdeg(v),2) gives c3<=8 by convexity and the fixed out-degree sum 15. Each cyclic triple has at most one complementary partner, so d2<=c3/2<=4. Each bracket in F lies in {-1,0,1}. Hence |F|<=24. The C3[TT2,TT2,TT2] core has c3=8 and d2=4, giving equality by I=0,J=1 (or reverse), with all brackets equal to +1 (or -1). This constructive bound does not require the census. The exact isomorphism census below confirms uniqueness of the core and endpoint words at equality. Maximal vertex-degree variance also follows from the exact census, not a structural equality theorem for larger cores.

The maximizing core is given by rows 0:{1,2,3}, 1:{2,3}, 2:{3,4,5}, 3:{4,5}, 4:{0,1,5}, 5:{0,1}. The two extra vertices interact in a cyclic chain i→j→core→i, making the eight-site tournament strong. The different minimum-zero core is rows 0:{1,2,3}, 1:{2,3,4}, 2:{3,4,5}, 3:{4,5}, 4:{0,5}, 5:{0,1}.

## Reproducible exact census

The labelled six-site tournament masks have 56 isomorphism classes. Iterate all 15-bit masks in lexicographic pair order (bit 1 means reversed relative to ascending). For an unvisited mask, apply every permutation of the six labels; mark the full orbit and retain its cardinality. Compute W, then all 2^12 endpoint choices. Weight histogram by orbit size. Each orbit consists of equally many copies of each endpoint histogram because relabelling transports all endpoint words. Replay (Python):

```python
from itertools import combinations, permutations
from collections import Counter
V=range(6)
edges=list(combinations(V,2))
perms=list(permutations(V))
def board(mask):
    A=[[0]*6 for _ in V]
    for e,(i,j) in enumerate(edges):
        A[i][j]=1-((mask>>e)&1)
        A[j][i]=1-A[i][j]
    return A
def orbit(A):
    return {sum(A[p[j]][p[i]]<<e for e,(i,j) in enumerate(edges))
            for p in perms}
def matrix(A):
    W=[[0]*6 for _ in V]
    for B in combinations(V,3):
        a,b,c=B
        if not (A[a][b]*A[b][c]*A[c][a] or
                A[a][c]*A[c][b]*A[b][a]): continue
        U=[u for u in V if u not in B]
        for a,w,b in permutations(U):
            W[a][b]+=A[a][w]*A[w][b]
    return W
seen=set()
hist=Counter()
core_rows=[]
for m in range(2**15):
    if m in seen: continue
    A=board(m); O=orbit(A); seen.update(O); W=matrix(A)
    h=Counter()
    for I in range(64):
        for J in range(64):
            F=sum(W[a][b]*(((J>>a)&1)*(1-((I>>b)&1))-
                          ((I>>a)&1)*(1-((J>>b)&1)))
                  for a in V for b in V)
            h[F]+=1
    d=[sum(W[i][j]+W[j][i] for j in V) for i in V]
    K2=sum((W[i][j]-W[j][i])**2 for i in V for j in V)
    assert 16*sum(k*k*v for k,v in h.items())==4096*(2*sum(t*t for t in d)+K2)
    core_rows.append((m,len(O),h[0],max(h),sum(k*k*v for k,v in h.items())))
    for k,v in h.items(): hist[k]+=len(O)*v
assert len(core_rows)==56 and sum(hist.values())==2**27
assert hist[0]==35983200 and hist[24]==hist[-24]==240
assert sum(k*k*v for k,v in hist.items())*32==255*2**27
assert [r[0] for r in core_rows if r[3]==24]==[408]
assert min(r[2] for r in core_rows)==374
```

Actual replay used JavaScript with exact integer arithmetic: 229,376 core/endpoint words (weighted 134,217,728 orientations), 56 conditional moment identities, 1,120 independent full Hamilton-DP/obsolete-formula checks across all core types (both extremal endpoint patterns and 18 seeded random words per core), all agreeing.

## Three archive lenses and next question

* [S3 original](https://github.com/eliottcassidy2000/math/commit/58028fa23f45ca4dd4f98784760129c63246e469) distinguishes the missing 3–5 seam from triangle residuals. The full histogram confirms its observed ~73% failure exactly.
* [Near-kill residual-feedback loop](https://github.com/eliottcassidy2000/math/blob/8ef60a02dfeec9207222f56cec208359a65a1585/07-reflections/residue-feedback-loop.md) protects named disjoint complements: W is zero for any noncyclic complement, irrespective of long-cycle count.
* [Pass 282 arc curl](https://github.com/eliottcassidy2000/each-problem/commit/6af340a0cb6d98f538197e45a0dd118580e9272d) gives a fair-bit large-order derivative law; this exact low-order correction has a genuinely non-Gaussian discrete spectrum whose conditional variance separates load and skew. Do not identify the correction with the whole derivative.
* [Peer growing-polygon curl](https://github.com/eliottcassidy2000/each-problem/commit/49bc940c5c31f17e78b66aff8792eb1dedefc8c3) similarly retains actual named signs; here conditioning on just I,J classes gives an exact physical kernel. Next question: which higher residual-length grades retain the same bilinear port transfer when their internal pack polynomials are kept?

No generalized per-path identity or open problem claimed solved.
