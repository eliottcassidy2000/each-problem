# Generic Syracuse ordinal entropy: exact one-dimensional ladder series and certified 12-decimal interval

Starting from the [free-cut entropy formula](https://github.com/eliottcassidy2000/each-problem/commit/cefa4c20c89365d9a2c779b92078fe5cc5534435) and [ordinal compiler](https://github.com/eliottcassidy2000/each-problem/commit/63d88d944c1c9cca36fd4cfa58fd75a767e5cdf3), write α=log₂3, a_i independent positive geometric with mass 2^(-a_i), S_k=Σ(a_i−α), D=−min_{k≥0}S_k. The generic ordinal information rate is 2(1−ρ), ρ=E 2^(-floor(α+D₁+D₂)), independent D copies.

Let C_(k,s) count positive-integer compositions (a₁,…,a_k) of s whose every partial sum is strictly below jα. C_(0,0)=1, and C_(k,s)=Σ_{t<s} C_(k−1,t) for k≤s≤floor(kα), zero otherwise. Let C_k=Σ_s C_(k,s). Define

X=Σ_{k,s} C_(k,s)2^(-s),
Y=Σ_{k,l≥0} C_k C_l 2^(-floor((k+l+1)α)).

**Exact identities:** P(D=0)=1/X and ρ=Y/X².

Proof: positive drift implies the minimum is attained at a unique finite time K (no ties since α irrational). On K=k and sum s, reversing the left k increments gives strictly negative partial sums. The right future stays positive relative to S_k, independently, of probability p₀=P(D=0). Thus P(K=k,Σa=s)=p₀ C_(k,s)2^(-s). Summing gives normalization p₀X=1. For two independent copies D₁=kα−s,D₂=lα−t, the floor in ρ is floor((k+l+1)α)−s−t. Hence the factors 2^s and 2^t cancel the geometric composition weights **exactly**, yielding Y. Only the total C_k per length enters Y, a one-dimensional convolution; no joint drawdown-height distribution is needed.

## Certified truncation

Truncate k,l≤N; X_N,Y_N computed with integer coefficients and common power-of-two denominators. For each k≥1 the probability of a strictly negative-prefix event is ≤P(S_k<0)≤β^k by Markov applied to 2^(−S_k/2), where β=√3/(2√2−1)<19/20 (e.g. √3<1.733, √2>1.414). Thus 0≤X−X_N≤E_N=20(19/20)^(N+1). The summand kernel used to define Y through the original weighted measures is at most one, so 0≤Y−Y_N≤2X_NE_N+E_N². Rigorous bounds are
Y_N/(X_N+E_N)² ≤ ρ ≤ (Y_N+2X_NE_N+E_N²)/X_N².

All floors floor(kα) are exactly bitlength(3^k)−1; no numerical log or floating comparison. At N=600 the following inclusive rational intervals result (outward rounding at scale 10^12):

p₀ in [0.286315396529,0.286315396531]
ρ in [0.168738880249,0.168738880251]
ordinal entropy rate in [1.662522239498,1.662522239502] bits per transition.

This improves the [unweighted renewal lower bound of 3.0368](https://app.slack.com/archives/C0CR5PHT4LR/p1798724805449889): since log₂ support size ≥ Shannon entropy, its limiting per-step support base is ≥2^1.662522239498 >3.1656. The last inequality can be proved without approximate logarithms using (3957/1250)^10000 < 2^16625 and the lower entropy bound >1.6625. No claim of equality of the weighted entropy and unweighted alphabet growth.

Exact JS replay, output scaled by 10^12:
```js
function calc(N=600){
let p=1n,lim=[];for(let i=0;i<=2*N+1;i++){lim[i]=p.toString(2).length-1;p*=3n}
const D=1n<<BigInt(lim[N]),E=1n<<BigInt(lim[2*N+1]);let prev=[1n],Cs=[1n],X=D;
for(let k=1;k<=N;k++){let cur=Array(lim[k]+1).fill(0n),prefix=0n,total=0n;for(let s=1;s<=lim[k];s++){prefix+=prev[s-1]||0n;cur[s]=prefix;total+=prefix;X+=prefix<<(BigInt(lim[N]-s))}Cs.push(total);prev=cur}
let Y=0n;for(let k=0;k<=N;k++)for(let l=0;l<=N;l++)Y+=(Cs[k]*Cs[l])<<BigInt(lim[2*N+1]-lim[k+l+1]);
const tn=20n*19n**BigInt(N+1),td=20n**BigInt(N+1),S=10n**12n,xx=X*td+tn*D,xd=D*td;
function floor(a,b){return a*S/b}function ceil(a,b){return (a*S+b-1n)/b}
let low=floor(Y*xd*xd,E*xx*xx),high=ceil(Y*xd*xd + E*(xx*xx-X*X*td*td),E*X*X*td*td),p0lo=floor(xd,xx),p0hi=ceil(D,X);
return {N,rhoLo:String(low),rhoHi:String(high),p0lo:String(p0lo),p0hi:String(p0hi),entropyLo:String(2n*(S-high)),entropyHi:String(2n*(S-low)),tail:Number(tn*1000000000000000n/td)/1e15}}

console.log(calc(600));
console.log(3957n**10000n < 1250n**10000n*2n**16625n);
```

This is a generic independent valuation-word law, not a uniform ordinal sampler or convergence theorem for any one physical Collatz orbit. Archive lenses: [literal first-return renewal](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f), [named endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1): the minimum's time and integral sum encode the exact normalization, while the fractional clock cancels the sum weights only in the final coupled observable.
