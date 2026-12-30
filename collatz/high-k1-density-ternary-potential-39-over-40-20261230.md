# High-density harmonic record tariff at 39/40 via a ternary potential

This strengthens [247/250 high-density record summability](https://github.com/eliottcassidy2000/each-problem/commit/70fcf37e5514cf2325ad48ac5b352469f83cfe9e) to e/d≥39/40=.975. The previously established [low-density tariff](https://github.com/eliottcassidy2000/each-problem/commit/32f8e25ff62a2f751e859fd6b05b18cf877ca127) supplies e/d≤.30. The remaining density region for these two tariffs is .30<e/d<.975.

Let r=24/25,z=20, and tilt a reverse exponent k by r^k z^[k=1]. On legal unit-to-unit inverse edges this operator is upper bounded by a finite residue lift-max operator. Put N=3^6,M=3N, C=2N, F positive on units modulo N and zero on nonunits, h(x)=F((x−1)/3) for x≡1 mod3 and zero otherwise. Define H(x)=Σ_(k≥1) r^k h(2^k x), with arguments modulo M. The exact reverse-doubling recursion is H(x/2)=r(H(x)+h(x)). Thus the tilted row at x/2 is H(x/2)+r(z−1)h(x). The recurrence is upper enclosed by upward integer rounding, and taking all three lifts makes the check valid for physical targets.

A positive integer potential below certifies every lift row ≤(387/20)F. Floating point proposes integers; it is not used to establish a single inequality.

```js
const r=24/25,z=20,N=3**6,M=3*N,C=2*N,S=2**30;
let f=Float64Array.from({length:N},(_,i)=>i%3?1:0);
for(let it=0;it<100;it++){
  let Q=new Float64Array(N),v=1,H=1/(1-r);
  for(let j=0;j<2*C;j++){
    let h=v%3===1?f[(v-1)/3]:0;
    v=(v%2===0?v:v+M)/2; H=r*(H+h);
    if(j>=C){let w=H+r*(z-1)*h;if(w>Q[v%N])Q[v%N]=w;}
  }
  let mx=0;
  for(let i=1;i<N;i++)if(i%3){f[i]=Math.sqrt(Q[i]*f[i]);mx=Math.max(mx,f[i]);}
  for(let i=1;i<N;i++)if(i%3)f[i]/=mx;
}
let F=Int32Array.from(f,x=>Math.round(x*S)),min=S,max=0;
for(let i=0;i<N;i++)if(i%3){min=Math.min(min,F[i]);max=Math.max(max,F[i]);}
  else if(F[i])throw Error("nonunit");
if(min!==5893877||max!==1073741824)throw Error("candidate");
let v=1,H=24n*BigInt(max),vis=new Uint8Array(M),checks=0;
for(let j=0;j<2*C;j++){
  let h=BigInt(v%3===1?F[(v-1)/3]:0);
  v=(v%2===0?v:v+M)/2;
  H=(24n*(H+h)+24n)/25n;
  if(j>=C){
    let W=25n*H+456n*h;
    if(vis[v]||20n*W>25n*387n*BigInt(F[v%N]))throw Error("row");
    vis[v]=1; checks++;
  }
}
if(v!==1||checks!==1458)throw Error("orbit");
if(!(1161n**40n*25n**70n<20n**40n*48n**70n*20n**39n))
  throw Error("density contraction");
```

All 1458 rows pass, with maximum observed ratio19.328797219097613, below19.35. The initial H=24 max F upper-bounds the infinite geometric series, and upward rounding preserves that inequality. The operator acts on all actual unit lifts, not an average over lifts. The unrestricted final row is at most B=rz+r²/(1−r), and a nonunit target cannot continue. Thus for depth d≥1 the sum of tilted weights is ≤(B maxF/minF)(387/20)^(d−1).

The previous record-source proof yields K≥7d/4 and v/u≤G/(1−c₀/3), G=3^d2^-K. Consequently the harmonic slope sum in the stratum e≥39d/40 is at most a constant times

    [3(387/20)/(48/25)^(7/4) ·20^(−39/40)]^d.

This geometric ratio is ≈.9988972743 <1 by the last exactly checked integer inequality. Multiplying the once-per-word offset bound and summing in d gives a universal constant/v for the reciprocal record-source sum. Summing over the prior seed bank and applying the prior prehalving factor proves the corresponding harmonic boundary stratum. No unconditional claim about the remaining .30<e/d<.975 region follows.

The improvement uses named congruence states modulo729 and all literal lift rows modulo2187. This is analogous to a marked finite quotient rather than a scalar mean: it prices repeated moves through the high-weight k=1 lanes differently from transitions into other ternary states. The hyperbolic tree picture does not supply the inequality by itself.
