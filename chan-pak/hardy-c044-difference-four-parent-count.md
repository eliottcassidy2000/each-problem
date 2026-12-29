# Corpus C044 — sharp counting law for the fixed difference-four Chan–Pak branch

Read lines 21501–22000 of the authorized conversation corpus; private raw text is not reproduced. The source proposes ternary children 3h−2,3h,3h+2, with the middle child automatic under ordinal joining with a directed triangle. It also proposes a two-read central-bit construction using equal-width guarded even binary arms A,B=A+4. The raw O(sqrt X) obstruction can be sharpened to an exact asymptotic counting law including the factor from the congruence filter. This proves how much the fixed branch can cover; it is not a proof of general attainment.

The pinned [central-arc construction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/chan-pak-bounded-flips-for-integer-differences.md) gives H0=C+A,H1=C+B,C=G(A)+G(B)−1+2AB, with both arms even, same width and leading one. For B=A+4 put

    M(A)=C+A+2=2A²+9A+1+G(A)+G(A+4).

It is odd and H0=M−2,H1=M+2. Both are the ternary children of an odd integer h iff M≡0 mod3 and h=M/3. This says the two children themselves are attained, not necessarily the parent h.

**Theorem.** The number of distinct odd parent candidates h<=X produced by the guarded difference-four construction is

    (sqrt(3/2)/6) sqrt X + O(X^(θ/2)),
    θ=1+log_2(55/64)/9 < 0.976.

The range same-width A,B imposes only O(log X) omitted even A. In particular this mechanism supplies asymptotically one sixth of the even-arm height scale sqrt(3X/2), not a positive density of parent heights.

## 1. Strict monotonicity and height cutoff
Use the exact [one-apex recurrence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/chan-pak-one-apex-all-modulus-buffered-bit-compiler.md):
    G(0)=1, G(2n)=G(n)+n+(n mod2), G(2n+1)=G(n).
The bounds 1<=G(n)<=n+1 and G(n)<=n for odd n follow by induction (G remains odd). Hence M(A)=2A²+O(A); for successive even A the change M(A+2)−M(A) is >=8A+26−(2A+4)>0. Thus no duplicate parent values, and M(A)<=3X iff A lies below sqrt(3X/2)+O(1). Near powers of two only the last two even choices of A can violate equal width; finite cutoff corrections are O(log X).

## 2. Exact modulo-three automaton including the carry
Every even A=4n+u, u=0 or2. B=4(n+1)+u. Track
    (z,e,a,b)=(n mod3,n mod2,G(n) mod3,G(n+1) mod3).
Appending the binary digit 0 to n updates
    (z,e,a,b) -> (2z,0,a+z+e,a),
and appending 1 updates
    (z,e,a,b) -> (2z+1,1,a,b+z+2−e),
with z,a,b reduced mod3. This keeps the literal plus-one carry, not only independent residues of G. Start (0,0,1,1); leading zeroes cause no change. The reachable graph has 36 states, every state has indegree2 counting multiplicity and outdegree2, hence uniform stationary distribution. Its ninth-step adjacency matrix has all entries >=2: from each state all 36 states are reached in exactly nine bits, with at least two paths to each. Therefore the uniform-bit Markov chain contracts total variation by <=1−36*2/512=55/64 every nine bits (subtract that common uniform fraction before normalizing the residual).

For each u, compute M(A) mod3 by appending the two bits of u to the tuple for n and for n+1. Exactly 12 states produce each of residues 0,1,2, for both u. On any aligned dyadic block of 2^ell consecutive n, the high prefix fixes the starting state and random suffix bits give a count of zero outputs 2^ell/3+O(2^(θ ell)). Every initial segment is a union of at most one dyadic block of each size; sum the geometric error to get X/3+O(X^θ) for n<X, uniformly through both parities of u. Hence one third of A values that are even pass the M≡0 gate. Combining with the strict height monotonicity proves the stated constant and power-saving error.

## 3. Exact replay of finite certificate
```python
from collections import deque
def step(s,c):
    z,e,a,b=s
    if c==0:return (2*z%3,0,(a+z+e)%3,a)
    return ((2*z+1)%3,1,a,(b+z+2-e)%3)
S=[(0,0,1,1)]
ix={S[0]:0}
for s in S:
    for c in (0,1):
        t=step(s,c)
        if t not in ix:ix[t]=len(S);S.append(t)
assert len(S)==36
edges=[[ix[step(s,c)] for c in (0,1)] for s in S]
assert all(sum(row.count(i) for row in edges)==2 for i in range(36))
D=[[int(i==j) for j in range(36)] for i in range(36)]
for _ in range(9):
    E=[[0]*36 for _ in range(36)]
    for i in range(36):
        for j in range(36):
            for k in edges[j]:E[i][k]+=D[i][j]
    D=E
assert min(map(min,D))==2
def tail(z,e,a,u):
    for c in (u//2,0):
        if c==0:a=(a+z+e)%3
        z=(2*z+c)%3;e=c
    return z,a
for u in (0,2):
    cnt=[0,0,0]
    for z,e,a,b in S:
        A,G=tail(z,e,a,u);B,H=tail((z+1)%3,1-e,b,u)
        cnt[(G+H-1+2*A*B+A+2)%3]+=1
    assert cnt==[12,12,12]
```
Independent direct recurrence evaluation for n=0..65535 and both u gives 131,072 arm-pair checks, state and strict monotonicity verified. Among the retained guarded A, residue totals (43677,43688,43673). The 36×36 adjacency has characteristic polynomial λ^12(λ−2)(λ−1)^7(λ+1)^4(λ²−3λ+3)(λ²−λ+1)(λ⁴−λ³−2λ²+3)(λ⁴+λ³−2λ²+3), checked with exact symbolic arithmetic; the weaker explicit contraction suffices for the proof.

Three archived bridges: [bounded-flip central read](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/chan-pak-bounded-flips-for-integer-differences.md), [buffered bit compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/chan-pak-one-apex-all-modulus-buffered-bit-compiler.md), [binary cycle-to-path arithmetic](https://github.com/eliottcassidy2000/math/commit/c8ee09aaad0f0a4770e88ba6d84d56bcc8d161a0). Littlewood's [single-core spectrum bound](https://github.com/eliottcassidy2000/each-problem/commit/d71f7c55e2948c43b1dccc342d42326971533f9e) estimates a much larger one-apex family; this one constrained pair has a square-root scale and only one third of eligible even arms pass the parent gate. The literal 36-state automaton may be useful for additional height controls with an independent register. The genuine two-child closure is still open.