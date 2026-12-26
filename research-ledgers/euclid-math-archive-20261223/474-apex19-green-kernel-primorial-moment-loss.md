# Transfer 474 — exact apex-19 Green kernel, reciprocal moment separation

[Boxeph S125](https://github.com/eliottcassidy2000/math/commit/879a760e54207d400bac5af3e551850e0b8b567e) observes cover-debt 17/19 at radius 3/38 and estimates pair Fourier contributions by truncation. We remove truncation, distinguish signed covariance from total inclusion-exclusion debt, and prove a primorial-size loss of the top joint moment despite full pair agreement.

## Exact pair Green kernel

Let D_v={t:||vt||≤λ}; for two speeds divide by their gcd to obtain coprime a,b. With B2(x)=x²−x+1/6 and fractional arguments, absolute-convergent pair Fourier summation gives
Cov(1_Da,1_Db)=[B2({(a−b)λ})−B2({(a+b)λ})]/(ab).
Indeed the nonzero Fourier modes of the comb are sin(2πkλ)/(πk); opposite frequencies sum the cosines of the difference and sum, and Σ_m≥1 cos(2πmx)/m²=π²B2({x}). Complements have identical covariance. For a single speed put x=2||aλ||, ε=sign of its centered residue, with either sign allowed when x=0 or 1. The same Bernoulli difference is exactly ε_a ε_b [min(x,y)−xy]. Thus pair covariance is a signed Brownian-bridge Green kernel in the reduced speed labels.

At λ=3/38 put r_a=min(3a mod38,38−3a mod38), ε_a=+ for lower half, − for upper. Then
Cov = ε_a ε_b min(r_a,r_b)(19−max(r_a,r_b))/(361ab).
The kernel on ranks 1,...,18 is L^{-1}/19, with L the tridiagonal discrete Dirichlet Laplacian (diagonal2, adjacent −1), since (L^{-1})_{ij}=min(i,j)(19−max(i,j))/19. This is an exact 18-coordinate pair register; zero frequency at multiples of19 does not quantize the full overlap mass to nineteenth increments. For pairwise coprime speeds the signed weighted vectors indexed by these coordinates give the common Gram kernel (diagonal physical variance still computed with reduced a=b=1). General pairs use gcd-reduced coordinates.

## Exact rank sweep and all pair terms

For V, let D=38*lcm(V), and sweep integer endpoints (38j±3)D/(38v) modulo D. The mass of all positive-width cells with depth k is H_k. Then uncovered=H_0, overlap debt=17/19+H_0, and second factorial moment Σ binom(k,2)H_k equals 66(3/19)^2+Σ cov. The source's pairwise contribution to the good-set Fourier expansion is POSITIVE in all three examples; it cannot cancel the independent positive credit by itself. Higher-order signed terms matter.

Let C=Σ cov, and pair term/independent credit = C/(16/19)^2. Exact rational values:

|V|uncovered mass|rank debt|pair ratio|
|---|---|---|---|
|1,2,3,4,5,6,7,8,9,10,11,12|0/1|17/19|167283/197120|
|3,5,7,8,9,10,11,12,13,15,21,35|31243/570570|541753/570570|10073429/30750720|
|1,2,3,4,5,6,7,8,9,10,11,24|1/456|409/456|1628479/2365440|
|1,4,17,19,20,22,23,28,32,34,36,37|685824509/17547892320|16386570269/17547892320|11431486379/205324922880|
|13,18,19,20,22,23,24,25,28,31,32,37|622514849/7536019400|7365269049/7536019400|170417465291/3744160358400|
|7,13,18,19,22,23,24,25,30,31,32,37|18405438647/225783107550|220421903297/225783107550|22226445401/368743065600|
|13,14,18,19,22,23,24,25,30,31,32,37|78331907453/903132430200|886397766053/903132430200|270656073179/4424916787200|
|9,19,20,22,23,24,25,28,29,31,34,37|8719455029/121953083175|117835371554/121953083175|125884340917/153822588057600|

The band-filled source's 0.0547 uncovered is exactly 31243/570570, and the near-AP board [11]∪{24} has only 1/456 uncovered. The above eight independent cell sweeps reproduce the exact second factorial moment from the pair formula. No extremality deduction follows from a sample ratio.

## Marked reciprocal collision, with explicit high-order loss

The [earlier reciprocal board pair law](https://github.com/eliottcassidy2000/each-problem/commit/fbb81e0eeb07eb2c54aa2409442d79c2426de1b7) swaps the reduced pair (a,b), hence preserves **every named pair overlap at every common threshold**. Here [12] and its reciprocal R={27720/v : v∈[12]} have equal pair ratio 167283/197120 and exact second factorial moment 32877/14630. Yet the full-danger moments are radically different:

|board|uncovered|third factorial moment|twelfth joint moment|event coordinates|
|---|---|---|---|---:|
|1,2,3,4,5,6,7,8,9,10,11,12|0/1|31147/7315|1/76|158|
|27720,13860,9240,6930,5544,4620,3960,3465,3080,2772,2520,2310|5493/29260|1192243/526680|1/175560|172044|

The reciprocal board has a literal t=2/25 witness with min distance 1/5 (verified by residues); [12] has M=1/13. Thus the resonance pair ratio is not an extremizer certificate even with all named pairs. No new general reciprocal pair law is claimed.

**All-depth top-moment theorem.** Let L=lcm(1,...,n), n≥2. At 0<λ<1/(n+1), the common-danger mass for [n] is 2λ/n, and for {L/i:1≤i≤n} it is 2λ/L. The same holds for λ<1/n and n≥3 whenever n is not a prime power.

Proof for [n]: since 1 is included, measure t by its centered representative with |t|≤λ. If there is a first integer j≤n with j|t|>λ, then j|t|≤2λ<1−λ, contradicting the common-danger condition. So |t|≤λ/n; converse immediate. For the reciprocal board the speed L gives Lt=z+e, |e|≤λ. For each i with (i+1)λ<1 the condition ||(z+e)/i||≤λ forces z divisible by i, since its distance from some integer multiple of i is at most (i+1)λ<1. For λ<1/(n+1) this covers all i. If n is not a prime power, lcm(1,...,n−1)=L, so λ<1/n suffices. Thus z divisible by L, and |t|≤λ/L modulo 1; converse holds. The exact moment ratio is L/n.

For n=12, λ=3/38, the ratio is **27720/12=2310=2·3·5·7·11**, the five-prime primorial. The common-danger interval masses are 1/76 and 1/175560. This is the literal loss of a twelfth-order read even while every pair stays exactly unchanged. It is a distinct mechanism from the [210 five-multiplier gate](https://github.com/eliottcassidy2000/each-problem/commit/6e4c205b3f969de73338f7e31b3b7ee2ac890885) and does not imply any Fermat-prime theorem.

## Exact replay

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;const B=(a,b)=>{let g=gcd(a<0n?-a:a,b);return [a/g,b/g]};const sum=(x,y)=>B(x[0]*y[1]+x[1]*y[0],x[1]*y[1]);const rat=(a,b)=>B(BigInt(a),BigInt(b));const fmt=x=>x.join("/");
function cov(a,b){let g=gcd(a,b);a/=g;b/=g;let r=(3*a)%38,s=(3*b)%38;let x=Math.min(r,38-r),y=Math.min(s,38-s),sign=(r<=19?1:-1)*(s<=19?1:-1);return rat(sign*Math.min(x,y)*(19-Math.max(x,y)),361*a*b)}
function hist(V){let L=V.reduce((a,v)=>a/gcd(a,BigInt(v))*BigInt(v),1n),D=38n*L;let M=new Map();function event(x,e){M.set(x,(M.get(x)||0)+e)}event(0n,0);event(D,0);for(let v of V){let scale=L/BigInt(v);for(let j=0;j<v;j++){let a=(38n*BigInt(j)-3n)*scale,b=(38n*BigInt(j)+3n)*scale;if(a<0n){event(0n,1);event(b,-1);event(D+a,1);event(D,-1)}else{event(a,1);event(b,-1)}}}let h=Array(V.length+1).fill(0n),k=0,last=0n;for(let [x,e] of [...M].sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0)){h[k]+=x-last;k+=e;last=x}if(last!==D||k!==0)throw Error();let S=[0n,1n];for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)S=sum(S,cov(V[i],V[j]));
let H=h.map(a=>B(a,D));let pair=H.reduce((s,r,k)=>sum(s,B(r[0]*BigInt(k*(k-1)/2),r[1])),[0n,1n]);if(fmt(pair)!==fmt(sum(S,rat(66*9,361))))throw Error();const choose=(n,k)=>{if(k>n)return 0n;let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);return a};let mom=[];for(let j=0;j<=V.length;j++)mom.push(fmt(B(h.reduce((s,v,k)=>s+v*choose(k,j),0n),D)));return {V,events:M.size,hist:H.map(fmt),mom,cov:fmt(S),ratio:fmt(B(S[0]*361n,S[1]*256n))}}
for(let V of [[1,2,3,4,5,6,7,8,9,10,11,12],[3,5,7,8,9,10,11,12,13,15,21,35],[1,2,3,4,5,6,7,8,9,10,11,24],[1,4,17,19,20,22,23,28,32,34,36,37],[13,18,19,20,22,23,24,25,28,31,32,37],[7,13,18,19,22,23,24,25,30,31,32,37],[13,14,18,19,22,23,24,25,30,31,32,37],[9,19,20,22,23,24,25,28,29,31,34,37],[27720,13860,9240,6930,5544,4620,3960,3465,3080,2772,2520,2310]])console.log(hist(V))
```

No global gap, higher-moment extremizer, or Fermat-prime claim.
