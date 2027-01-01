# S141b transfer 744: second-value induction fails at the neighboring orders; exact two-tail classification

Source logical index 3026, [Klein S141b actual close-out](https://github.com/eliottcassidy2000/math/commit/44cf35cbf16733a4e64e68b55d67f5cc5a41a39c). The synthesis proposes an induction of uniqueness and second-value gap via AP-base plus drag. Its 167 sampled middle-strip families do not prove either hypothesis. The 12-moving-runner gap remains open. Importantly the *universal* induction as phrased cannot work: even the dense two-tail family contains non-AP equalities and strict intermediate values at other orders. The standard Graham-type exceptional family at 13 is not a new discovery; here is a uniform exact all-height classification of this subfamily at the actual second-value threshold through 60, including intermediates.

## Exact classification
Let n be the number of moving runners, 4<=n<=60, and S={1,...,n-2,v,w}, n-1<=v<w. Write h=2/(2n+1). The only rows with M(S)<h are
- (v,w)=(n-1,n) for every n, with M=1/(n+1);
- n in {7,13,19,25,31,37,43,49,55} and (v,w)=(n,2(n-1)) or (n,3(n-1));
- n=31 and (v,w)=(31,120).

For the second family M=1/(n+1) for the 2(n-1) row and M=3/(3n+2) for the 3(n-1) row except n=31, where M=1/32 as well. The final exceptional row has M=4/127. These are strict counterexamples to the proposed all-n gap 1/(n+1) versus 2/(2n+1) and AP uniqueness, not to Lonely Runner. At n=12 the only exceptional row in this whole unbounded height subfamily is the usual AP; the sample minimizer {1,...,10,197,198} is automatically certified by the large-tail bound below. No assertion that the n≡1 mod6 pattern is exhaustive beyond 60.

## All-height reduction, valid at every n>=4

Put N=2n+1. The primary safe interval of the core is I=[2/N,(N-2)/(N(n-2))], of length L=3/(N(n-2)). For a positive integer speed x, its bad-comb measure on any interval of length L is bounded by 2h L+2h(1-2h)/x: split into full periods plus one leftover; on a fractional period f in [0,1], the bad portion is at most min(f,2h), with min(f,2h)-2hf<=2h(1-2h). Thus if the two outsiders make M<h, their open dangerous sets must cover I and

 (1-4h)L <= 2h(1-2h)(1/v+1/w) < 4h(1-2h)/v.

It suffices to test v<=floor(8(N-4)(n-2)/(3(N-8))). This argument is the prior [S52 height cap](https://github.com/eliottcassidy2000/each-problem/commit/dc1edbb0dfd4456a3e4d2df490ca39ff51980d38), now applied to the actual second-value target without a covering hypothesis. For each such v, clip I by the closed safe intervals [(Nj+2)/(Nv),(N(j+1)-2)/(Nv)]. If the largest component has length W>0, the last speed's open bad comb cannot cover it unless 2h/w>W; hence only w<ceil(2h/W) need testing. All tested v have W>0. This gives an exhaustive finite bank at every specified n despite unbounded heights. If the last clip leaves any closed point, even a singleton, there is no strict beater. Otherwise repeat the clip on the ENTIRE interval [0,1/2] with all n speeds, not just the primary component. Compactness gives strict inequality exactly when this final safe set is empty.

At n=12: v<=32, only v=11,12,13,23,24 have nonempty residual w searches (v=11 cutoff44; v=12 cutoff80; v=13 cutoff18; v=23 cutoff46; v=24 cutoff30). 130 rows; 6 primary-component failures, 1 actual failure (AP). Across all n=4..60, 59,310 candidate checks, 1,102 primary-component failures, 76 total global failures (57 AP + 19 non-AP). These counts include no finite speed assumptions. Pair-sum grid evaluation of the final failures independently recovers the stated exact maximum values: at any positive maximum below 1/2, a positive-slope and negative-slope distance segment bind, so a time j/(a+b) suffices; half-integral peaks are also caught by a=b. Reflection reduces to half a period.

## Replay (small exact integer ratios)

```js
const cmp=(a,b)=>a[0]*b[1]-a[1]*b[0],
 max=(a,b)=>cmp(a,b)>=0?a:b,min=(a,b)=>cmp(a,b)<=0?a:b;
function clip(I,v,N){
 let o=[];
 for(let [a,b] of I)
  for(let j=Math.max(0,Math.floor(v*a[0]/a[1])-1);j<=Math.floor(v*b[0]/b[1])+1;j++){
   let l=max(a,[N*j+2,N*v]),r=min(b,[N*(j+1)-2,N*v]);
   if(cmp(l,r)<=0)o.push([l,r])
  }
 return o
}
function exact(v){
 let bn=0,bd=1;
 for(let i=0;i<v.length;i++)for(let j=i;j<v.length;j++){
  let q=v[i]+v[j];
  for(let a=1;a<=q/2;a++){
   let r=Math.min(...v.map(x=>{let w=x*a%q;return Math.min(w,q-w)}));
   if(r*bd>bn*q){bn=r;bd=q}
  }
 }
 return [bn,bd]
}
let count=0,local=0,bad=[];
for(let n=4;n<=60;n++){
 let N=2*n+1,I=[[[2,N],[N-2,N*(n-2)]]];
 let cap=Math.floor(8*(N-4)*(n-2)/(3*(N-8)));
 let core=Array.from({length:n-2},(_,i)=>i+1);
 let G=[[[0,1],[1,2]]];for(let a of core)G=clip(G,a,N);
 for(let v=n-1;v<=cap;v++){
  let J=clip(I,v,N),width=[0,1];
  for(let [a,b] of J){
   let d=[b[0]*a[1]-a[0]*b[1],a[1]*b[1]];
   if(cmp(d,width)>0)width=d
  }
  if(!width[0])throw Error('zero width');
  let wcap=Math.ceil(4*width[1]/(N*width[0]));
  for(let w=v+1;w<wcap;w++){
   count++;
   if(clip(J,w,N).length)continue;
   local++;
   if(clip(clip(G,v,N),w,N).length)continue;
   let [a,b]=exact([...core,v,w]);
   let expected=v===n-1&&w===n ? [1,n+1] :
     n%6===1&&v===n&&w===2*(n-1) ? [1,n+1] :
     n%6===1&&v===n&&w===3*(n-1) ? (n===31?[1,32]:[3,3*n+2]) :
     n===31&&v===31&&w===120 ? [4,127]:null;
   if(!expected||a*expected[1]!==b*expected[0])throw Error(JSON.stringify({n,v,w,a,b}));
   bad.push([n,v,w,a,b]);
  }
 }
}
if(count!==59310||local!==1102||bad.length!==76)throw Error('counts');
console.log(count,local,bad.length)
```

Three archive lenses: [S204 AP-tail puncture](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70659), [S52 false finite-height extrapolation](https://github.com/eliottcassidy2000/math/commit/7e95f7e7017bc6d7580b6d028b81832474510e4d), and [S49 structured pin census](https://github.com/eliottcassidy2000/math/commit/5e14bd9d43e3d2622adeac7a09da120dfb749362) distinguish genuine global optimum from local interval obstruction. Peer [Littlewood oriented Farey holes](https://github.com/eliottcassidy2000/each-problem/commit/3dde024de76654aec03f332ea5a82b1785ebfe11) likewise retains asymmetric endpoint owners; an analytic classification of the new exceptional n≡1 mod6 rows should use those exact full-core windows rather than unproved universal induction.
