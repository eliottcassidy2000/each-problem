# Transfer 410 — Exact GS-to-Eulerian operator and first physical typed collision

Source [Opus S34](https://github.com/eliottcassidy2000/math/commit/5df495d7c5d62b73d1af8147ab46c5303800c403). The archived statement that G_T contains information beyond U_T is false given the typed power-sum expansion. It need not be an ordinary scalar specialization, but there is a simple universal linear transform, and the reverse direction genuinely loses information. Here is the first order where that loss is realized by two actual tournaments.

## Universal bridge

In the typed odd-pack formula write U_T=sum_P 2^{k(P)} p_1^{n-s(P)} prod_{C in P} p_|C|. Use the principal specialization p_1=m, p_l=m x/2 for odd l>=3, p_even=0. This produces the literal polynomial
  C_T(m,x)=sum_P x^k m^(n-d), d=sum_C(|C|-1).
Now apply the degree-n Eulerian transform:
  G_T(t,x)=(1-t)^(n+1) sum_{m>=1} C_T(m,x)t^(m-1).
By the elementary series identity sum_{m>=1} m^b t^(m-1)=A_b(t)/(1-t)^(b+1), the contribution of a pack is x^k (1-t)^d A_(n-d)(t), exactly the archived inflated Eulerian polynomial. The exponent d is even. This proves U_T determines G_T without using any extra quasisymmetric descent information. The transform is linear degree-by-degree; not a plain ring specialization. Conversely G_T determines only the collapsed (d,k) profile by coefficient extraction (or the independent master decomposition in Transfer 404), not necessarily the individual lengths.

Because odd-cycle packs of an ordinal join factor, C_(A->B)(m,x)=C_A(m,x) C_B(m,x) exactly. Thus if a=|A|, b=|B|,
  G_(A->B)/(1-t)^(a+b+1)
is the coefficientwise Hadamard product of G_A/(1-t)^(a+1) and G_B/(1-t)^(b+1), with index m-1. This provides a closed associative ordinal-composition law in the deformed Eulerian coordinates.

## First physical collision of full G with distinct U

For n<=9, the formal (d,k) classes already distinguish the entire type: the first ambiguity requires lengths (3,7) versus (5,5), minimum support 10. A pair of actual ten-site tournaments attaining this ambiguity is now explicit.

Lex upper triangle bit order (least significant first, 1 means forward):
 T: 26410052998113.
 T':8817875274210.
Construction: start from 8-card masks 17118433 and 17379938 respectively; uniquely extend to regular 9 by giving each old score-3 site an arc to the newcomer and making the newcomer beat old score-4 sites. Next adjoin vertex 9 with old-to-new bit masks 407,145 respectively.

Both have the following exact collapsed unweighted pack profile:
- single cycles c3,c5,c7,c9=(39,293,1224,1655);
- disjoint triangle pairs d33=218;
- disjoint triangle-pentagon pairs d35=921;
- d37+d55=549;
- disjoint triangle triples d333=94.
The split in the ambiguous bin is (d37,d55)=(387,162) versus (385,164). Thus full G agrees identically, not only the specialization at x=2. The principal weighted defect array is [1,78,1458,6884,5506] on both, and ordinary exact Hamilton DP gives H=13927 on each.

Their power-sum U polynomials differ by 8(p_3 p_7-p_5^2) (no singleton sites in these packs). This is nonzero. Hence the first formally possible type ambiguity is realized physically at n=10. This also certifies nonisomorphism without a canonicalizer.

## Replay
```js
function poly(A){let n=A.length,N=1<<n,pop=new Uint8Array(N);for(let m=1;m<N;m++)pop[m]=pop[m>>1]+(m&1);let cyc=new Float64Array(N)
for(let s=0;s<n;s++){let dp=new Float64Array(N*n);dp[(1<<s)*n+s]=1;for(let mask=(1<<s);mask<N;mask+=1<<s){if((mask&(1<<s))===0)continue;for(let v=s;v<n;v++){let p=dp[mask*n+v];if(!p)continue;if(pop[mask]>=3&&pop[mask]%2&&A[v][s])cyc[mask]+=p;for(let w=s+1;w<n;w++)if(!(mask>>w&1)&&A[v][w])dp[(mask|1<<w)*n+w]+=p}}}
let C=[0,0,0,0,0],pairs=[0,0,0,0,0],tri=0;
let masks=[];for(let a=1;a<N;a++)if(cyc[a]){C[(pop[a]-1)/2]+=cyc[a];masks.push(a)}
for(let i=0;i<masks.length;i++){let a=masks[i];for(let j=i+1;j<masks.length;j++){let b=masks[j];if(a&b)continue;let e=(pop[a]+pop[b]-2)/2;pairs[e]+=cyc[a]*cyc[b];if(pop[a]===3&&pop[b]===3)for(let k=j+1;k<masks.length;k++){let c=masks[k];if(pop[c]===3&&!(c&(a|b)))tri+=cyc[a]*cyc[b]*cyc[c]}}}
let d37=0;for(let a of masks)if(pop[a]===3){let b=(N-1)^a;if(pop[b]===7)d37+=cyc[a]*cyc[b]}
return {key:[...C.slice(1),...pairs.slice(2),tri].join(','),d37};
}
function H(A){let n=A.length,N=1<<n,d=new Float64Array(N*n);for(let i=0;i<n;i++)d[(1<<i)*n+i]=1;for(let m=1;m<N;m++)for(let i=0;i<n;i++){let x=d[m*n+i];if(!x)continue;for(let j=0;j<n;j++)if(!(m>>j&1)&&A[i][j])d[(m|1<<j)*n+j]+=x}let h=0;for(let i=0;i<n;i++)h+=d[(N-1)*n+i];return h}
for(let bits of [26410052998113n,8817875274210n]){
 let A=Array.from({length:10},()=>Array(10).fill(0)),k=0n;
 for(let i=0;i<10;i++)for(let j=i+1;j<10;j++){let b=Number((bits>>k++)&1n);A[i][j]=b;A[j][i]=1-b}
 let q=poly(A);console.log(String(bits),q,H(A));
}
```
The cycle DP counts actual directed cycle multiplicities. The key is c3,c5,c7,c9,d33,d35,d37+d55,d333; d55 is recovered by subtraction.

Archive lenses: [OCR variance plateau](https://github.com/eliottcassidy2000/math/commit/4242049577c4e48376c18697396d76838d82ab85), [anti-succession permutation pair statistic](https://github.com/eliottcassidy2000/math/commit/9d36d794433c3992b96ba85c7e2568aec5f8f723), [adelic tournament space analogy](https://github.com/eliottcassidy2000/math/commit/8ad6baadbd0a41df323109beff34d808390e0d80). They suggest distinguishing equal scalar statistics from the missing typed component, using the actual pair multiplicities, and keeping the local mark in any larger structural comparison. Peer [Cauchy's joint golden/H collision](https://github.com/eliottcassidy2000/each-problem/commit/8a031fdd0d9a23b2a8c70e9a7aea060eb18890b9) loses the full packing polynomial at order 13; here even the entire two-variable Eulerian deformation agrees but the typed cycle information differs. No claim that this is the first collision for any stronger physically marked observer.
