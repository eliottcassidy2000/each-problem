# Transfer 727 — all-optima safe-peel deck and two thresholds
Source [KPS July 5 S13 HYP-4157 actual receipt](https://github.com/eliottcassidy2000/math/commit/3af6656096208ea28a71ba165696ef86b1c9e43d), logical index 3009. The receipt is the explicit mathematical safe-peel lemma and 18,515/18,563 tally, marked partial. Distinguish thresholds: a removed runner safe at 2/25 on an optimum of the 11-subset proves the 12-set margin >=2/25 IF the child margin >=2/25. It does NOT directly certify >=1/12; the removed runner must itself clear 1/12 to give that stronger assertion. In every finite box below we directly checked every child has max >=1/12, so no external LRC citation is needed.

## Exact results
For B positive, all 12-element subsets of [1,B], no gcd/covering/minimum restriction. First optimum means first by increasing denominator and numerator, modulo symmetry; all optimum means all reduced maximizing times. A parent is counted if ANY deletion child has a suitable witness. The following are counts of distinct parents, not deletion incidences.

| B | 11-subsets | 12-subsets | all-optima clears 2/25 | first only | all-optima clears 1/12 | first only |
|---:|---:|---:|---:|---:|---:|---:|
| 18 | 31824 | 18564 | 18515 | 18505 | 18501 | 18482 |
| 20 | 167960 | 125970 | 125733 | 125688 | 125595 | 125527 |
| 22 | 705432 | 646646 | 645988 | 645796 | 645650 | 645400 |

At B=18 independently reproduce 18,515 of 18,564 (AP is the one excluded floor case), including 10 recovered only by retaining all optima. At B=22 exactly 645,988 parents pass 2/25, 645,650 pass 1/12; full ties recover 192 and250 respectively. Thus 338 parents are certified by the lower threshold but not the higher one. Every one of the 658 residual parents is explicitly evaluated; only the AP has M<2/25 and none lie strictly in the gap. One residual has exactly 2/25. This result is a sharper finite peel classification, not an unrestricted spectrum proof. Earlier transfer 719 already proves the gap absent through height50 by a different procedure; the new object here is the complete deletion-optimum certificate tally and its tie sensitivity.

Residual histograms (rational M : count):
B=18: {"1/13":1,"2/23":6,"1/10":13,"1/11":13,"2/21":12,"2/19":2,"3/29":2}
B=20: {"1/13":1,"2/23":34,"1/10":23,"1/11":52,"2/21":68,"2/19":3,"3/29":11,"3/32":10,"1/12":3,"2/25":1,"3/31":12,"3/35":2,"2/17":2,"3/28":10,"1/9":2,"4/37":2,"4/35":1}
B=22: {"1/13":1,"2/23":50,"1/10":98,"1/11":87,"2/21":73,"2/19":65,"3/29":95,"3/32":21,"1/12":6,"2/25":1,"3/31":29,"3/35":4,"2/17":2,"3/28":33,"1/9":39,"4/37":22,"4/35":9,"4/41":14,"4/39":4,"4/43":1,"4/33":3,"1/8":1}

## Exact compiler
For distinct positive speeds, a positive non-roof local maximum has an increasing and a decreasing active tooth, giving a time m/(u+v) with denominator <=2B-1. If a roof maximum 1/2 occurs it is on the q=2 grid (if all speeds odd after removing their common power of two, q=2 times that power of two; more generally the roof at t has two distinct speeds at half-integer phases, hence their sum times t is integral, and denominator <=2B-1). Thus the grid covers every maximum. By symmetry use reduced 0<t<=1/2. At fixed time, group literal numerator distances by their integer level. Enumerate only 11-subsets of the mask clearing the known floor 1/12; retain maxima by exact cross-products and the union of removed-runner safe masks at each equal optimum. Assert every child got a floor-safe time. Then parent safe-peel evaluation is a simple OR over the 12 deletion cards. For residual parents independently scan every rational grid via physical speeds. Exact direct all-child scans (without the floor optimization) independently reproduce every count. The fast method uses 742,845 +4,717,245 +23,898,980=29,359,070 child/time visits, instead of testing every grid time against every child. The max number of maximizing time classes for an 11-set in these boxes is 5,9,9.

```js
function census(B) {
 const gcd=(a,b)=>b?gcd(b,a%b):a, all=(1<<B)-1,N=all+1,
 pop=x=>{let c=0;while(x){x&=x-1;c++}return c};
 const bh=new Uint8Array(N),bq=new Uint8Array(N),opt=new Uint32Array(N),
 opt12=new Uint32Array(N),first=new Uint32Array(N),first12=new Uint32Array(N);
 let ts=0,visits=0;
 for(let q=2;q<=2*B-1;q++)for(let a=1;2*a<=q;a++)if(gcd(a,q)===1){
  ts++;let g=Array(1+(q>>1)).fill(0),s12=0,s25=0;
  for(let w=1;w<=B;w++){let x=a*w%q,x2=Math.min(x,q-x),bit=1<<(w-1);
    g[x2]|=bit;if(12*x2>=q)s12|=bit;if(25*x2>=2*q)s25|=bit;}
  let k=pop(s12);if(k<11)continue;
  let slots=[];for(let w=s12;w;w&=w-1)slots.push(w&-w);
  let gs=g.map((mask,h)=>[h,mask]).filter(z=>12*z[0]>=q&&z[1]);
  for(let z=(1<<11)-1;z<(1<<k);){
   let s=0;for(let b=z;b;b&=b-1)s|=slots[31-Math.clz32(b&-b)];
   let h=0;for(let [x,m] of gs)if(m&s){h=x;break}visits++;
   let cmp=h*bq[s]-bh[s]*q;
   if(!bq[s]||cmp>0){bh[s]=h;bq[s]=q;opt[s]=first[s]=s25;opt12[s]=first12[s]=s12}
   else if(cmp===0){opt[s]|=s25;opt12[s]|=s12}
   let c=z&-z,r=z+c;z=(((r^z)>>>2)/c)|r;
  }
 }
 const any=new Uint8Array(N),strong=new Uint8Array(N);let childn=0;
 for(let s=(1<<11)-1;s<=all;){childn++;if(!bq[s])throw Error("floor failure");
   for(let w=all^s;w;w&=w-1){let bit=w&-w,p=s|bit;
     if(opt[s]&bit)any[p]|=1;if(first[s]&bit)any[p]|=2;
     if(opt12[s]&bit)strong[p]|=1;if(first12[s]&bit)strong[p]|=2;}
   let c=s&-s,r=s+c;s=(((r^s)>>>2)/c)|r;}
 let hist=[0,0,0,0],hist12=[0,0,0,0],residual=[];
 for(let s=(1<<12)-1;s<=all;){hist[any[s]]++;hist12[strong[s]]++;
   if(!any[s])residual.push(s);let c=s&-s,r=s+c;s=(((r^s)>>>2)/c)|r;}
 const score={};for(let s of residual){let b=0,d=1;
   for(let q=2;q<=2*B-1;q++)for(let a=1;2*a<=q;a++)if(gcd(a,q)===1){
     let h=q;for(let i=0;i<B;i++)if(s>>i&1){let x=a*(i+1)%q;h=Math.min(h,x,q-x)}
     if(h*d>b*q){b=h;d=q}}
   let g=gcd(b,d),k=(b/g)+"/"+(d/g);score[k]=(score[k]??0)+1}
 return {B,ts,visits,childn,hist,hist12,score,residual:residual.length};
}
console.log([18,20,22].map(census));
```
Here hist indexes 0 = neither, 1 = all-optima only, 3 = first-optimum and all-optima; index2 must be zero. The same convention applies to hist12.

## Connections
Three archive lenses: [finite additive orthogonality and band coefficient](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L17300-L17308), [self-complementary containment versus distinguishing](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L32200-L32208), [endpoint domination vs interior cell deficit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51900-L51908). The peer's [shared-bit shell transfer](https://github.com/eliottcassidy2000/each-problem/commit/89f0bc525b307102903df79ff7063e8ffaf8dae8) similarly combines actual named reads without multiplying independent success probabilities; the union of all optimizer masks is the missing register here. Next test whether a constant number of near-optimal *child local maxima* (not arbitrary grid times) suffices on the residual, preserving the actual threshold instead of assuming the stronger floor.
