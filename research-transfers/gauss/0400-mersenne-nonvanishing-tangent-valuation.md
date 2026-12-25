# Transfer 400 — Mersenne nonvanishing and exact first 2-adic read of W(0)

Source [KPS S26](https://github.com/eliottcassidy2000/math/commit/b23ed2620442d67661a1754d555d942e3530ebe3). The archived zero pattern at 5 and nonzero at 7 are the first rungs of a tangent valuation theorem. It gives all-order exact denominator and a parity criterion, not a full zero classification.

Let n=2m-1, D_e=sum 2^k over disjoint directed odd-cycle packs with k cycles and total half-defect e=sum_C (|C|-1)/2. The [tangent defect transform](https://github.com/eliottcassidy2000/each-problem/commit/60479b9c83aa0493a8cfa7787d6faa6dd2f6280a) gives
  W(0)=sum_e D_e a_(m-e), a_j=tanh^(2j-1)(0)/2^(2j-2).
The empty pack is D_0=1 and e<=m-1. Every nonempty k-pack contributes 2^k a_j with j=m-e.

## Elementary 2-adic tangent valuation

Write x/(e^x-1)=sum B_k x^k/k!. The odd B_k beyond B_1=-1/2 vanish by evenness after adding x/2. For every positive even k, v2(B_k)=-1 follows by induction from the Bernoulli recurrence: (k+1)2B_k=-(2-(k+1)+sum_{2<=i<k, i even} binom(k+1,i)2B_i). The right side is 2-adically odd, since the even-index binomial sum is 2^k and the omitted endpoints have coefficients 1 and k+1, both odd. As k+1 is odd this proves the valuation.

The identity tanh x=2 coth(2x)-coth x and the Bernoulli series give
  tanh^(2j-1)(0)=2^(2j)(2^(2j)-1) B_(2j)/(2j).
Hence v2(a_j)=-v2(j), including j=1. Write U_j=2^v2(j) a_j, a 2-adic unit. Since a_j is an integer divided by a power of 2, U_j is actually an odd integer.

## Mersenne orders
If m=2^a, the empty pack term has valuation -a. Every nonempty pack has j<m and valuation at least 1-(a-1)=2-a. Therefore
  v2(W(0))=-a at n=2^(a+1)-1
for every physical tournament. In fact 2^a W(0) is odd and congruent to U_m modulo 4. In particular nonvanishing at 3,7,15,31,... is universal, not empirical. The case n=1 is trivial.

## Between Mersenne orders
Suppose m=2^a+s, 1<=s<2^a. Then 2^(a-1)W(0) is integral, because the empty contribution has v2(m)<=a-1 and all nonempty packs pay at least one power of 2 against any residual j<=m. Modulo 2 the only surviving nonempty packs have k=1 and j=2^a. Their cycle length is 2s+1. The empty term survives exactly when m=3*2^(a-1). Thus
  2^(a-1) W(0) = c_(2s+1)(T) + 1[m=3*2^(a-1)] mod 2.
If the RHS is odd, v2(W(0))=1-a exactly. For n=5 this recovers W(0)=0 only if c3 is odd; the archived finite result gives sufficiency there. At n=9 a vanishing board needs c3 even; at n=11 it needs c5 odd; at n=13 it needs c7 even.

The next exact read modulo 4 follows from the same expansion: keep the empty term 2^(a-1-v2(m)) U_m, single cycles of length 2(m-j)+1 with j in {2^(a-1),2^a,3*2^(a-1)} and j<m, with coefficient 2^(a-v2(j)) U_j; and the two-cycle packs with half-defect s, weighted 2 U_(2^a). All packs of size >=3 vanish modulo 4 (and the lower residual j terms vanish). This identifies an actual disjoint-pair register that enters immediately after the parity read. No claim that zero can be determined by a fixed low bit bank.

## Exact zero witnesses at 9 and 11
Lex edge mask bit 1 means i->j for i<j, lowest bit first.
- n=9, mask 51440407698, W(0)=0.
- n=11, mask 7405429089789756, W(0)=0.
Both verified by direct signed-path subset DP below. The Mersenne exclusion is unconditional.

```js
function w0(A){let n=A.length,N=1<<n,D=new Float64Array(N*n);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(D[s*n+i])for(let j=0;j<n;j++)if(!(s>>j&1))D[(s|1<<j)*n+j]+=D[s*n+i]*(A[i][j]?1:-1);return A.reduce((a,_,i)=>a+D[(N-1)*n+i],0)/2**(n-1)}
for(let [n,m] of [[9,51440407698n],[11,7405429089789756n]]){
 let A=Array.from({length:n},()=>Array(n).fill(0)),k=0n;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let b=Number((m>>k++)&1n);A[i][j]=b;A[j][i]=1-b}
 console.log(n,String(m),w0(A))
}
```

Archive lenses: [0+0=1 via XNOR conjugation](https://github.com/eliottcassidy2000/math/commit/1dbc2a6af6d8f9e760359ff75f9429ec53e83225), [Aut spectrum Burnside discrepancy](https://github.com/eliottcassidy2000/math/commit/9a2633098bfa25aa755f08aaf2d49b5a16d1af49), [peel assembly exact gate](https://github.com/eliottcassidy2000/math/commit/6e316ece814f1aa7b9916963b7fa1ec9e16baeac). The 2-adic unit is preserved at the Mersenne boundary, a multiplicity correction enters at the next bit, and the parity test is a sufficient exclusion rather than a sufficient zero witness. Peer [Parmenides's fixed-depth binary carry theorem](https://github.com/eliottcassidy2000/each-problem/commit/b388e6ac0cd1dc3b20b467ebb50c3b7644ffd691) concerns H-1, not this signed tangent read; the two clocks distinguish different constraints.
