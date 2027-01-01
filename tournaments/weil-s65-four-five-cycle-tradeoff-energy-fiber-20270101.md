# S65 transfer: the exact four/five-cycle tradeoff and first energy-fiber collision

Source: [opus 2026-03-12 S65 actual receipt](https://github.com/eliottcassidy2000/math/commit/09b4031f367f1691e2a7ef321fed903351ec61f1), archive index 209. The source claims increasing interval/Paley cycle ratios and an energy-to-Hamilton causal chain but explicitly leaves the cycle-disjointness step open. Here is an exact counterweight, including the correction of the scalar energy register. It does not assert global Hamilton maximization.

Let T be ANY regular tournament of order n=2m+1. Let A be the 0/1 adjacency and S=A-A^t. Since A=(J-I+S)/2, S1=0 and J commutes with S. On 1-perp the eigenvalues of A are (-1 +/- i c_j)/2, j=1..m, c_j nonnegative. The squared moment sum c_j^2=mn follows from the Frobenius norm of S. Write Q=sum c_j^4. Closed directed walks of length four or five are simple cycles: repetition would cut off two nonempty directed closed walks, each of length at least three. Thus
4 c_4(T)=m^4+(m-6mn+Q)/8,
5 c_5(T)=m^5+(-m+10mn-5Q)/16,
where c_l(T) counts directed cycles up to cyclic rotation. Eliminating Q gives the universal exact law

c_5(T)+2c_4(T)=m(m-1)(m+1)(m+2)(2m+1)/10.

Consequently if regular T,T' have different four-cycle counts, their five-cycle counts run in the OPPOSITE direction, precisely twice the gap. This refutes monotonicity of the full length-ordered ratio whenever the interval and Paley example have differing energy.

For a skew connection set D of size m in an abelian group of odd order n, let E=sum_t |D intersect (D+t)|^2. Put f(chi)=sum_{a in D}chi(a). Parseval gives sum |f|^4=nE. Nontrivial conjugate characters have Re f=-1/2, hence c_j^2=4|f|^2-1. Removing the trivial contribution m^4 and using the second moment gives Q=8(nE-m^4)-4m(m+1)+m. The actual normalized spectral-energy IPR is Q/(mn)^2, so at fixed n,
Delta c_4=n Delta E/4, Delta c_5=-n Delta E/2.
The archived formula had inconsistent normalizations (the choice of full skew or one eigenvalue per conjugate pair matters); the displayed formula uses one magnitude per pair. For interval vs Paley at 7 the four/five counts are 28/28 vs 21/42, and at 11 are 220/484 vs 165/594. This is not a general monotone cycle expansion.

## Named packing fiber
A=[1,11,3,4,5,6] and B=[12,11,3,9,5,6] on Z/13 both have E=118, first cycle counts (c3,c4,c5,c6)=(91,364,1456,5265), and all ordered triangle overlap bins (3458,4004,728,91). The old [order-13 overlap collision](https://github.com/eliottcassidy2000/each-problem/commit/8c22bf70e74fb0541b4ffd7ea63cc2927180b0c7) already establishes that these pair statistics lose cubic correction information. The new read here is the complete signed-free odd-cycle packing polynomial:
P_A=1+633886 z+439504 z^2+78065 z^3+2093 z^4;
P_B=1+639580 z+443794 z^2+77493 z^3+1911 z^4.
The second board wins P(2) by 21060, yet LOSES the highest two packing coefficients. Even the ordering of higher disjoint-cycle counts is not uniform. Length seven is the first cycle-count split (17134 vs 17030), which actually favors the first board; the Hamilton gap goes the other way. H_A=3683797, H_B=3704857, independently checked by literal Hamilton DP as well as packing polynomial. This is a verified finite obstruction to recovering H from E even in this circulant class, not a conjecture about extremizers.

Exhausting all 126 skew sets of odd cyclic order 3,5,7,9,11,13 gives energy-fiber counts 1,1,2,3,4,5 respectively; different H within an energy fiber first occurs at 13. The script uses exact integers within the JS safe range in these orders. All cycle/packing counts are computed from named masks. Complement and Fourier registers cannot replace them.

```js
function survey(n,A){
const N=1<<n,out=Array.from({length:n},(_,i)=>A.reduce((z,d)=>z|1<<((i+d)%n),0)),C=new Float64Array(N),hist=Array(n+1).fill(0),pop=new Uint8Array(N);for(let s=1;s<N;s++)pop[s]=pop[s>>1]+(s&1);
for(let root=0;root<n;root++){let r=1<<root,dp=new Float64Array(N*n);dp[r*n+root]=1;for(let s=r;s<N;s+=2*r){if((s&(r-1))!==0)continue;for(let i=root;i<n;i++){let v=dp[s*n+i];if(!v)continue;if(i!==root&&(out[i]&r))C[s]+=v;let x=out[i]&~s&~(r-1);while(x){let b=x&-x;x-=b;let j=31-Math.clz32(b);dp[(s|b)*n+j]+=v;}}}}
for(let s=1;s<N;s++)hist[pop[s]]+=C[s];
const W=Array.from({length:N},()=>Array(Math.floor(n/3)+1).fill(0));W[0][0]=1;
for(let s=1;s<N;s++){let r=s&-s;W[s]=W[s^r].slice();for(let sub=s;sub;sub=(sub-1)&s){if(!(sub&r)||!(pop[sub]&1)||!C[sub])continue;for(let j=1;j<W[s].length;j++)W[s][j]+=C[sub]*W[s^sub][j-1]}}
let tris=[];for(let s=1;s<N;s++)if(pop[s]===3&&C[s])tris.push(s);
let bins=Array(4).fill(0);for(const a of tris)for(const b of tris)bins[pop[a&b]]++;
return {hist,pack:W[N-1],H:W[N-1].reduce((v,c,j)=>v+c*2**j,0),trianglePairBins:bins};
}
let checks=0;
for(let n=3;n<=13;n+=2){
 let m=(n-1)/2,bank=new Map(),e0=null,c0=null;
 for(let t=0;t<1<<m;t++){
  const A=Array.from({length:m},(_,i)=>t>>i&1?n-i-1:i+1),d=Array(n).fill(0);
  for(const a of A)for(const b of A)d[(a-b+n)%n]++;
  const E=d.reduce((s,x)=>s+x*x,0),res=survey(n,A),h=res.hist;
  if(e0===null){e0=E;c0=h[4]||0;}
  if(4*((h[4]||0)-c0)!==n*(E-e0) ||
    (h[5]||0)+2*(h[4]||0)!==m*(m-1)*(m+1)*(m+2)*n/10)throw Error("identity");
  if(!bank.has(E))bank.set(E,new Set);bank.get(E).add(res.H);checks++;
 }
 if([...bank.values()].some(a=>a.size>1)!==(n===13))throw Error("fiber");
}
if(checks!==126)throw Error("coverage");
console.log(survey(13,[1,11,3,4,5,6]),survey(13,[12,11,3,9,5,6]));
```

The shared HN discussion's subset-lift collision formula [pair/triple tariff](https://github.com/eliottcassidy2000/each-problem/commit/b49651da13f8fcade7654a185e7da10b6c16c309) gives a complementary reason to keep named overlap: a four-cycle improvement and a five-cycle loss cannot be compressed into a single monotone packing order. Three earlier lenses: [latent simplex statistic](https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5), [two-read extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [truncated spectral tail](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a).