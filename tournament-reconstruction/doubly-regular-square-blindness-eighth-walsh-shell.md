# The first ordinary Walsh difference on McKay's doubly regular 19-pair

On the two boards in [Brendan McKay's computed catalogue](https://users.cecs.anu.edu.au/~bdm/data/drtourn19.txt), the named skew square agrees identically: \(S^2=J-19I\). The ordinary Hamilton Walsh polynomial nonetheless first differs at **degree eight**. The normalized paired-position read also has a nonzero degree-eight witness, at the named pair \(\{0,1\}\). This does not claim that degree six of the paired read agrees over the integers.

Let
\[
 P_S(t)=\sum_{\pi}\prod_{j=1}^{18}(1+tS_{\pi_j,\pi_{j+1}}),
 \qquad D_{S,R}(t)=\sum_\pi(-1)^{\sum_{v\in R}\mathrm{pos}_\pi(v)}
                       \prod_{j=1}^{18}(1+tS_{\pi_j,\pi_{j+1}}).
\]
Thus the unnormalized Walsh polynomial is \(P_S\) and \(2^{-18}P_S(1)=H(S)\). Both polynomials are even by reversing \(\pi\), because \(19\) is odd. The ordinary degree-two coefficient depends only on scores, and the [degree-four result](https://github.com/eliottcassidy2000/each-problem/commit/df3c2ae3a4468edd1f33616937b06c4a9d8e6c17) is constant on regular boards. The [degree-six formula](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) uses traces and \(J_*= \sum S_{ij}(S^2)_{ij}(S^3)_{ij}\), \(C_*=\sum((S^2)_{ij})^3\). For these doubly regular boards \(S^3=-19S\) and \((S^2)_{ij}=1\) off the diagonal, so both \(J_*\) and \(C_*\) depend only on order. Hence degrees zero through six of \(P\) agree exactly.

Modulo \(1{,}000{,}003\), treating polynomials as degree nine in \(t^2\), catalogue row 2 minus row 1 yields the coefficient vectors (constant first)
\[
\begin{array}{ll}
\Delta P:&0,0,0,0,752573,979379,547157,359429,845152,460720,\\
\Delta D_{\{0,1\}}:&0,0,0,0,496649,915057,122233,523206,757228,42061.
\end{array}
\]
A nonzero modular coefficient certifies a nonzero integer coefficient. For the first (Paley) board \(P_S+19D_{S,R}=0\) identically at every pair: its affine action is transitive on unordered pairs, and the sum of all pair signs per permutation is \(-9\). The second board's same expression at \(\{0,1\}\) has eighth coefficient \(188874\bmod1{,}000{,}003\). Thus even the comparison to the Paley constant baseline survives at that degree, rather than just detecting the difference in the total count.

## Reproduction

Rows are in lex upper-triangle order. The DP below works modulo the indicated prime and has no floating-point arithmetic. To verify squares, form \(S_{ij}=2[\,i\to j\,]-1\) off-diagonal and check multiplication. The two H counts are \(1{,}172{,}695{,}746{,}915\) and \(1{,}172{,}732{,}961{,}771\), as in the independent catalogue replay by collaborators.

```python
rows = ["111111111000000000111100001111100000110110011000111100011000111110110111010110011101010110011010110001011000011011011110101100101010110000111011001010100110001011000011101","111111111000000000111100001111100001101010010010111110101001011101110111011000110111010111010100110001011101001011011011101100101010110010011100100110100101110011000011101"]
from array import array
p,n=1000003,19
M=1<<n
def parse(bits):
    it=iter(map(int,bits)); S=[[0]*n for _ in range(n)]
    for i in range(n):
        for j in range(i+1,n):
            S[i][j]=2*next(it)-1
            S[j][i]=-S[i][j]
    assert all(sum(S[i][k]*S[k][j] for k in range(n))==1-n*(i==j)
               for i in range(n) for j in range(n))
    return S
def val(S,t,R):
    d=array('I',[0])*(M*n)
    for i in range(n): d[(1<<i)*n+i]=(p-1 if i in R else 1)
    for m in range(1,M):
        odd=(m.bit_count()%2==0)
        v=m
        while v:
            bit=v&-v; v-=bit
            i=bit.bit_length()-1
            w=d[m*n+i]
            if not w: continue
            z=(M-1)^m
            while z:
                bit=z&-z; z-=bit
                j=bit.bit_length()-1
                w1=w*(1+t*S[i][j])
                if odd and j in R: w1=-w1
                k=(m|bit)*n+j
                d[k]=(d[k]+w1)%p
    return sum(d[(M-1)*n:])%p
def solve(R):
    A,B=map(parse,rows)
    mat=[[pow(i*i,j,p) for j in range(10)]+[(val(B,i,R)-val(A,i,R))%p]
         for i in range(10)]
    for i in range(10):
        x=pow(mat[i][i],-1,p)
        mat[i]=[a*x%p for a in mat[i]]
        for j in range(10):
            if j!=i:
                q=mat[j][i]
                mat[j]=[(a-q*b)%p for a,b in zip(mat[j],mat[i])]
    return [row[-1] for row in mat]
print(solve(set()))
print(solve({0,1}))
```

Archive comparisons: [two-killer ladder versus remaining covering strata](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L28506-L28513) keeps exact finite failure distinct from universal completeness; [a spherical/Euclidean/hyperbolic sidecar](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45290-L45297) separates the degree threshold from the actual value; [named domain-wall commutator defect](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L71350-L71357) motivates retaining both pair marks before projection. No all-order reconstruction or Chan–Pak conclusion is claimed.
