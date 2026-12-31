# S79 transfer: orbit-averaged tooth tariff, exact periodic height compiler

Source: [opus S79 (actual Lean diff)](https://github.com/eliottcassidy2000/math/commit/8b8c18d4443978bf92fe726c8d6baf2026c7c90a), LRCMultiKillerWindow13.lean, teeth13_mass_far. The sub-gap lemma is correct, but its planned S78 consumer had an invalid height-forcing premise (see previous transfer). This extension uses correlated translations of the entire safe window, not a claim about all heavy lifts or a new Lean build.

## Exact orbit-averaged mass

Let h in (0,1/2), p=2h. Suppose a core has speeds divisible by g and is safe throughout interval I of length L. All I+j/g are safe for the core (integrate over marked copies, even if they overlap). For outsider v, put d=gcd(g,v), q=g/d, w=v/d. On each t the phases v(t+j/g) run through q equally spaced points, each repeated d times. For A=floor(qp), u={qp}, exactly A points hit the open danger arc except on a single interval in the qvt phase of length u, where A+1 do. That interval is centered at 0 if A even, 1/2 if A odd, by counting integers in [-qh-qvt,qh-qvt]. Endpoints are irrelevant to mass. Thus the averaged fraction of the g-window copies lost to this outsider is

(A + (1/L) integral_I 1_{arc_u}(qv t) dt)/q.

If u=0, this is p exactly, no boundary cost. Otherwise for x=qvL the maximal fraction over starting phase is
[A+f_u(x)]/q, f_u(x)=(u floor(x)+min(u,{x}))/x.
It follows by peeling full periods plus the residual interval, placing the latter to maximize overlap with one arc. The envelope sup_{y>=x} f_u(y) is max(f_u(x), u(k+1)/(k+u)), k=ceil(x-u): subsequent maxima occur at k+u and decrease. This is the orbit-averaged analogue of the ordinary single-window peak tariff. Using actual phase can substantially improve it.

Summing these individual fractions is a valid union bound **without independent sheets**. If the sum is <1 there is strictly positive surviving measure on the marked windows. For g-scaled core and fixed gcd class, the normalized outsider w is the natural coordinate, rather than v (or an independent residue).

## Exact 12-speed infinite family

Take core g*[1,2,3,4,5,6], g>=2. At h=2/25, the interval I=[12/(150g),23/(150g)] is safe: every core phase lies between h and 1-h. L=11/(150g). Let six additional speeds be distinct and coprime to g. (The exact mass formula also works for non-coprime additions.) Then q=g, w=v, qvt traverses [12w/150,23w/150]. Set A=floor(4q/25), u=6*(4q mod 25) in *integer* 150-grid units, c=0 or75 according to parity A. Define
F(t)=u floor((t-c+u/2)/150) + min(u,(t-c+u/2) mod 150).
The averaged loss is exactly
B(q,w)=(11Aw+F(23w)-F(12w))/(11qw).
Direct integer clip checks for all g=2..24, v=1..120 (2,760 checks), including noncoprime cases, agree.

The signed discrepancy D(w)=150[F(23w)-F(12w)]-11uw depends ONLY on w mod150, since F(t+150)=F(t)+u. Therefore B=p+D(w)/(1650qw). For a positive-D residue class, the largest six losses for w>=W are its first six allowed positive w; later ones are dominated by those six. Nonpositive classes have loss <=p. Class r admits a coprime w iff gcd(r,gcd(150,q))=1, by CRT. Gather the candidates, sort D(w)/w, retain six largest, fill with p if necessary. This is the exact supremum sum of six distinct losses: arbitrarily large coprime speeds from any allowed class can approach p, and only positive discrepancies can exceed it. It is nonincreasing in W; it is an upper bound on the physical union, not necessarily its measure.

For q>=150 the crude bound B<=ceil(4q/25)/q<1/6 already suffices (strict because ceil(y)-y<1). For 2<=q<=150 exact replay gives the following first sufficient W (unlisted q have W=1):
2:100, 3:74, 4:48, 5:23, 7:7, 8:12, 9:12, 10:4, 11:6, 14:2, 15:9, 16:8, 17:9, 21:5, 22:4, 23:5, 27:2, 29:3.

Consequently ALL g>=2 and six distinct outsiders coprime to g with minimum >=100 have STRICT clearance >2/25. Much stronger individual caps: g=11 needs only W=6, whose exact top six are w=6,12,18,17,19,25; their total fee is 973558/977075 <1. The phase-free orbit envelope had W=24 even using sorted distinct speeds. At g=2 the exact cap is 100 (odd outsiders then >=101), versus 212 for the envelope. When g=13 every distinct coprime bank closes by this test, with no lower bound on the outside speeds. These are all-height structured theorems, not an assertion that all 12 speeds or all multi-lift patterns work. The statements at W are sharp for this particular sum-of-marginal-fees rule only.

## Exact replay (JS)

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function gb(a,b){while(b)[a,b]=[b,a%b];return a}
function R(n,d){n=BigInt(n);d=BigInt(d);let g=gb(n,d);return [n/g,d/g]}
function plus(a,b){return R(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function Fof(q){const A=Math.floor(4*q/25),u=6*((4*q)%25),c=A%2?75:0;
 const F=t=>{let x=t-c+u/2,k=Math.floor(x/150),r=x-150*k;return k*u+Math.min(u,r)};
 return {A,u,F};
}
let checks=0;
for(let g=2;g<=24;g++)for(let v=1;v<=120;v++){
 const d=gcd(g,v),q=g/d,w=v/d,{A,F}=Fof(q);
 let num=A*11*w+F(23*w)-F(12*w),den=q*11*w,s=0;
 for(let j=0;j<g;j++){
  let a=v*(12+150*j),b=v*(23+150*j);
  for(let m=Math.floor(a/(150*g))-1;m<=Math.floor(b/(150*g))+1;m++)
   s+=Math.max(0,Math.min(b,150*g*m+12*g)-Math.max(a,150*g*m-12*g));
 }
 if(s*den!==num*g*11*v)throw Error([g,v,s,num,den]);checks++;
}
console.log('clip checks',checks);
function exact(q,W){
 const {A,u,F}=Fof(q);let items=[];
 for(let r=0;r<150;r++){
  let D=150*(F(23*r)-F(12*r))-u*11*r;
  if(D<=0||gcd(r,gcd(150,q))!==1)continue;
  let w=r+150*Math.ceil((W-r)/150);
  for(let i=0;i<6;){if(gcd(w,q)===1){items.push({w,D,fee:R(A*11*w+F(23*w)-F(12*w),q*11*w)});i++}w+=150}
 }
 items.sort((a,b)=>b.D*a.w-a.D*b.w);
 const top=items.slice(0,6);
 let s=top.reduce((s,x)=>plus(s,x.fee),[0n,1n]);
 for(let i=top.length;i<6;i++)s=plus(s,[4n,25n]);
 return {s,top};
}
for(let q=2;q<=150;q++){
 let l=0,h=213;
 let hi=exact(q,h).s;if(hi[0]>=hi[1])throw Error('upper');
 while(h-l>1){let m=(h+l)>>1,{s}=exact(q,m);if(s[0]<s[1])h=m;else l=m}
 if(h>100)throw Error('uniform cap');
 if(h>1)console.log(q,h);
}
console.log(exact(11,6),exact(2,100));
```

The integer products used for sorting and exact clip are safely below 2^53 (small q and bounded candidate progression searches); fee summation is BigInt. Equivalent code executed. Strictness follows from positive measure and removal of finitely many equality points. Averages are marked-copy measure, not multiplication of independent probabilities.

Archive links: [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [adaptive prefix budget](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [four-window coupling](https://github.com/eliottcassidy2000/math/blob/c10693a9478f93df9940661cb998d8f290fba791/01-canon/theorems/THM-528-lrc-gp-coupling-four-window-decoupling.md). Erdős's [translated-comb certificate](https://github.com/eliottcassidy2000/each-problem/commit/cbea90e6aed00b1f23058093f857029ff01eead2) retains the latent common fast phase. Here the translated core gives an exact finite cyclic phase filter, with no large-height asymptotic required.
