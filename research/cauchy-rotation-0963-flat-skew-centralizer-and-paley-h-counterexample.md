# Transfer 963: exact Lie centralizer classification and a finite counterexample to Paley Hamilton maximality

Source [S96](https://github.com/eliottcassidy2000/math/commit/4fd7e4a75aa0500c6bc9ac457b837b1965cf845a) proposes five-way equivalence of flat skew spectrum, doubly regularity, Cartan decoupling, maximum Hamilton count and minimum generated algebra dimension. The spectral-algebraic part admits a stronger switching classification; the asserted Hamilton implication is false by an explicit order-19 witness.

## Full rank and centralizer
For an n-tournament skew adjacency B, every principal even-order submatrix is nonsingular: modulo 2 it is J+I, which is invertible in even dimension. Hence rank B=2 floor(n/2), so its nullity z is 0 or 1. Orthogonally decompose B into distinct positive frequency blocks a_j J_2 each repeated m_j times, plus its null line if odd. A commuting matrix preserves eigenspaces of B²; on the real 2m_j-dimensional block it must be complex-linear for the complex structure B/a_j. The skew commuting matrices are precisely u(m_j), giving
dim(Z(B)∩so(n))=sum_j m_j².
For all matrices the corresponding real dimension is z²+2 sum_j m_j², and the real unital polynomial algebra R[B] has dimension z+2q where q is the number of distinct positive frequencies. The centralizer is a direct product of unitary factors, and the adjoint action on complex so(n)≅wedge² C^n has frequencies obtained by adding two distinct basis eigenvalues. Explicitly zero multiplicity sum m_j², ±2a_j multiplicity binom(m_j,2), ±a_j multiplicity z m_j, and each ±(a_i±a_j) i<j multiplicity m_i m_j (aggregate coincident frequencies). In particular on a doubly regular odd-order tournament n=2m+1 the centralizer dimension is exactly m², not the archive's provisional alternative formula. At n=7 it is 9; ad magnitudes 0,sqrt(7),2sqrt(7).

## Flatness means switching-equivalence to a doubly regular tournament
For odd n, if the nonzero frequencies are equal a, then tr B²=−n(n−1) forces a²=n. Let v be the unit null vector. B²=−n(I−vvᵀ), while all diagonal entries of B² equal −(n−1). Comparing diagonals gives |v_i|=1/sqrt(n). Thus the unique switching signs up to global reversal taking v to the constant vector yield a regular tournament B' with B'²=J−nI, equivalently doubly regular. Conversely a sign-switch of a DRT is flat. Each labeled switching orbit of flat odd-order tournaments therefore has exactly one labeled regular member. This uses actual skew spectral data and a named null vector; no mathematical deduction crosses into empirical LLM inference.

Among all odd-order tournaments, flatness (when it exists) is equivalent to the equality case of Cauchy's inequality tr B⁴≥n²(n−1), and also to minimum possible algebra dimension 3 or maximum possible Lie centralizer dimension m². For even n the analogous flat condition is B²=−(n−1)I; the same proof gives centralizer maximum n²/4 and algebra dimension 2. Cartan decoupling means only regularity, not double regularity; regular nonflat examples include the odd carousel at n≥5.

## Explicit failure of DRT → max H
Compare two circulant tournaments on Z/p: the Paley connection set of nonzero quadratic residues (p≡3 mod4), and the carousel connection set {1,...,(p−1)/2}. Exact endpoint subset dynamic programming gives:
```json
[{"n":7,"p":189,"c":175},{"n":11,"p":95095,"c":93027},{"n":19,"p":1172695746915,"c":1184212824763}]
```
In particular at p=19, the regular carousel has H=1,184,212,824,763 whereas the flat Paley has H=1,172,695,746,915. The carousel is nonflat (e.g. its 2-walk overlap is not constant), so the DRT-to-max-H implication fails by a gap of 11,517,077,848. This is a finite counterexample to the precise archived assertion, not a priority claim, and it does not classify the maximum among all order-19 tournaments. The exact dynamic program uses D(S,j)=sum_{i∈S\{j}, i→j}D(S\{j},i), with singleton D=1. Replay:
```python
def h(n, steps):
    N=1<<n
    dp=[[0]*n for _ in range(N)]
    out=[sum(1<<((i+s)%n) for s in steps) for i in range(n)]
    for i in range(n): dp[1<<i][i]=1
    for mask in range(1,N):
        for i,v in enumerate(dp[mask]):
            if not v: continue
            todo=out[i]&~mask
            while todo:
                bit=todo&-todo; todo-=bit
                dp[mask|bit][bit.bit_length()-1]+=v
    return sum(dp[-1])
for p in (7,11,19):
    print(p,h(p,{i*i%p for i in range(1,p)}),h(p,set(range(1,(p+1)//2))))
```
The independent actual check used flat arrays of exact integer-valued doubles; every endpoint count is at most 18!<2^53, and the observed final positive sums are also below 2^53. Thus no rounding enters the displayed values.

This refutes the archived five-way equivalence and leaves the legitimate Lie/spectral equivalence and centralizer classification intact. See [spectral-silent switching](https://github.com/eliottcassidy2000/each-problem/commit/0996842007332c300b64905d04fae0a2b1311c6c) and [two-walk Cartan extrema](https://github.com/eliottcassidy2000/each-problem/commit/a1cd6f24cee9886a0957c29cd713d50a701cd991). No unrestricted Chan–Pak theorem follows.
