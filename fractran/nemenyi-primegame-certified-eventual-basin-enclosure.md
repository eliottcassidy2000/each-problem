# Certified eventual PRIMEGAME basin densities to width 0.000032

Archive S135 [total fixed-program basin decider](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session135_fractran_tm_structure_20261101/primegame_machine/THEORY.md) already proves all three eventual basins decidable and their densities polynomial-time computable. Its uniform valuation caps can be expensive. We implement a sharper asymmetric finite census, integrating the whole onehot domain analytically and enumerating only a small multi-control bank. This is an enclosure of the **infinite time** basin densities, not a fixed-step or finite-integer sample.

## Certified intervals

Using exact rational arithmetic and outward decimal rounding:

    scaled seed2 escape basin: [0.583663220, 0.583695148]
    eventual two-cycle basin:  [0.415160461, 0.415192389]
    eventual six-cycle basin:  [0.001144390, 0.001176318]

The common uncovered density is strictly between .000031927 and .000031928. Thus roughly 58.37% of natural inputs join the seed2 trajectory after spectator scaling, roughly 41.52% enter two-cycles, and roughly 0.115% enter six-cycles. No rationality or special constant identification is claimed.

## Exact population split

For control valuation k=sum over 11,13,17,19,23,29, use the archive's complete onehot formula on k≤1. Its total density is C0(1+Σ1/p), where C0=∏(1−1/p) over the six controls. This is approximately .93788449721. The exact escape contribution is 50136286961664/86285158710179; the remaining onehot mass belongs to two-cycles.

For 2≤k≤5 enumerate the 455 weak compositions into six control coordinates. Data caps (a,b,c,d)=(12,8,6,5), inclusive. The resulting 2,235,870 input profiles are disjoint. The integer input mass denominator is

    D=1267202055842423695717710616157435286698424645636571393920000000.

The three exact accumulated multi-control mass numerators are:

    escape: 3307138897292891248934988335530760334412483745648985600000000
    period2: 73915121378585340274751197105304227258756817301455830312058880
    period6: 1450174166999196904765632327018301733577089366483191150018560

The exact total enumerated density is .062083575448886... . Add the exact onehot contribution to each applicable basin; the residual omitted mass is one minus their sum. Allocating all residual to any one basin gives the rigorous upper endpoint. No assumptions about eventual first-arrival times for unenumerated states are made.

## Classification and finite computation

Use the archive's total basin theorem. For k≤1 its invariant escape predicate suffices. While k>1, apply first-enabled ordered rules and stop either at that domain or at a periodic point (two/four? only periods two and six, per S129/S135). Cache classifications of visited states and their predecessors. The archive's nonincreasing positive-control budgets T,Q,k guarantee totality. In this bank T≤23 and Q≤18, k≤5, so data digits <64 and control digits ≤5; pack exactly using radix64 data and radix6 control places, well within 2^53. Thus memo keys are injective and integer-exact, not hashed approximate states. The run used 3,180,420 nonterminal steps/cache entries.

Standalone JS replay (large but finite):

```js
const P=[2,3,5,7,11,13,17,19,23,29];
const R=[[17,91],[78,85],[19,51],[23,38],[29,33],[77,29],
 [95,23],[77,19],[1,17],[11,13],[13,11],[15,2],[1,7],[55,1]];
const fact=n=>P.map(p=>{let v=0;while(n%p===0){n/=p;v++}return v});
const D=R.map(([a,b])=>fact(b));
const d=R.map(([a,b])=>fact(a).map((v,i)=>v-fact(b)[i]));
const guards=D.map(v=>v.flatMap((x,i)=>x?[i]:[]));
const delta=d.map(v=>v.flatMap((x,i)=>x?[[i,x]]:[]));
const base=[1,64,4096,262144,16777216,100663296,603979776,
 3623878656,21743271936,130459631616];
const key=x=>x.reduce((s,v,i)=>s+v*base[i],0);
const six=[4301,17765,16302,9867,8671,23023].map(fact);
function periodic(x){
 if(x[1]===0&&x[3]===0&&x.slice(6).every(y=>y===0)
 &&((x[4]>=1&&x[5]===0)||x[5]===1))return 2;
 for(let b of six){
  let ok=true;
  for(let i=0;i<10;i++)if([1,2,3,6,9].includes(i)?x[i]!==b[i]:x[i]<b[i]){
   ok=false;break;
  }
  if(ok&&!(x[0]>b[0]&&x[7]>b[7]))return 6;
 }
 return 0;
}
let memo=new Map,steps=0,computed=0;
function classify(x){
 let z=x.slice(),trail=[],ans=0;
 while(true){
  let k=z.slice(4).reduce((a,b)=>a+b,0);
  if(k<=1){
   let q=k?z.findIndex((v,i)=>i>=4&&v):0,a=z[0],b=z[1],c=z[2],d=z[3];
   let p=q===0?a+b>0:q===4||q===5?a+c>0&&b+d>0:q===8?true:a+c>0;
   ans=p?1:2;break;
  }
  let K=key(z),hit=memo.get(K);
  if(hit){ans=hit;break}
  ans=periodic(z);if(ans)break;
  trail.push(K);
  let j=guards.findIndex(g=>g.every(i=>z[i]>0));
  for(let [i,v] of delta[j])z[i]+=v;
  steps++;
 }
 for(let K of trail)memo.set(K,ans);
 return ans;
}
let caps=[12,8,6,5,5,5,5,5,5,5];
let weights=P.map((p,i)=>Array.from({length:caps[i]+1},(_,e)=>
 BigInt(p-1)*BigInt(p)**BigInt(caps[i]-e)));
let den=P.reduce((s,p,i)=>s*BigInt(p)**BigInt(caps[i]+1),1n);
let mass={1:0n,2:0n,6:0n};
let controls=[];
function rec(a,k){
 if(a.length===6){if(k>=2)controls.push(a);return}
 for(let j=0;j<=5-k;j++)rec([...a,j],k+j);
}
rec([],0);
for(let c of controls){
 let w=c.reduce((s,v,i)=>s*weights[i+4][v],1n);
 for(let a=0;a<=caps[0];a++)for(let b=0;b<=caps[1];b++)
 for(let d=0;d<=caps[2];d++)for(let e=0;e<=caps[3];e++){
  let v=classify([a,b,d,e,...c]);
  mass[v]+=w*weights[0][a]*weights[1][b]*weights[2][d]*weights[3][e];
  computed++;
 }
}
console.log({computed,steps,den:String(den),
 mass:Object.fromEntries(Object.entries(mass).map(([k,v])=>[k,String(v)]))});
```

Arithmetic exactness: the guards are squarefree and use only the named active primes, so checking all required exponents >0 is equivalent to divisibility. The cycle test implements the archived phase-base coprimality conditions directly. The union of censused multi-control cylinders and exact whole onehot cylinder masses is disjoint; their lower sum is therefore rigorous without a statistical sampling model.

Three archive roots: S129 ordered guard-box finite-depth density, S126 size-weighted balance survival, S124 nonlattice prefix-weight law. Here the total basin decider upgrades a sequence of lower bounds to an explicit certified real interval. No general FRACTRAN halting or Collatz theorem follows.
