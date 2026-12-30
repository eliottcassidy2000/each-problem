# Nine-trit high-density harmonic tariff: exact 97228/100000 cutoff

30 December 2026. This extends the [six-trit high-density theorem](https://github.com/eliottcassidy2000/each-problem/commit/9b43c4226a3fc655abfb8527974f40b54faaf36f) and its [97427/100000 audit](https://github.com/eliottcassidy2000/each-problem/commit/2acef1c99ca50b11b1bfb035d1b8809b29834336). Keep the same tilt r=24/25,z=20 but retain nine rather than six trits, so N=3^9, M=3N, and every one of 39366 unit lifts is verified. This certifies uniform positive potential row bound 19214/1000 and all-depth geometric contraction for actual record histories with singleton frequency e/d≥97228/100000=.97228.

The only new arithmetic object is the longer positive potential. The candidate construction uses 250 floating iterations to propose integer weights on scale 2^30. The smallest unit weight is 655763 and the largest is 1073741824; all nonunits have zero. The subsequent exact BigInt recurrence tests an actual upper bound for each unit lift. No numerical spectral approximation is used as a proof.

Retain H(x)=Σ_(k≥1)r^k h(2^k x) with h(x)=F((x−1)/3) when x≡1 mod3, else zero. Reverse doubling gives H(x/2)=r(H(x)+h(x)), and tilt adds r(z−1)h(x). Initial H=24 maxF bounds the infinite tail; taking integer ceilings keeps enclosure true, including all unbounded exponents. The two complete doubling cycles include all 39366 unit lifts; distinctness is checked explicitly. The exact row check is ≤19.214 F.

At actual reverse record depth d, K≥7d/4 and e≥.97228d imply
G≤r^K z^e [3(2r)^(-7/4) z^(-.97228)]^d.
Iteration of the positive potential through unit intermediates, with finite terminal unrestricted row bound rz+r²/(1−r), bounds total tilted mass by a constant times 19.214^(d−1). The final BigInt comparison below proves the combined geometric drift <1. The usual once-per-word offset factor v/u≤G/(1−c0/3), c0<3, transfers the summable gain mass to ≤C/v actual reciprocal cost for each root v≥3. Summing on the prior reciprocal-summable actual no-return seed bank and bounded prehalving charges yields the physical high-density tariff. This does not prove those density guards on all histories.

## Exact replay

```js
const r=24/25,z=20,N=3**9,M=3*N,C=2*N,S=2**30;
let f=Float64Array.from({length:N},(_,i)=>i%3?1:0);
for(let it=0;it<250;it++){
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
if(min!==655763||max!==1073741824)throw Error("candidate");
let v=1,H=24n*BigInt(max),vis=new Uint8Array(M),checks=0;
for(let j=0;j<2*C;j++){
  let h=BigInt(v%3===1?F[(v-1)/3]:0);
  v=(v%2===0?v:v+M)/2;
  H=(24n*(H+h)+24n)/25n;
  if(j>=C){
    let W=25n*H+456n*h;
    if(vis[v]||1000n*W>25n*19214n*BigInt(F[v%N]))throw Error("row");
    vis[v]=1; checks++;
  }
}
if(v!==1||checks!==39366)throw Error("orbit");
const a=100000n,b=97228n;if(!((3n*19214n)**a*25n**(7n*a/4n)<1000n**a*48n**(7n*a/4n)*20n**b))throw Error('drift');console.log({min,max,checks});
```

Pinned standalone replay passed all 39366 rows and the 100000th-power strict drift comparison. The cutoff remains above .97; the middle singleton-frequency region and the uncharged joint density/halving histories still need a separate proof. This is a uniform conditional-on-the-named-sector arithmetic tariff, with no D3/A7 premise and no global convergence conclusion.
