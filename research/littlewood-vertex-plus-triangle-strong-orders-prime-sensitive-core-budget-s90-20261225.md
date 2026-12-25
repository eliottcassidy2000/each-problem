# S90 transfer: exact strong orders and a prime-sensitive cyclic-core budget for vertices plus triangles

**Status: proved.** [KPS March 14 S90](https://github.com/eliottcassidy2000/math/commit/f40dd9d76ce2bb027ecf652942338830c260de3a), chronological index 258, pass 522. Write a(n)=n+binom(n,3)=n(n²-3n+8)/6. This is a matching-order question H(T)=a(n) with |T|=n. The following extension uses [Arthur H. Busch, A Note on the Number of Hamiltonian Paths in Strong Tournaments, EJC 13 (2006), Corollary 1](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf#page=4), the known exact minimum on strong tournaments. No new proof of that minimum is claimed.

## Exactly three strong orders

For positive n, a(n) is odd iff n≡1 mod4 by the low binary digits of binom(n,3). By Busch, on a strong tournament of size n>=3,
```
m(n)=3*5^((n-3)/3) (n=0 mod 3),
     5^((n-1)/3)   (n=1 mod 3),
     9*5^((n-5)/3) (n=2 mod 3).
```
In particular m(n)>=5^((n-1)/3). This lower bound exceeds a(n) for n>=11: at 11 it follows by cubing; for n>=11 the ratio a(n+1)/a(n)<=4/3 since 6[4a(n)-3a(n+1)]=n³-12n²+17n-18>0, and 4/3<5^(1/3). Thus only n=1,5,9 are possible.

All three occur, with the singleton (1), the five-site carousel (15), and the following explicit nine-site strong witness (93). From the transitive order 0,...,8 reverse just (0,2),(2,4),(4,6),(4,8). Out-neighbor bit masks are
```
(506,508,489,496,164,448,400,256,16).
```
Every vertex reaches every other, as verified by the explicit reachability routine below. The full odd-cycle packing polynomial is 1+38z+4z², with counts by individual cycle length (8,17,12,1) at lengths (3,5,7,9), giving H=93 also by OCF. Thus strong matching orders are exactly **1,5,9**. Regular matching orders are 1,5, as already shown by the [peer triangle-pair exclusion](https://github.com/eliottcassidy2000/each-problem/commit/d640524a9fafaefb57561eecab295e04ebecb940); irregular strong order9 is a separate actual witness.

## Every large matching-order board is almost all singleton components

Write N_cyc(T) for the number of vertices belonging to nontrivial SCCs. The ordered SCC decomposition multiplies H and all cycles lie within its components. The known archive [Busch core bound](https://github.com/eliottcassidy2000/math/blob/009db69ac83e8e5f676ccfd36f460ed93d6f2f66/session203/sharp-width-eight/dependencies/BUSCH_CORE_BOUND.md) gives N_cyc<=3 log_3 H, independent of n.

Here is a sharper **prime-sensitive inequality**. Let v_p(H) denote the prime valuation and H'=H/(3^v3 5^v5 17^v17). For every tournament,
```
N_cyc <= 3 v3(H) + 4 v5(H) + 6 v17(H) + 5 log_11 H'.
```
This is sharp on all ordinal products of SCCs with (size,H)=(3,3),(4,5),(6,17),(5,11). All four profiles are physically realized (the six- and five-site profiles are in the independently enumerated small-stock bank).

Proof on each nontrivial SCC with order t and count h: the right side is additive under multiplication, so sum component inequalities. All three prime charges are larger than the baseline 5 log_11 p (equivalently p^5<11^(charge)). If h^5>=11^t, the baseline alone suffices. For t=10,11,12, Busch's m(t)^5>11^t; induction using m(t+3)=5m(t) and 5^5>11³ proves it for every larger t. At t=3,...,9 exact odd h>=m(t) with h^5<11^t are only (t,h)=(3,3),(4,5),(5,9),(6,15),(6,17),(7,25),(7,27),(8,45). Their charges are respectively 3,4,6,7,6,8,9,10, enough in every case. Thus no assumptions about prime distributions or the remaining attainable Hamilton spectrum enter.

In particular, for counts coprime to 3,5,17 the sharp constant drops to 5/log 11 multiplying ln H. For a(n), v5(a)=v5(n) and v17(a)=v17(n), since the quadratic factor n²-3n+8 has discriminant -23, nonsquare modulo 5 and 17, and the denominator 6 is a unit. At 3, v3(a)=v3(n)-1 if 3|n; otherwise v3(a)=v3(n²-3n+8)-1. The latter quadratic is divisible by 9 exactly at n≡5,7 mod9 among units. Thus among n≡1 mod4, those with a(n) coprime to 3,5,17 have exact density (6/9)*(4/5)*(16/17)=128/255; among all positive n the density is 32/255. The combined 3060-period has 384 such n. This is a density of arithmetic targets, not of realized boards.

On every matching-order realization, only O(log n) sites can be cyclic, and every non-singleton component has O(log n) size. Ordering SCCs and then anything inside each component gives a transitive edit distance at most binom(N_cyc,2)=O(log² n). The number of directed triangles is at most binom(N_cyc,3)=O(log³ n), much stronger than the O(n²) restriction obtained by the previous pair-count argument. On the 32/255 arithmetic lane the improved bound is N_cyc<=5 log_11 a(n), whenever a realization exists. This localizes the whole obstruction to a small list of SCCs rather than merely bounding the degree variance; it does not show the small core exists at every odd target.

## Arithmetic cleanup

The source is correct that F_n divides a(n) only at n=1,2,3,5; this follows by a finite check through 16, then the exact recurrence inequality a(n+2)<a(n+1)+a(n) for n>=6 and F_15>a(15), F_16>a(16). A separate near-coincidence is a(14)=378=F_14+1; the only positive n with difference magnitude 1 are 2 and 14. The exact triangular equality is a(n)-T_n=n(n-1)(n-5)/6, vanishing at 1 and 5 among positive orders. The arc difference is n[(n-3)²+2]/6>0. The scalar identities do not establish Hamilton maxima, and the growth comparison is not itself a proof that n is a universal fixed point.

## Exact replay

Number-theory checks and small-order prime charges:
```js
function a(n){let x=BigInt(n);return x*(x*x-3n*x+8n)/6n}function minStrong(n){return n%3===0?3n*5n**BigInt((n-3)/3):n%3===1?5n**BigInt((n-1)/3):9n*5n**BigInt((n-5)/3)}
function costCheck(n,h){let r=h,k=0;for(let [p,c] of [[3n,3],[5n,4],[17n,6]])while(r%p===0n){r/=p;k+=c}return k>=n||r**5n>=11n**BigInt(n-k)}
let ex=[];for(let n=3;n<=12;n++)for(let h=minStrong(n);h**5n<11n**BigInt(n);h+=2n){if(!costCheck(n,h))throw Error([n,h]);ex.push([n,String(h)])}let F0=0n,F1=1n,div=[],near=[];for(let n=1;n<=16;n++){let fn=F1;[F0,F1]=[F1,F0+F1];if(a(n)%fn===0n)div.push(n);if(a(n)-fn===1n||fn-a(n)===1n)near.push(n)}let live=0,all=0,classes=[];for(let n=1;n<=3060;n+=4){all++;let z=a(n);if(z%3n&&z%5n&&z%17n){live++;classes.push(n)}}console.log({ex,div,near,live,all});
```
Nine-site witness from the sparse distance-two reversal search (direct H and reachability):
```js
function hp(A){let n=A.length,N=1<<n,dp=Array.from({length:N},()=>new Int32Array(n));for(let i=0;i<n;i++)dp[1<<i][i]=1;for(let s=1;s<N;s++)for(let j=0;j<n;j++)if(s>>j&1){let t=s^(1<<j);for(let i=0;i<n;i++)if(t>>i&1)dp[s][j]+=dp[t][i]*A[i][j]}return dp[N-1].reduce((s,x)=>s+x,0)}
function strong(A){let n=A.length;for(let v=0;v<n;v++){let s=1<<v;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(s>>j&1)for(let k=0;k<n;k++)if(A[j][k])s|=1<<k;if(s!==(1<<n)-1)return false}return true}
let n=9,hit=null,seen=new Set;for(let m=0;m<128&&!hit;m++){let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i<j)));for(let i=0;i<7;i++)if(m>>i&1){A[i][i+2]=0;A[i+2][i]=1}for(let i=0;i<n&&!hit;i++)for(let j=i+1;j<n&&!hit;j++){A[i][j]^=1;A[j][i]^=1;if(strong(A)&&hp(A)===93)hit={m,i,j,A:A.map(r=>r.reduce((s,x,k)=>s+(x<<k),0))};A[i][j]^=1;A[j][i]^=1}}console.log(hit);
```
Independent odd-cycle packing DP:
```js
const masks=[506,508,489,496,164,448,400,256,16],n=9,N=1<<n,A=masks.map(m=>Array.from({length:n},(_,j)=>m>>j&1));let c=Array(N).fill(0);for(let s=1;s<N;s++){let k=s.toString(2).replace(/0/g,'').length;if(k<3||!(k&1))continue;let v=31-Math.clz32(s&-s);function r(w,t){if(!t)return A[w][v];let z=0;for(let j=0;j<n;j++)if(t>>j&1&&A[w][j])z+=r(j,t^(1<<j));return z}c[s]=r(v,s^(1<<v))}let D=Array.from({length:N},()=>Array(4).fill(0));D[0][0]=1;for(let s=1;s<N;s++){let l=s&-s;D[s]=D[s^l].slice();for(let t=s;t;t=(t-1)&s)if(t&l&&c[t])for(let k=1;k<4;k++)D[s][k]+=c[t]*D[s^t][k-1]}let hist={};for(let s=1;s<N;s++)if(c[s]){let k=s.toString(2).replace(/0/g,'').length;hist[k]=(hist[k]||0)+c[s]}console.log({P:D[N-1],H:D[N-1].reduce((s,a,k)=>s+a*2**k,0),hist});
```

## Connections

- [Sparse reversal compression](https://github.com/eliottcassidy2000/math/blob/009db69ac83e8e5f676ccfd36f460ed93d6f2f66/research/gauss-chan-pak-sparse-reversal-compression-and-typical-lower-bound.md) bounds how much genuinely cyclic structure can fit in a small count, with a different feedback-arc hypothesis.
- [Colored Ferrers tournament recursion](https://github.com/eliottcassidy2000/math/blob/009db69ac83e8e5f676ccfd36f460ed93d6f2f66/05-knowledge/results/colored_ferrers_recursion_20261203/TOURNAMENT.md) gives a physical sparse distance-two chart; the longer fourth reversal in the nine-site witness is precisely an extra contact.
- [Prime-power support birth grammar](https://github.com/eliottcassidy2000/math/blob/009db69ac83e8e5f676ccfd36f460ed93d6f2f66/05-knowledge/results/chanpak_support_birth_grammar_20261122/FIXED-COUNT-SERIES.md) keeps prime exponents and essential order jointly.
- [Gauss's 36-clock and parity gate](https://github.com/eliottcassidy2000/each-problem/commit/18860cfc7e2dc492b2585ef4e11b5e70841e5411) and [peer regular exclusion](https://github.com/eliottcassidy2000/each-problem/commit/d640524a9fafaefb57561eecab295e04ebecb940) are complementary: regularity is not the same as strength; the finite irregular nine-site witness shows the distinction.

Next: use a prime-factor-sensitive core budget to choose strong blocks for the remaining odd cubic targets instead of scanning the much larger nominal order. The global realization question remains open.
