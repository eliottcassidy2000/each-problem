# Pass 267 — Full mediant-triple branch law at arbitrary speed

Source [Death-star S51 / THM-972](https://github.com/eliottcassidy2000/math/commit/f2bcba104d04c08488d71e70e1ea7b975a07f744) gives relation locking, including the sum-triple and the small reduced-sum count. The general sum-triple still has noncentral branches, not witness proportionality. Here is the exact all-speed formula, building on [pass 266](https://github.com/eliottcassidy2000/each-problem/commit/ff459ea7ee6802eb3e0cc08ad822ec6a4ed0bbfa).

Let h>=3, coprime a,b>=1 with a<b, c=a+b. We seek simultaneous badness ||a x||,||b x||,||c x||<1/h. All witnesses satisfy w_c=w_a+w_b because 3/h<=1 and the inequalities are strict. Write u=a x-w_a, v=b x-w_b, s=u+v, k=b u-a v=a w_b-b w_a. Then k is integral and
`u=(a s+k)/c, v=(b s-k)/c.`
The hexagonal error region |u|,|v|,|s|<1/h becomes a line section. For k>=0 its section is exactly
`-min(1/h,(c/h-k)/b)<s<min(1/h,(c/h-k)/a)`
provided k<c/h. For k<0 reflect. Equality at the cutoff gives empty strict section. Thus all nonempty branches are |k|<c/h. The sum-witness label w_c satisfies a*w_c ≡ k mod c. As gcd(a,c)=1, each k gives exactly one physical center w_c/c on the unit circle. Different branches cannot overlap, because witnesses and k are unique. For k=0 the familiar narrow band remains; for each k>=1 the two endpoints are explicit. No range assumption on a,b.

## Continuous measure in closed Bernoulli form

Define B(z)={z}(1-{z}), T(z)=sum_{k in Z}(z-|k|)_+=z²+B(z). Since the section width in x is the section width in s divided by c, its symmetric sum is
`mu=(T(c/h)-T(b/h))/(a*c)+(T(c/h)-T(a/h))/(b*c)`.
Expanding the quadratic terms gives
`mu=3/h²+B(c/h)/(a*b)-B(b/h)/(a*c)-B(a/h)/(b*c).`
This is an exact finite-frequency correction to the hexagon area 3/h². Contrast the pair law: the sum relation fixes the third residual but does not impose equality of the centers. When c<=h only k=0 survives and mu=2/(hc). When c=h+1 only k=0,±1 survive; the extra two arcs give exactly the previous mediant contact. For arbitrary c, the branches are a single affine congruence list, not an unstructured family of triples.

## All finite grids

Choose w_c in [0,c) satisfying the congruence. For the signed k directly take lower endpoint s_l=max(-1/h,(-c/h-k)/a,(k-c/h)/b), upper endpoint s_r=min(1/h,(c/h-k)/a,(c/h+k)/b). For reduced grid Q count integers in
`Q*(w_c+s_l)/c < p < Q*(w_c+s_r)/c`
by max(0,ceil(upper)-floor(lower)-1); this formula works also for intervals straddling zero since reducing mod Q is bijective on an interval of width <Q. Sum over k. For physical speeds g*a,g*b,g*c and denominator q, set z=gcd(g,q),Q=q/z, multiply by z, subtract one if excluding phase zero. A primitive-grid count follows by divisor inversion. This is the full mediant layer, not a full arbitrary-speed triple ledger.

## Replay

Exact endpoint and direct grid census: h=3..15, 1<=a<=18, a<b<=20 coprime; q=2..75; 121212 matches and 1638 exact continuous mass checks. The mass is compared on scale h²abc, using integer R(v)=(v mod h)*(h-v mod h):
`h*sum_k[min(a,c-h|k|)*b+min(b,c-h|k|)*a] = 3abc+cR(c)-bR(b)-aR(a)`.
The grid comparison uses strict integer division at all endpoints. No approximation of rational intervals is needed.
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
for(let h=3;h<=15;h++)for(let a=1;a<=18;a++)for(let b=a+1;b<=20;b++)if(gcd(a,b)===1){
 let c=a+b,inv=1;while(a*inv%c!==1)inv++;
 for(let q=2;q<=75;q++){
  let got=0,calc=0;for(let p=0;p<q;p++)if([a,b,c].every(v=>h*Math.min(v*p%q,q-v*p%q)<q))got++;
  for(let k=-Math.floor((c-1)/h);k<=Math.floor((c-1)/h);k++){
   let wc=((inv*k%c)+c)%c;
   let L=[[-1,h],[-c-h*k,h*a],[h*k-c,h*b]].reduce((x,y)=>x[0]*y[1]>=y[0]*x[1]?x:y);
   let R=[[1,h],[c-h*k,h*a],[c+h*k,h*b]].reduce((x,y)=>x[0]*y[1]<=y[0]*x[1]?x:y);
   if(L[0]*R[1]>=R[0]*L[1])continue;
   let lo=Math.floor((wc*L[1]+L[0])*q/(c*L[1]))+1,hi=Math.ceil((wc*R[1]+R[0])*q/(c*R[1]))-1;
   calc+=Math.max(0,hi-lo+1);
  }
  if(got!==calc)throw Error([h,a,b,q]);
 }
 let mass=0;for(let k=-Math.floor((c-1)/h);k<=Math.floor((c-1)/h);k++){let t=c-h*Math.abs(k);mass+=Math.min(a,t)*b+Math.min(b,t)*a}
 let R=x=>{let r=x%h;return r*(h-r)};
 if(h*mass!==3*a*b*c+c*R(c)-b*R(b)-a*R(a))throw Error([h,a,b]);
}
```
