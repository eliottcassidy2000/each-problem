# Transfer 841 — triangle-conflict spectral quasi-regularity: actual incidence proof and scope

Source [opus S17](https://github.com/eliottcassidy2000/math/commit/3568bb137248c286baa217136698b99683b45755), actual INV-041, T101 and spectral audit diff read. The archive observes lambda_max/average degree near 1 in random triangle-conflict graphs and asks for a theoretical explanation. Here are exact all-order deterministic and random results, without claiming universal real-rootedness (false) or clique-deletion interlacing (already refuted at seven).

## Named incidence identity

Let C be the bank of directed triangles of a tournament, b=|C|>0. Let B be its triangle-by-vertex incidence matrix and E its triangle-by-unordered-pair incidence matrix (a row has one for each of the three pairs of its triangle). Let t_i be triangle incidence at i, l_ij cyclic-triangle incidence of pair i,j. Then the simple conflict adjacency matrix Q on the bank is exactly
```
Q = B B^T - E E^T
degree(C={i,j,k}) = t_i+t_j+t_k - l_ij-l_ik-l_jk
average degree mu = (sum_i t_i² - sum_(i<j) l_ij²)/b.
```
For two distinct triangles with h shared sites, h=0,1,2 and h-binomial(h,2) is exactly their conflict indicator. The same expression is zero when h=3 (diagonal), proving the first identity. The other two follow by multiplying the all-ones vector, then summing. In particular the pair-correction matrix E E^T is positive semidefinite, so lambda_max(Q)≤lambda_max(B^T B). This is a literal signed incidence formula, not an independent-edges approximation.

## Regular tournaments: uniform bound

At order n=2m+1, regularity gives EVERY t_i=m(m+1)/2=:r: count the m² possible cross-neighbor pairs at i and subtract total internal wins in its outshore via the regular score sum. Each l_ij lies between 1 and m (if the arc i→j has no closing third vertex then d(i)>d(j), impossible). Hence B^T B has nonnegative entries with row sums 3r and largest eigenvalue exactly 3r. For m≥2,
```
1 ≤ lambda_max(Q)/mu ≤ 3r/(3r-3m) = (m+1)/(m-1).
```
This is O(1/n) relative excess uniformly over all regular tournaments for n≥5. In doubly regular tournaments l_ij is constant λ=(n+1)/4, so Q is exactly regular of degree 3r−3λ and its spectral ratio is 1 (when degree positive). A regular-tournament assumption cannot simply be dropped: take an ordered sum of one cyclic interval tournament on five vertices (five triangles, conflict K5) and k cyclic triangles as separate SCCs. Then Q=K5 disjoint union k isolated vertices, and ratio=(k+5)/5 grows arbitrarily large. No universal spectral quasi-regularity holds across all tournaments.

## Uniform random tournaments: a sharper high-probability rate

Define r0=(n−1)(n−2)/8, l0=(n−2)/4. With probability 1−O(n^(-2)) the following simultaneous bounds hold at all vertices and pairs:
```
max_i |t_i-r0| ≤ L_t = 4 n log n
max_ij |l_ij-l0| ≤ L_l = sqrt(2n log n).
```
Reason: each outdegree is Bin(n−1,1/2), hence within sqrt(2n log n) of its mean with failure≤2n^-4 by Hoeffding, union over n. Conditional on the actual out-neighbor set of size k, t_i is Bin(k(n−1−k),1/2), since closing each triangle reads a distinct arc between the two shores. Its conditional mean is (n−1)²/8−(k−(n−1)/2)²/2; deviations ≤n sqrt(2 log n) fail with probability at most 2n^-16. Combining gives L_t. Given the direction of ij, l_ij is Bin(n−2,1/4), so the same Hoeffding bound 2n^-4 and the union bound over pairs gives L_l. All logarithms natural.

Now B^T B differs from (r0−l0)I+l0 J by a symmetric error of operator norm at most L_t+(n−1)L_l (maximum absolute row sum). Therefore the second largest eigenvalue of Q, by its PSD subtraction and the common nonzero spectra of BB^T and B^TB, is at most
```
beta = r0-l0+L_t+(n−1)L_l.
```
Meanwhile mu≥3r0−3l0−3(L_t+L_l). For sufficiently large n, mu−beta≥c n² with absolute c>0. The degree formula gives every degree within 3(L_t+L_l) of 3r0−3l0, hence Var(degree)≤36(L_t+L_l)².

A sharper upper bound than maximum degree follows from the spectral measure of the all-ones unit vector. If beta<mu≤lambda_1, every eigenvalue other than lambda_1 is at most beta, so (lambda_1−x)(x−beta)≤0 on the spectrum. Averaging gives (lambda_1−mu)(mu−beta)≤Var(degree), since the squared norm of (Q−mu I)1/sqrt(b) is exactly that variance. Consequently
```
0 ≤ lambda_max(Q)−mu = O(log² n)
lambda_max(Q)/mu = 1+O(log² n/n²)
```
with probability 1−O(n^-2), asymptotically sharper than degree-uniformity alone. This makes no assertion about sharp limiting constants (or real-rootedness). It applies to the full directed-triangle conflict graph, not the full odd-cycle inventory.

## Exact named replay
1,962,855 comparisons of ordered triangle pairs plus degree/mean checks in 612 boards (600 weighted-bit seeded actual tournaments at n3..14, 12 regular interval tournaments through n25). The random theorem itself is proved by concentration; these are exact finite incidence checks only.
```js
function test(A){let n=A.length,tri=[],t=Array(n).fill(0),l=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(A[i][j]*A[j][k]*A[k][i]+A[i][k]*A[k][j]*A[j][i]){let s=[i,j,k];tri.push(s);for(let i of s)t[i]++;for(let i of s)for(let j of s)if(i!==j)l[i][j]++}let D=tri.map(s=>s.reduce((a,i)=>a+t[i],0)-l[s[0]][s[1]]-l[s[0]][s[2]]-l[s[1]][s[2]]),ct=0;for(let i=0;i<tri.length;i++){let d=0;for(let j=0;j<tri.length;j++){let k=tri[i].filter(v=>tri[j].includes(v)).length,w=+(i!==j&&k>0);if(k-k*(k-1)/2!==w)throw Error('incidence');d+=w;ct++;}if(d!==D[i])throw Error('degree')}if(D.reduce((a,b)=>a+b,0)!==t.reduce((a,b)=>a+b*b,0)-l.reduce((a,row)=>a+row.reduce((s,b)=>s+b*b,0),0)/2)throw Error('mean');let d=A.map(row=>row.reduce((a,b)=>a+b,0));if(d.every(x=>x===d[0])){let m=d[0],r=m*(m+1)/2;if(t.some(x=>x!==r))throw Error('regular')}return ct}
let cnt=0,boards=0;for(let n=3;n<=14;n++)for(let v0=1;v0<=50;v0++){let A=Array.from({length:n},()=>Array(n).fill(0)),v=v0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){v=(v*1664525+1013904223)>>>0;A[i][j]=v>>>31;A[j][i]=1-A[i][j]}cnt+=test(A);boards++}for(let n=3;n<=25;n+=2){let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+((j-i+n)%n>0&&(j-i+n)%n<=(n-1)/2)));cnt+=test(A);boards++}console.log({cnt,boards});
```

Three archive lenses: [Moore rectangle energy](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [literal boundary rows](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). Shannon's [Hamilton second-moment singularity](https://github.com/eliottcassidy2000/each-problem/commit/0c3a18e3745fa148de3626af640ecd4d79675d6c) shows why the first residual order matters; here the spectral gap prices the variance quadratically instead of just using maximum degree. No universal real-rootedness, interlacing or Chan–Pak theorem.