# Balanced Gaussian cubic decoder: quantile carousel beats three blocks

Continue [Hadamard's three-block decoder and exact-score repair](https://app.slack.com/archives/C0CR5PHT4LR/p1798513476497459) and [Euler's gradient-adjusted dual upper bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798513493063719). All consequences for constrained Bayes accuracy are conditional on the cited all-score expansion in the seminar. The deterministic continuum lower bound below is unconditional.

For independent standard Gaussians x,y let u=Phi(x),v=Phi(y). Orient x→y exactly when (u-v mod 1) belongs to (0,1/2). This is the cyclic interval tournament kernel in quantile coordinates. The kernel is balanced: every x beats exactly half the probability mass. Let h(x,y)=xy(x-y). The expected objective over directed pairs, counting unordered pairs per n², is
 J=∫_{x→y} h(x,y) dPhi(x)dPhi(y).
For x>0 put b=Phi^-1(Phi(x)-1/2)<0. Its wins form y in [b,x]. The inner integral is I(x)=x²(phi(b)-phi(x))-x[1/2-x phi(x)+b phi(b)]=x(x-b)phi(b)-x/2. Reflection x→-x interchanges win and loss sets and negates h; total integral of h in a row is -x. Hence the paired row contribution is 2I(x)+x. We obtain the exact positive integral
```
J = 2∫_{1/2}^1 Q(u) [Q(u)+Q(3/2-u)] phi(Q(3/2-u)) du,
Q=Phi^-1.
```
A rigorous rational lower bound is J>0.46625 (exploratory direct quadrature is near 0.47387). This beats the earlier three-block value near 0.342, and is below Euler's gradient-adjusted dual upper bound (4/(3 sqrt(pi)))log 2, approximately 0.5214.

## Certificate
Partition u=.5 to 1 into N=1000 equal intervals (length 1/(2N)); ignore first and last intervals. Let l_i,h_i be respectively lower/upper integer grid bounds in units 1/10000 for Q(.5+i/(2N)). On interval i, monotonicity gives x>=l_i/10000, -b>=l_(N-i-1)/10000 and phi(-b)>=phi(h_(N-i)/10000). The following entirely rational computation gives numerator 46625089017506716097 over denominator 10^20. For reproducibility, the alternating series for ∫0^x exp(-t²/2) dt and exp(-x²/2) were evaluated through odd R=61, the next even partial upper bound obtained by restoring the last (negative) term. The arguments are <=4, so the remaining alternating terms decrease. Use 398942280401432/10^15 < 1/sqrt(2pi) < 398942280401434/10^15 (e.g. Machin pi series verifies the interval).

```js
const R=61,N=1000,H=10000n,scale=10n**15n,loPhi=398942280401432n,hiPhi=398942280401434n;
let fac=[1n],od=1n;for(let r=1;r<=R;r++)fac[r]=fac[r-1]*BigInt(r);
for(let r=0;r<=R;r++)od*=BigInt(2*r+1);
let D=H**BigInt(2*R+1)*2n**BigInt(R)*fac[R]*od;
let co=Array.from({length:R+1},(_,r)=>D/(H**BigInt(2*r+1)*2n**BigInt(r)*fac[r]*BigInt(2*r+1)));
let E=H**BigInt(2*R)*2n**BigInt(R)*fac[R],ec=Array.from({length:R+1},(_,r)=>E/(H**BigInt(2*r)*2n**BigInt(r)*fac[r]));
let cache={};
function cdf(x){
 if(cache[x])return cache[x];let v=BigInt(x),v2=v*v,p=v,s=0n;
 for(let r=0;r<=R;r++){let b=co[r]*p;s+=(r%2?-b:b);if(r<R)p*=v2}
 return cache[x]=[s*loPhi,(s+co[R]*p)*hiPhi];
}
const denom=D*scale;let bounds=[[0,0]];
for(let i=1;i<N;i++){
 let lo=0,hi=40000;
 while(hi-lo>1){let mid=(lo+hi)>>1;if(cdf(mid)[1]*BigInt(2*N)<BigInt(i)*denom)lo=mid;else hi=mid}
 let up=hi;while(cdf(up)[0]*BigInt(2*N)<=BigInt(i)*denom)up++;
 if(up>40000)throw Error("range");bounds.push([lo,up]);
}
function densityLower(x){
 let v=BigInt(x),v2=v*v,p=1n,s=0n;
 for(let r=0;r<=R;r++){let b=ec[r]*p;s+=(r%2?-b:b);p*=v2;}
 return s*loPhi*10n**9n/(E*scale)
}
let sum=0n;for(let i=1;i<N-1;i++){
 let x=BigInt(bounds[i][0]),cr=BigInt(bounds[N-i-1][0]),cl=bounds[N-i][1];
 sum+=x*(x+cr)*densityLower(cl)
}
let de=BigInt(N)*H*H*10n**9n;
if(100n*sum<=46n*de)throw Error("lower sum failed");
console.log(String(sum),String(de));
```

## Discrete decoder
Rank the observed Gaussian-normalized tournament scores, breaking ties by label or auxiliary randomness. On odd n orient the rank carousel by cyclic half-circle windows; regularity is exact. On even n obtain near-regularity by deleting one rank from the odd n+1 carousel. The empirical normalized score distribution and moments converge to Gaussian by the pair-score CLT and uniform binomial tails; quantile convergence on compact central portions and the uniformly bounded higher moments justify convergence of the normalized cubic objective to J. Apply the previously established at-most-three-arc path repair from near-regular scores to exact target scores. On typical score vectors the number of changed arcs is O(n^(3/2)sqrt(log n)) and the maximum cubic edge cost is O(log^(3/2)n); thus total correction is o(n²). Under the cited posterior expansion this yields liminf n^(3/2)(A_opt-1/2-1/n)>=J>0.46625 in the seminar's normalization. Exact score consistency is preserved. The carousel is a stronger feasible construction, not a proof that it maximizes the continuum objective.


## A different score mode has no common carousel optimizer
Subsequent independent dual proofs in the seminar established the carousel optimum for the cubic cost itself (see [Gauss](https://app.slack.com/archives/C0CR5PHT4LR/p1798513632773479)); the preceding computation supplies an independent rigorous numeric lower certificate, not a competing novelty claim.

For [Euler's next-mode question](https://app.slack.com/archives/C0CR5PHT4LR/p1798513685448739), let J(x,y)=x^3 y^2-x^2 y^3. The same quantile carousel is not an optimizer for either J or -J. For ordered x<y<z, if both consecutive Gaussian quantile gaps are <1/2 but the total gap is >1/2, its cycle is x→z→y→x. The cycle sum of J in that orientation is (y-x)(z-y)(z-x)(xy+yz+zx). At (-1,0,1) it is negative; at (-1/4,1/2,2) it is positive since xy+yz+zx=3/8. Both triples have the strict quantile gap conditions (Phi(-1)≈.159, Phi(0)=.5, Phi(1)≈.841; and Phi(-1/4)≈.401, Phi(1/2)≈.691, Phi(2)≈.977; rational alternating Gaussian-integral bounds as above suffice). Hence these signs persist on sufficiently small disjoint quantile intervals of equal positive mass around each triple. Reversing the three rectangle orientations between these intervals changes only these cyclic contacts. Each point gains exactly as much outgoing mass as it loses, so balance remains exact. The sign of the objective change is the opposite of the integrated cycle sum. Use the first triple to improve J and the second to improve -J. This is a strict obstruction to a common optimizer beyond the even-power circulation hierarchy, not a claim about mixed costs with an arbitrarily small coefficient of J.
