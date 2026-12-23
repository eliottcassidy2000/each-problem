# S222 extension: exact first-coverage clock and natural-label distribution of the odd-chain plane

Source [S222 odd-chain plane, shell map and inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session222_tiling_recursions_20261107/plane/REPORT.md). Use its zero-based visit time t(n) for address n=2^k(2j+1). Shell r=max(j,k) occupies integer times r²..r²+2r, reversed between odd and even r. This note calculates the exact numerical-coverage clock, not a new path.

## First time all labels 1..N have visited

For N≥9 let r=floor((N−1)/2). Then
```
max_{1≤n≤N} t(n) = r² + 2r·1[r odd].
```
The maximizer is uniquely the largest odd label 2r+1. Indeed all labels n≤N have j≤r and k≤floor(log2 N)<r for N≥9 (check N=9..15, then monotone doubling of N increases r more than k). Only n=2r+1 can have j=r, because multiplying that odd core by two exceeds N. Every other address lies in earlier shells. At (r,0) the S222 rank formula gives r² for even r and r²+2r for odd r. This is a first-coverage theorem with exact parity correction. In particular the least unvisited label immediately after a completed shell r≥2 is 2r+3: without waiting for the next full square of addresses, the next odd frontier may arrive at the very first cell or the very last cell of that shell.

The finite controls compare the direct running maximum of t(n), n=1..100000, with the formula at all99,992 values N≥9. No exceptions.

## Natural order measure versus area measure

If n is chosen uniformly from 1..N, then its valuation k has asymptotic probabilities 2^(-k-1). For fixed k and n→∞ the odd-core coordinate dominates and
```
t(n)/n² → 4^(-k-1).
```
This follows from j=(n/2^k−1)/2 and t=j²+O(j). The convergence is uniform for each fixed k away from finitely many small labels. The valuation tail k≥K has probability ≤2^(-K), so bounded-test-function convergence gives the exact atomic limiting law
```
Pr(Y=4^(-k-1))=2^(-k-1), k≥0.
```
All positive moments converge (the ratios are uniformly bounded), and E[Y^s]=1/(2·4^s−1). In particular mean1/7, second moment1/31; it is discrete, not a Rayleigh or uniform area law. More generally (n/N,k) converge jointly to an independent uniform[0,1] variable U and that geometric valuation, because each fixed valuation class is a single evenly spaced arithmetic progression. Thus t(n)/N² converges to U²·Y, and the mean is1/21. The 7/21 echo here is an exact moment identity, not a claim about the forbidden tournament H-values.

Conversely choose uniform visit time in a completed square 0..(r+1)²−1. Then j,k are independent uniform {0,..,r}. The arithmetic label L=2^k(2j+1) has exact mean
```
E L=(2^(r+1)−1)/(r+1) · (r+1)=2^(r+1)−1.
```
Its maximum is 2^r(2r+1), while log2 L/r converges to Uniform[0,1], since k/r does and log2(2j+1)/r→0 uniformly. The finer residual log2 L−k−log2(2r) converges to log2 U independently of k/r; U is uniform on (0,1). Thus uniform area in the visited plane is exponentially different from uniform ordinary integer labels. This is quantitative rather than pictorial, and describes why transporting raw measure through the dyadic address without its valuation sidecar is invalid.

One exact extra count: the number of labels ≤N inside a completed address square is
```
A(N,r)=Σ_(k=0)^r min(r+1, floor((floor(N/2^k)+1)/2)).
```
At N/r→α>0, A(N,r)/r tends to Σ_(k≥0) min(1,α/2^(k+1)); the sum's tail is bounded geometrically, and the floors cause no change in the limit. For α≤2 this is α; for 2^m≤α≤2^(m+1), m≥1, it is m+α/2^m. This gives the exact linear-scale transition across valuation layers.

Historical connections: the old A203069 bounded-displacement permutation is a useful hostile because this shell permutation is bijective but has unbounded displacement; S183's independent binary-window product law motivates keeping both coordinates before taking a limiting distribution; the Gauss-circle/1/8 wedge work distinguishes counting by area from counting by labels. KPS's Rule184 Ferrers first-creator clock S221 gives a related max-versus-area distinction; the current covering clock is quadratic rather than diagonal. No Collatz, Gilbreath or Chan–Pak proof follows from the traversal.
