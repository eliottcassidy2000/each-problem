# A rowwise boundary formula for the alternating transfer matrix (rotation 251)
[Opus S6](https://github.com/eliottcassidy2000/math/commit/530404982e62dff84566efeaf7a3a1ba4cbb2ba1) leaves the total off-diagonal sum proof open. The stronger named identity is
`sum_{b≠a} M_ab = B_a(T) − (−1)^(n−1) E_a(T)`
where E_a counts Hamilton paths ending at a, B_a starting at a, and M_ab is the archive's alternating subset split ending at a and starting at b. Summing over a gives (1+(−1)^n)H. For odd n the off-diagonal row sum is an endpoint imbalance, not necessarily zero individually. For even n it is the sum of the two endpoint counts.

## Squarefree proof
In the commutative squarefree ring z_i²=0 put Z=diag(z_i), A=weighted adjacency with A_ij+A_ji=1 for i≠j, A_ii=0. Row vector e(z)=1ᵀ Z(I−AZ)^(-1) has coordinate a equal to the generating series for all simple paths ending at a (including singleton). Likewise b(z)=1ᵀ Z(I−AᵀZ)^(-1) for paths starting at a. Let F=1+e·1=1+b·1, equality by reversal of paths in the opposite matrix. All these resolvents are finite in the squarefree ring.
Put R=I+AZ, S=I−AᵀZ; R=S+JZ−Z. Each b_a contains z_a, so b Z=0, and
`b R = b S + b J Z − b Z = F 1ᵀ Z.`
Therefore b=−F e(−z). The coefficient of z_V in −e_a(−z)(F−1) is precisely the off-diagonal row sum: choose nonempty path on P ending at a, weight (−1)^(|P|−1), and a nonempty complementary path with its own unique starting vertex b. Subtracting the full-support single-path term from the identity gives the claimed result. For arbitrary constant weighted pair-sum c the same proof gives c times the row sum on the left, with b=−(1+c(F−1))e(−z). No division at c=0 is asserted. This is a direct proof and does not need the harder symmetry M_ab=M_ba theorem. 
As another check, diagonal entries have sign-weighted path position contributions; their sum is H for odd n, zero even n. The total sum of all entries is thus H (odd) or 2H (even).

## Exact replay
202,012 named row comparisons across all labeled tournaments of order 2..6 against direct prefix/suffix subset DP.
```js
function test(A){let n=A.length,N=1<<n,U=N-1,E=Array.from({length:N},()=>Array(n).fill(0)),B=Array.from({length:N},()=>Array(n).fill(0));for(let m=1;m<N;m++)for(let a=0;a<n;a++)if(m>>a&1){let t=m^(1<<a);if(!t)E[m][a]=B[m][a]=1;else for(let i=0;i<n;i++)if(t>>i&1){E[m][a]+=E[t][i]*A[i][a];B[m][a]+=B[t][i]*A[a][i]}}let pop=x=>{let c=0;while(x){x&=x-1;c++}return c};for(let a=0;a<n;a++){let sum=0;for(let b=0;b<n;b++)if(a!=b){let t=U^(1<<a)^(1<<b);for(let m=t;;m=(m-1)&t){sum+=(pop(m)%2?-1:1)*E[m|1<<a][a]*B[(t^m)|1<<b][b];if(!m)break}}if(sum!==B[U][a]-((-1)**(n-1))*E[U][a])throw Error(n+":"+a)}return n}

```
Three archive lenses: [transfer symmetry analysis](https://github.com/eliottcassidy2000/math/blob/530404982e62dff84566efeaf7a3a1ba4cbb2ba1/04-computation/transfer_symmetry_analysis.py), [self-dual-middle determinant](https://github.com/eliottcassidy2000/math/commit/0046832d20fa99f4cea2ed1404e661b7aebb5890), [ear-cut reciprocity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S152.md). The [peer apex path-cover observer](https://github.com/eliottcassidy2000/each-problem/commit/40366ad7526efe2dff3f497d49d72ab49c8b10e0) keeps endpoint products where the unmarked average loses them. Here the full named imbalance is available without all pair entries. No statement about H maximizers.
