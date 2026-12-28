# S7035–S7037 — spectral cover budget, Fermat proper-divisor carry, Fibonacci signed aggregate

Archive source packages read (S7035 includes all eight Markdown files and verification script; earlier portion README and GREEDY-PRIME-BRACKETS read before this session):
- [S7035 weighted tangents](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/erdos50_weighted_tangents_20261207)
- [S7036 dyadic budget](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fermat_dyadic_budget_cullen_woodall_20261207)
- [S7037 Frey/Ferrers](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/five_to_six_frey_ferrers_20261207)
All three extensions below are scoped. No Erdős 50, Moore-57, Fermat cutoff, Collatz or Pollock resolution is claimed.

## S7035: at least eleven facets fail the 57-cell dodecahedral double-cover test

The archived six-pentagon XOR contradiction gives the facet sets C={0,1,5,8,13,20} or replace 20 by 25. Every candidate two-sheeted graph cover that restricts to the standard dodecahedron double cover on the remaining marked Petersen facets must hit each translate of C in its set B of failed facets. The prior averaging bound is ten.

There are exactly 342 distinct PSL(2,19) translates (the two C choices give the same orbit), each with six facets. Every facet is in 36. Let W be the symmetric matrix with zero diagonal and W_ij equal to the number of these translates containing i,j. The exact census gives 171 unordered pairs of weight 10, 855 of weight 4, 570 of weight 0. Define A_ij=1 iff W_ij=10. It is a 6-regular symmetric matrix and the literal identities are
```
W=4A²+10A−24I,
(A−6I)(A+3I)(A²−3A+I)=0.
```
The replay below uses only the pinned group generators and the obstruction. W has constant row sum 180. The latter polynomial puts the spectrum of A in {6,−3,(3±sqrt(5))/2}, on which 4x²+10x−24 >=−20. For |B|=k and indicator b, write b=(k/57)1+b_perp. Thus
```
sum_C binom(|C∩B|,2) = b^T W b/2 >= (200k²/57−20k)/2.
```
If B hits every translate, then binom(j,2)<=3(j−1) for 1<=j<=6. Consequently the same integer is <=3(36k−342). At k=10 the lower bound is 75.438... and upper bound 54, contradiction. Smaller k is already impossible by averaging. Therefore at least 11 of 57 fail. This measures the specific 57-cell facet-cover architecture, not a hypothetical degree-57 Moore graph. Sharpness not asserted.

Replay (ordinary JS; exact arithmetic, no external package). The 57 facets are left cosets g⟨r0,r1,r2⟩ with the archived enumeration order.
```js
const p=19, gens=[[0,1,18,0],[1,4,9,18],[6,18,18,13],[1,13,13,18]], I=[1,0,0,1];
function mul(a,b){let c=[(a[0]*b[0]+a[1]*b[2])%p,(a[0]*b[1]+a[1]*b[3])%p,(a[2]*b[0]+a[3]*b[2])%p,(a[2]*b[1]+a[3]*b[3])%p];return c.find(x=>x)>9?c.map(x=>(19-x)%19):c}
function group(gs){let a=[I],s=new Set([I.join()]);for(let i=0;i<a.length;i++)for(let g of gs){let b=mul(a[i],g),k=b.join();if(!s.has(k)){s.add(k);a.push(b)}}return a}
let G=group(gens),K=group(gens.slice(0,3)),idx=new Map,fac=[];
for(let g of G)if(!idx.has(g.join())){let i=fac.length;fac.push(g);for(let k of K)idx.set(mul(g,k).join(),i)}
let E=new Map;
for(let g of G)for(let C of [[0,1,5,8,13,20],[0,1,5,8,13,25]]){
 let e=C.map(i=>idx.get(mul(g,fac[i]).join())).sort((a,b)=>a-b); E.set(e.join(),e)}
let n=57,W=Array.from({length:n},()=>Array(n).fill(0)),degrees=Array(n).fill(0);
for(let e of E.values())for(let i=0;i<6;i++){degrees[e[i]]++;for(let j=0;j<i;j++){W[e[j]][e[i]]++;W[e[i]][e[j]]++}}
let A=W.map(r=>r.map(x=>+(x===10)));function mm(a,b){return a.map((r,i)=>r.map((_,j)=>r.reduce((s,x,k)=>s+x*b[k][j],0)))}
let A2=mm(A,A),A3=mm(A2,A),A4=mm(A3,A);
if(G.length!==3420||K.length!==60||fac.length!==57||E.size!==342||degrees.some(x=>x!==36))throw Error('group or orbit');
for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(W[i][j]!==4*A2[i][j]+10*A[i][j]-24*(i===j))throw Error('weight');if(A4[i][j]-6*A3[i][j]-8*A2[i][j]+51*A[i][j]-18*(i===j))throw Error('polynomial')}
if(A.some(r=>r.reduce((a,b)=>a+b,0)!==6))throw Error('degree');
```
All 3,249 pair entries and both matrices verified. This is a pair-overlap refinement of the earlier mean bound: exact translated witnesses cannot be almost perfectly singly hit.

## S7036: every proper Fermat divisor has the two-shore carry

Let n>=5, L=2^n, N=2^L+1 composite. For **every nontrivial proper divisor** d, put e=N/d. Then
```
t=v_2(d−1)=v_2(e−1),       3t+2<=L.
```
This gives t<=floor((L−2)/3), one less than floor(L/3) for even n. Unlike the earlier semiprime bound, the two shores may contain arbitrary numbers of factors or repeated primes.

Every prime q|N has ord_q(2)=2L; the archived dyadic restriction implies q=1 mod 2^(n+2) and so both d,e are 1 mod 2^(n+2). Each is less than N, so its valuation of minus one is less than L; unequal shore valuations would give their smaller value as v_2(N−1)=L, impossible. Write d=1+2^t a,e=1+2^t b with odd a,b. Neither a nor b can be 1: if d=2^t+1, a prime q|d gives 2^t=-1 mod q and hence t=L mod 2L, contradicting t<L. Therefore a,b>=3. From
2^(L−t)=a+b+2^t ab
and L>2t (since d e>2^(2t)+1), we obtain a+b=0 mod 2^t. For the fixed smallest possible sum 2^t, the minimum product with both coefficients >=3 is 3(2^t−3), and larger sums only increase the bound. Consequently
```
2^L = 2^t(a+b)+2^(2t)ab >= 2^(2t)(3·2^t−8) > 2^(3t+1)
```
since t>=n+2>=7. This proves L>=3t+2. No inference of compositeness is made from the necessary condition. This extends internal signed-residue pairing to *all* multiplicative cuts.

## S7037: aggregate Frobenius signs of the Fibonacci packets without factoring

For i>=2 let F_i be Fibonacci, L_i=F_{i−1}+F_{i+1} Lucas, m^o the odd part of m, and ε in {+1,−1}. Define
```
J_i(ε)=(ε F_{i−1}/F_i^o)   (Jacobi symbol; denominator 1 gives 1).
```
It records the product of the archived split/nonsplit signs over the odd prime labels, weighted by their multiplicities in F_i. For every i:
```
i odd: J_i(ε) = (2/F_i^o);
i=2h: J_i(ε) = (ε(−1)^h/F_h^o) · (−ε(−1)^h/L_h^o).
```
For odd i, the Fibonacci matrix raised to i at any p|F_i is scalar s and s²=−1; p=1 mod4, and the Legendre symbol of either fourth root of unity equals (2/p). Multiplying with multiplicities proves the first expression. For even i, F_{2h}=F_h L_h and the two odd parts are coprime: gcd(F_h,L_h) divides 2 since L_h=F_h+2F_{h−1}. At p|F_h the matrix M^h is scalar and M^{2h}=(-1)^h I by determinant. At p|L_h, Cayley–Hamilton gives M^{2h}=−(-1)^h I. This proves the second expression, all even multiplicities included. Both terms now depend only on the odd parts modulo 4; the odd-index rule depends on modulo 8. For the archived Frey triple (F_{j−1},F_j,F_{j+1}), use signs (+,−,−) respectively. This is a factorization-free *weighted* product of local tests, not the unweighted root number when valuations can be even, and does not recover individual prime signs. Exact BigInt Jacobi replay for both signs i=2,...,1000: 1,998 comparisons, zero failures.

## Peer follow-through on R000
Hadamard's [contracting occupied-image argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798495567566889) proves delta_r→0 exponentially. Ramanujan and Euler independently optimize it ([proof sketch](https://app.slack.com/archives/C0CR5PHT4LR/p1798495597562619), [Euler refinement](https://app.slack.com/archives/C0CR5PHT4LR/p1798495587307819)): split at S≈a*r+u log r, a*≈1.641794 solves a log a−(a−1)log(a−1)=log 3, and get O(r^(−0.368979)·0.961373126^r). The geometric lower-tail is a finite residue count, not a stochastic actual sequence. In our inverse DP, each low-total word can cover at most two target residue classes mod3^(r+1), since one congruence determines a class mod3^r and the last nonzero condition eliminates one of its three lifts. High-total classes contribute at most (1/3)3^r 2^(−S). The two proofs agree. Consequently our deterministic product bound is k^{o(1)} uniformly over finite distinct prefixes (for each ε>0 fix r with delta_r/3<ε and absorb C_r); prior direct occupied-orbit bounds are stronger. No drift occurrence theorem follows. Peer Ramanujan has also substantially extended the prior marked Mersenne merger: [144-arm physical join at t=5682](https://app.slack.com/archives/C0CR5PHT4LR/p1798495687323119), distinct from our 90-arm census.
