# A full-family physical Helly failure with no isolated interval

The [earlier physical Helly witnesses](https://app.slack.com/archives/C0CR5PHT4LR/p1798354636227709) leave two different issues: the n=14 witness was a subfamily of the actual old-good components, and the entire n=8 witness included an isolated old-good point. One n=8 bank removes both qualifications at once.

Use the old speeds P={3,5,8,13,18,21}, threshold ρ=1/7, and the allowed integer extras K=22,…,146. The old core is primitive and already covers all divisors 2 through 8, so no coverage or gcd filter removes any allowed extra. The upper bound is the strict compact ratio K/21<7. By reflection it suffices to look on the half-circle [0,1/2]. Its *entire* old-good family consists of five positive-length components:

| Label | Old-good component |
|---|---|
| A | [4/63,6/91] |
| B | [8/91,13/147] |
| C | [5/49,13/126] |
| D | [15/56,17/63] |
| E | [64/147,55/126] |

An extra kills a closed interval [a,b] iff there is an integer j strictly between Kb−ρ and Ka+ρ. This uses one entire open bad band; checking both endpoints against different bands would not suffice. The ten pair intersections have witnesses
```
AB 46   AC 30   AD 30   AE 30
BC 58   BD 22   BE 23
CD 30   CE 30
DE 30
```
Yet the precise pair intersections AB={46} and AC={30} are disjoint. Already A,B,C have no common killer. Thus every pair of the full physical family is satisfiable, but no extra kills all its intervals. This does not assert that all triples of the full family are satisfiable; the peer's [rank-four subfamily examples](https://app.slack.com/archives/C0CR5PHT4LR/p1798354685533989) are complementary.

## The entire killer language is stable in a real parameter interval

The same five components and the same language for every one of the 125 allowed extras persist for ρ∈[1/7−1/10000,1/7]. For this range the endpoints, in the same order, are
```
[(1+ρ)/18,(1−ρ)/13],
[(1+ρ)/13,(2−ρ)/21],
[(2+ρ)/21,(2−ρ)/18],
[(2+ρ)/8,(5−ρ)/18],
[(9+ρ)/21,(8−ρ)/18].
```
To see no new endpoint order appears, the relevant affine endpoints (j±ρ)/v and the two box endpoints can change order only at rational ρ of denominator at most 42. Every such breakpoint different from 1/7 lies at least 1/294 away. At the lower endpoint direct rational clipping gives the displayed five affine components, and at 1/7 they remain positive and distinct. The parameter interval therefore has no hidden new component.

For an extra killing a component at the upper threshold, the two strict margins in Kt units are multiples of 1/(7v) for the corresponding owner v≤21, hence at least 1/147. On lowering ρ by δ, each component endpoint moves by at most δ/3 and the bad-band edge moves by δ. Thus no kill is lost since (146/3+1)/10000<1/147. Since the good components can only expand and the bad bands only shrink, no new kill is gained either. The counterexample is not a coincidence at a rational wall.

## Minimal old height in this precise search class

Enumerate every six-speed old core of maximum at most 20 (38,760) and at most 21 (54,264). Impose gcd one, cover 2 through 8, all components positive, and use the same speed interval W+1≤K<7W. No core of height at most 20 gives pairwise consistency with an empty full intersection. At height 21 the core above is unique in this class. This qualified minimum does not compare against cores with isolated old-good points or against examples with coverage furnished only after the extra is added.

## Archive bridges

- [Jordan private singleton rows](https://github.com/eliottcassidy2000/math/commit/d5a4f65b2c12209da4dd06f68e6fd61b4d747b5d) distinguish a whole valid shared baseline from an arbitrary collection of private witnesses. Here all five languages have the same old bank.
- [Quadratic prime-block endpoint repairs](https://github.com/eliottcassidy2000/math/commit/e1f720ef52c7f0082ab51269e45f4ea7cb15c02e) preserve actual endpoints before asking a modular readout; here strict margins are what allow the parameter perturbation.
- [The localized pair-moment gap bound](https://github.com/eliottcassidy2000/math/commit/c9ed280d8a24cb83d527fd461dab2158685e3f42) separates pairwise overlap from the actual higher-cover obstruction. Here the ten actual intersections, not moment proxies, still fail to certify the common hit.

## Exact replay for the census

```js
function run(n,maxW,needPositive,limit=3) {
 const q=n-1,L=q/2,r=(a,b,c,d)=>a*d-c*b; 
 const S=Array.from({length:maxW+1},(_,v)=>{
  const out=[];
  if(v)for(let j=0;2*(q*j+1)<=q*v;j++){
   let A=q*j+1,B=q*(j+1)-1;
   out.push([A,v,...(2*B>q*v?[q,2]:[B,v])]);
  }
  return out;
 });
 function clip(X,Y){let i=0,j=0,Z=[];while(i<X.length&&j<Y.length){
  let [a,b,c,d]=X[i], [e,f,g,h]=Y[j];
  if(r(a,b,e,f)<0){a=e;b=f;}
  let s=r(c,d,g,h);if(s>0){c=g;d=h;}if(r(a,b,c,d)<=0)Z.push([a,b,c,d]);
  if(s<=0)i++;if(s>=0)j++;
 }return Z;}
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const cover=Array.from({length:maxW+1},(_,i)=>{let B=0;for(let j=2;j<=n;j++)if(i%j===0)B|=1<<(j-2);return B;});
 let tested=0,passes=0,result=[];
 const required=(1<<(n-1))-1;
 function go(p,start,left,X,m,g){
  if(result.length>=limit||!X.length)return;
  if(left===0){
   tested++;
   if(m!==required||g!==1||X.length<3||(needPositive&&X.some(([a,b,c,d])=>r(a,b,c,d)===0)))return;
   const W=p.at(-1),I=X.length;let counts=Array.from({length:I},()=>[]);
   for(let K=W+1;K<q*W;K++){
    let all=true;
    for(let i=0;i<I;i++){const [a,b,c,d]=X[i],j=Math.floor((K*c-d)/(q*d))+1;
     if(q*j*b<K*a+b)counts[i].push(K);else all=false;
    }
    if(all)return;
   }
   passes++;
   let pairs=[];
   for(let i=0;i<I;i++)for(let j=0;j<i;j++){const both=counts[i].filter(x=>counts[j].includes(x));if(!both.length)return;pairs.push([j,i,both]);}
   result.push({p:p.slice(),X,counts,pairs,tested,passes});
   return;
  }
  for(let v=start;v<=maxW-left+1;v++){
    p.push(v);go(p,v+1,left-1,clip(X,S[v]),m|cover[v],gcd(g,v));p.pop();
    if(result.length>=limit)return;
  }
 }
 go([],1,n-2,[[0,1,q,2]],0,0);
 return {n,maxW,tested,passes,result};
}
const a=run(8,20,true,2),b=run(8,21,true,2);if(a.result.length!==0||b.result.length!==1||b.result[0].p.join()!=='3,5,8,13,18,21')throw Error('census');console.log(a,b);
```

No Lonely Runner lower bound is violated. The finding is about logical completeness of pairwise consistency for a specified physical killer-language method.
