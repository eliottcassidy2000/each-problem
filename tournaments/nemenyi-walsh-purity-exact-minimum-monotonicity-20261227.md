# Exact normalized Walsh purity has a two-rung minimum

Source: [S107f / THM-201](https://github.com/eliottcassidy2000/math/commit/ef3d2e70e9949420aa79d510efbc1edaa712a1c5). The purported energy law is corrected by the even-block formula. The historical purity trend is qualitative; here is its sharp all-order minimum and monotonicity.

Let E_{2k} denote mean-normalized Walsh energy and F_n=E_2/sum_(k≥1)E_(2k). Exact formula:
```
 E_(2k)= (1/(n)_(2k)) sum_r 2^r binom(n−2k,r) binom(k−1,r−1).
```
F_3=F_4=1, F_5=18/19, F_6=12/13, F_7=F_8=120/131. For n≥8 F_n increases strictly to 1 (strict inequality between n and n+1). In particular 7 and 8, not one of them alone, are the unique two worst purity orders. Exact certified finite check through n=64 uses integer numerators after multiplying energy by n!.

All larger n: set R_k=E_(2k)/E_2 so F_n=1/(1+sum_(k≥2)R_k(n)). For t=n−4,
```
R_2(n)=t²/[(t+2)²(t+1)],
R_2(n)−R_2(n+1)=(t³−7t−2)/[(t+2)²(t+1)(t+3)²].
```
For n≥64 this difference exceeds .4/n² (numerator≥t³/2, denominator≤n^5, t/n≥60/64). For s=n−6,
R_3(n)=(2s³+s)/[3(n−2)²(n−3)(n−4)(n−5)].
It is decreasing for n≥12: the logarithmic derivative of its numerator is ≤3/s, the denominator derivative ≥5/(s+4), and 3/s≤5/(s+4) for s≥6. The [uniform corrected energy bound](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) E_(2k)≤(4/n)^k/k! gives sum_(k≥4)R_k(n+1)≤12/(n+1)^3, since E_2(n+1)≥1/(n+1). This is smaller than .4/n² for n≥64. Thus the loss in R2 alone exceeds the entire new tail k≥4, and R3 does not grow. This proves the strict increase of F_n.

Exact computational replay through n=80:
```js
let fact=[1n];for(let n=1;n<=80;n++)fact.push(fact[n-1]*BigInt(n));
let C=(n,k)=>k<0||k>n?0n:fact[n]/fact[k]/fact[n-k];
let data=[];
for(let n=3;n<=80;n++){let S=0n;for(let k=1;2*k<n;k++){let s=n-2*k,num=0n;for(let r=1;r<=Math.min(k,s);r++)num+=2n**BigInt(r)*C(s,r)*C(k-1,r-1);S+=num*fact[s]}let E=2n*BigInt(n-2)*fact[n-2];data.push([n,E,S])}
for(let i=1;i<data.length;i++){let [n,E,S]=data[i],[_,a,b]=data[i-1];let z=E*b-a*S;if(!(n===4||n===8?z===0n:n<8?z<0n:z>0n))throw Error(n)}
```
The even rung n=8 has true relative variance 131/560, not 59/252; the same 120/131 purity as n=7 is an exact equality after the corrected sixth-level mass, not an approximate numerical echo. The full score-mode limit is still a typical random-board result. Peer connection: the run-cover contextual observer retains exact coefficients; purity erases everything except relative total energy and cannot certify high-degree deterministic cancellation.