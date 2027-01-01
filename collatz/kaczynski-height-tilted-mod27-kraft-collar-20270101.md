# A physical height tilt beats the static 3/2 first-exit clock barrier

Sources: [the exact mod27 static certificate and negative −1 obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798830812714229), [previous two-state first-exit bound](https://github.com/eliottcassidy2000/each-problem/commit/879b126d274be0730dcaf5058095bdaedd0b7ae4). The tilt is a real-height factor, not a static positive residue potential and not a proof of Collatz.

Let y→u=(2^e y−1)/3 be a positive odd inverse edge. Then
 (u+1)/(y+1)=(2^e y+2)/(3(y+1))≤2^e/3.
Weight each fertile unit residue y mod27 by the following integer V in increasing units:
[382320710,642984229,226881897,326249669,135170783,381568348,548684354,418728054,594603558,227329254,193989214,945993393,248977190,922773414,562491037,148042723,88026730,1000000000].
Define W(y)=V(y mod27)(y+1)^(1/4), with W=0 at multiples of 3. For every fertile positive odd y,
 Σ_e 2^(-e) W(u)/W(y) ≤ 472/1000.
The point is that on physical positive integer edges the extra tilt multiplies 2^(-e) by at most (2^e/3)^(1/4), including the formerly unavoidable e=1 self-return at the −1 residue.

Exact certificate. For each of the 54 unit lifts mod81, sum over e=1,…,54 with residue ((2^e y mod81)−1)/3 if the numerator is divisible by3 and the child is fertile. The weight is bounded by 3^(-1/4)2^(-3e/4)/(1−2^(-81/2)). Use Q=10^9; let w_e be the least positive integer with w_e^4·3·2^(3e)≥Q^4. Since 2^(-81/2)<1/Q, the full geometric coefficient is ≤w_e/(Q−1). The following replay uses only integers, and the minimum strict slack is 4536496332136440:
```js
const Q=10n**9n,V=[382320710n,642984229n,226881897n,326249669n,135170783n,381568348n,548684354n,418728054n,594603558n,227329254n,193989214n,945993393n,248977190n,922773414n,562491037n,148042723n,88026730n,1000000000n];
const S=Array.from({length:27},(_,i)=>i).filter(i=>i%3),I=new Map(S.map((x,i)=>[x,i]));
let w=[0n],min=null;
for(let e=1;e<=54;e++){let lo=0n,hi=Q,D=3n*2n**BigInt(3*e);while(lo+1n<hi){let m=(lo+hi)/2n;if(m**4n*D>=Q**4n)hi=m;else lo=m;}w[e]=hi;}
for(let y=1;y<81;y++)if(y%3){let p=y,sum=0n;for(let e=1;e<=54;e++){p=p*2%81;if(p%3===1){let u=(p-1)/3;if(u%3)sum+=w[e]*V[I.get(u)];}}
 let d=472n*(Q-1n)*V[I.get(y%27)]-1000n*sum;
 if(d<=0n)throw Error("failed");if(min===null||d<min)min=d;}
console.log(String(min));
```

For any prefix-free bank of fertile first exits u below M from z≥M, each depth k≤q and exponent total j, weighted Kraft gives Σ β^(-k)2^(-j)W(u)/W(z)≤1, β=.472. As before the exit is e=1 and u≥(2M−1)/3; the telescoping product gives the exact upper ledger
 Σ_exit (3β)^(-k) V(u)(u+1)^(1/4)/u ≤ exp(q/(2M−1)) V(z)(z+1)^(1/4)/z.
Thus the count of fertile exits is bounded by
 (V_max/V_min) (M/z) ((z+1)/(M+1))^(1/4) (1.416)^q exp(q/(2M−1)),
where V_max/V_min<12. The function (u+1)^(1/4)/u is decreasing for u>0. This **beats the static 3/2 clock base**, at the cost of weakening the root-height decay from M/z to essentially (M/z)^(3/4). It is therefore not uniformly better in both parameters. For sufficiently large q relative to log(z/M), the improved exponential base wins. A dead-exit version requires an additional small positive weight on multiples of 3, as in the two-state proof; it is not included in this certificate.

Scope: all physical fertile first-exit histories, no uniform cap on q, no lower mass bound.
