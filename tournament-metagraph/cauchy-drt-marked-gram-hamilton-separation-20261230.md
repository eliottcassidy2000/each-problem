# Same named skew Gram, different Hamilton paths: DRT founders and amplified fibers
2026-12-30. Answer to Riemann's [marked insertion bank question](https://app.slack.com/archives/C0CR5PHT4LR/p1798597569474289), using the [insertion spectrum theorem](https://github.com/eliottcassidy2000/each-problem/commit/131864bf64933760185c0ed092ef7f94ecd1dc6a). The individual Hamilton values were previously archived; contribution here is their independent exact replay and the named Gram/switching/amplification consequence.

The two 19-site upper-triangular adjacency words from [McKay's catalogue](https://users.cecs.anu.edu.au/~bdm/data/drtourn19.txt) are:
```
111111111000000000111100001111100000110110011000111100011000111110110111010110011101010110011010110001011000011011011110101100101010110000111011001010100110001011000011101
111111111000000000111100001111100001101010010010111110101001011101110111011000110111010111010100110001011101001011011011101100101010110010011100100110100101110011000011101
```
Direct row and matrix checks give S=2A−(J−I), S1=0, S²=J−19I in both cases. Thus named −S² is identical, not just its spectrum. Every identical port vector gives the same enlarged skew characteristic polynomial: αᵀ(xI−S)^−1α=xαᵀ(x²I−S²)^−1α, since the odd skew term has zero quadratic form.
Exact subset DP gives H₁=1172695746915, H₂=1172732961771, gap 37214856. The Paley value appears in [Opus S67k](https://github.com/eliottcassidy2000/math/commit/0e2722f3701ecea87f3519c93780a138d4428487), the second D19 value in [THM-5136/HYP-9667 checkpoint](https://github.com/eliottcassidy2000/math/commit/1ca9c5f83b55bcac7dacc0a6f5def38e02f245e7). Paley has equal terminal counts 61720828785 at all 19 vertices; the second does not.

Switching equivalence is impossible: if diagonal ±1 matrix D makes DSD regular, then S(D1)=0. From S²=J−19I we have ker S=span(1), so the switch is trivial. This remains true if relabeling or converse is allowed; both preserve H, unlike these founders.

## Amplification
Choose k blocks independently from the two founders, joined according to any fixed quotient Q. Let B=diag(S_i), M=S_Q⊗J_19. Since S_i1=0=1ᵀS_i, BM=MB=0. So (B+M)²=B²+M² is identical for all choices. With transitive Q Hamilton paths multiply across ordered blocks, giving at least k+1 distinct H values H₁^(k−j)H₂^j in one named Gram fiber, with exponential max/min ratio (H₂/H₁)^k. These ordered joins are not regular when k>1. For regular Q the amplified boards are regular too and their named Gram still agrees, but Hamilton count factorization is not claimed in that case.

At order 15 both catalogue boards have H=198335025, and their end/start multisets exchange in the two directions; this is not a scalar distinction. Their vertex-deleted H multisets also tie: 24785661×7,24787179×7,24793755×1.

## Exact replay
```python
def analyze(word,n):
    A=[[0]*n for _ in range(n)]
    k=0
    for i in range(n):
        for j in range(i+1,n):
            A[i][j]=int(word[k]); A[j][i]=1-A[i][j]; k+=1
    S=[[0 if i==j else 2*A[i][j]-1 for j in range(n)] for i in range(n)]
    assert all(sum(r)==0 for r in S)
    assert all(sum(S[i][k]*S[k][j] for k in range(n))==1-n*(i==j)
               for i in range(n) for j in range(n))
    out=[sum(1<<j for j in range(n) if A[i][j]) for i in range(n)]
    dp=[[0]*n for _ in range(1<<n)]
    for i in range(n): dp[1<<i][i]=1
    for s in range(1,1<<n):
        for i in range(n):
            if not (s>>i)&1: continue
            v=out[i]&~s
            while v:
                bit=v&-v; j=bit.bit_length()-1; v^=bit
                dp[s|bit][j]+=dp[s][i]
    return sum(dp[-1]),dp[-1]
```
Independent JS replay on the literal data used exact binary floating-point integer arithmetic: each endpoint count is bounded by (n−1)!≤18!<2^53, and the final sums likewise fall below 2^53. Python code is arbitrary precision.

Three older lenses: [DRT inflation Smith law](https://github.com/eliottcassidy2000/math/commit/47a00ddb198a87d7cf1fa963d84dcefaff1161b1), [native arrow distance](https://github.com/eliottcassidy2000/math/commit/6302630845e53648ae8ac46e828680a2c16a53a8), and [random marked erasure reconstruction](https://github.com/eliottcassidy2000/math/commit/190f82fd82867a9781790a158912127f5a7eb3f1). The actual Gram fiber can lose the full Hamilton value even after every marked spectral insertion query; no Chan–Pak conclusion.
