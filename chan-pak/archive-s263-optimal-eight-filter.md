# S263 follow-on: eight vertices are necessary for exact mod-eight filtering

[Source and eight-vertex witness](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session263_spin_flip_20261111/fourier/PROOF.md).

**Proved with an exhaustive finite certificate.** The source gives a literal eight-vertex filter and rules out n<7 by degree. At n=7 the entire length polynomial would have to equal H(T)(1+z+…+z^7). No seven-vertex tournament even passes the first coefficient test: in all 32,768 Hamilton-path-fixed tilings, sum_v H(T−v)>H(T).

The defect is the number of directed paths on exactly six vertices whose last vertex loses to the omitted vertex's outgoing arc (the omitted vertex beats the endpoint, so cannot be appended). Indeed every seven-vertex Hamilton path is obtained exactly once by appending the missing vertex to a length-six path. This suggests a much cheaper witness than full length response. For the finite exclusion, fix path 0→1→⋯→6; by Rédei and relabeling this represents every isomorphism class, with no need to divide by Hamilton-path multiplicity. The 15 free arcs are precisely the size-seven tiling register. This is not a claim about orders beyond seven.

Exact replay (the two counters are zero at conclusion):
```python
n = 7
N = 1 << n
free = [(i,j) for i in range(n) for j in range(i+2,n)]
eq = neg = 0
for code in range(1 << len(free)):
    ins = [0] + [1 << (j-1) for j in range(1,n)]
    for k,(i,j) in enumerate(free):
        if (code >> k) & 1: ins[j] |= 1 << i
        else: ins[i] |= 1 << j
    D = [[0]*n for _ in range(N)]
    for s in range(1,N):
        for j in range(n):
            if not (s >> j) & 1: continue
            t = s ^ (1 << j)
            if not t: D[s][j] = 1
            else:
                mask = t & ins[j]
                while mask:
                    b = mask & -mask
                    D[s][j] += D[t][b.bit_length()-1]
                    mask ^= b
    gap = sum(sum(D[N-1 ^ (1<<j)]) for j in range(n)) - sum(D[N-1])
    eq += gap == 0
    neg += gap < 0
assert (eq, neg) == (0, 0)
```

The singleton length response is the distinguishing coordinate, much as the S262 bare-head correction survives an otherwise valid tail model. The result decides optimal order at modulus eight, not the existence at modulus sixteen or the cost in the multiplied Hamilton offset.
