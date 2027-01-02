# S37: arithmetic complexity versus physical height; a complete 3/38 phase-pair certificate through height 60

Named transfer 813, logical index 3095, kind-pasteur 2026-07-06 S37. [Source reflection](https://github.com/eliottcassidy2000/math/blob/27c9c9c58cfb4628963b71ec402a74ede364b7cf/07-reflections/the-complexity-is-one-parameter-four-agents-converge-kps-S37.md), actual script and output read. S37 identifies the first-gap parameter with several arithmetic reads but a denominator bound by itself cannot upper-bound physical height. The exact new finite certificate below rules out the specific n=12 mediant 3/38 through maximum speed 60 without enumerating speed sets.

## Exact rational complexity coordinates

For reduced M=s/(Ns+k) strictly between 1/(N+1) and 2/(2N+1), define
 u=2k-s, v=s-k.
Then u,v are positive coprime integers, k=u+v, s=u+2v, q=(N+1)u+(2N+1)v. Indeed these are the unique coordinates in the unimodular Farey basis of the two endpoints; determinant -1. Conversely all positive coprime u,v give a reduced rational in the open gap. Thus exact count at order k is phi(k) for k>=2, and count through K is sum_(k=2)^K phi(k). The Stern-Brocot depth is exactly the number of subtractive Euclidean steps to (1,1), plus one. At depth d, min k=d+1, max k=F_(d+2), attained by repeated same-side and alternating moves respectively. Proof: start with (1,1); each step adds a positive coordinate to the other. Sorted coordinates at depth d are bounded by (F_(d+1),F_d), with equality by alternating. Every node is reached by a unique reverse subtraction path. Thus the handles lock arithmetic numerator and denominator, but do NOT identify order with the number of altered physical speeds.

A fixed primitive family size can have a fixed denominator and arbitrarily large height even when every peak denominator grows. For example take {1,D,2D,...,(m-1)D} with m>=3, D=m^a, a>=1. The consecutive core has maximum 1/m, by pigeonhole and its exact witnesses at units mod m (at that value the m points 0,Dt,...,(m-1)Dt have equal spacing). Some peak has speed 1 safe (choose the nearest lift to 1/2, distance at most 1/(2D)), hence the whole family has M=1/m. It is primitive; every peak time denominator is divisible by m^(a+1), since its numerator before reduction is coprime to m. This example is on a higher spectrum plateau, not strictly inside the first gap; it isolates why the source's asserted equivalence of a numerical denominator bound and a physical-height bound needs an additional first-gap rigidity theorem.

## Complete marked pair criterion for a bounded-height target

Suppose M(S)=s/q in lowest terms, 0<M<1/2, W=max speed. At a maximizer t, there are two distinct binding speeds u,v with opposite local slopes (all tent functions are piecewise linear with nonzero slopes away from zero and half; a strict positive interior peak must have both slopes). Consequently (u+v)t is integral, and t=a/d in lowest terms with d|u+v, q|d, d<=2W-1. The phase residues of the two binding speeds are precisely +sd/q and -sd/q. This is stronger than merely q<=2W. If W<q the only possibility is d=q and u+v=q, gcd(u,q)=1. The lower bound on W from such a pair is (q+1)/2 for q odd, q/2+1 for 4|q, and q/2+2 for q=2 mod4 (q>=6). These bounds are sharp for a LOCAL two-speed peak, not necessarily the global maximum. They hold because u is the unit just left of q/2; for even q=2 mod4 the nearer pair would have both speeds even and hence cannot yield an odd reduced numerator.

For fixed W, d, a and a binding pair u,v, let S0 be the entire pool of speeds <=W with ||za/d||>=s/q. A candidate n-set consists of u,v plus n-2 marks from S0. For every rational time c/e with e<=2W at which both binding speeds are strictly above s/q, form the BAD mask on the remaining pool of all speeds at or below s/q. Every candidate attaining M=s/q must hit every such mask. If a mask is empty, that single time defeats the entire pool. Conversely any set of n-2 distinct additional speeds satisfying the masks cannot have a strictly larger global maximum: every larger peak would occur either at a runner cusp or an intersection of two tent slopes, hence at a time with denominator <=2W. Thus if the pool has enough sites, the hitting test is an exact global criterion, not merely a sufficient exclusion, with primitivity a separate requirement. In particular, an impossible hitting problem proves exclusion without enumerating physical families.

## Exact target 3/38 at n=12

For W=21 (the first possible height), binding pair is {17,21}, t=+/-11/38. Allowed pool is {1,2,3,4,5,6,8,9,10,11,12,13,15,16,17,18,19,20,21}. One time 5/36 puts ALL these speeds strictly above 3/38. This one witness eliminates all binom(17,10)=19448 possible twelve-speed families at the first height.
At W=37, 48, 60 enumerate all reduced peak times with q|d, d<=2W and every oppositely binding pair. The hitting search cap is 10 additional speeds. Exact results:
- W37: 9 marked pair cases, 4,862 recursive nodes, none feasible.
- W48: 18 cases, 61,994 nodes, none feasible.
- W60: 30 cases, 1,556,001 nodes, none feasible.
No case used the 500,000-node per-case safety cutoff; maximum case nodes 845, 8,126, 138,422 respectively. Each exclusion covers all smaller heights by containment, independent of primitive gcd. This is a proof for a single rational candidate and height cutoff, not the entire first gap or a uniform physical height bound.

```js
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
function pop(x){let n=0;while(x){x&=x-1n;n++}return n}
function ch(a){let out=[];for(let k=0;a;k++,a>>=1n)if(a&1n)out.push(k);return out}
function solver(E,cap){
 if(E.some(e=>e===0n))return {min:null,nodes:0};
 let es=[...new Set(E)].sort((a,b)=>pop(a)-pop(b)),keep=[];
 for(let a of es)if(!keep.some(b=>(b&a)===b))keep.push(a);
 let nodes=0,best=cap+1,seen=new Map;
 function rec(es,c){nodes++;if(nodes>500000)return;
 for(;;){if(c>=best)return;if(!es.length){best=c;return;}
 let key=es.map(String).join(",");if(seen.has(key)&&seen.get(key)<=c)return;seen.set(key,c);
 let union=0n,lb=0;for(let e of es)if(!(union&e)){union|=e;lb++}
 if(c+lb>=best)return;
 let first=es.find(x=>pop(x)===1);if(first){c++;es=es.filter(x=>!(x&first));continue}break;}
 let e=es[0];let choices=ch(e).map(j=>{let b=1n<<BigInt(j);return {b,E:es.filter(x=>!(x&b))}}).sort((a,b)=>a.E.length-b.E.length);
 for(let x of choices)rec(x.E,c+1)
 }
 rec(keep,0);return{min:best,nodes,uncertain:nodes>500000}
}
for(let W of [37,48,60]){
 let count=0,nodes=0,maxNodes=0;
 for(let d=38;d<=2*W;d+=38)for(let a=1;a<=d/2;a++){
  if(gcd(a,d)!==1)continue;
  let S=[],plus=[],minus=[],sd=3*d/38;
  for(let z=1;z<=W;z++){let r=z*a%d;
   if(Math.min(r,d-r)>=sd)S.push(z);
   if(r===sd)plus.push(z);if(r===d-sd)minus.push(z)}
  for(let u of plus)for(let v of minus){
   let pool=S.filter(z=>z!==u&&z!==v),E=[];
   for(let q=2;q<=2*W;q++)for(let c=1;c<=q/2;c++){
    const safe=z=>{let r=z*c%q;return Math.min(r,q-r)*38>3*q};
    if(!safe(u)||!safe(v))continue;
    let b=0n;pool.forEach((z,i)=>{if(!safe(z))b|=1n<<BigInt(i)});E.push(b)
   }
   let r=solver(E,10);count++;nodes+=r.nodes;maxNodes=Math.max(maxNodes,r.nodes);
   if(r.uncertain||(r.min!==null&&r.min<=10))throw Error("not certified");
  }
 }
 console.log({W,count,nodes,maxNodes});
}
```

The solver's inclusion deletion retains minimal bad sets, singleton branching is forced, and every set of disjoint bad masks charges distinct chosen vertices. Memoization only skips a repeated residual reached with at least as many picks. If no feasible <=10 set is reached, a complete branch tree with these bounds certifies exclusion. All comparisons are exact integer.

Three actual archive lenses: [committed denominator wall](https://github.com/eliottcassidy2000/math/commit/384df567b719edfd3383c9737a951f21f4c60c8a) separates fixed denominator probes from actual height; [factorial graceful frozen tails](https://github.com/eliottcassidy2000/math/commit/c4f10435c2a269b569ad0811b799795369a1b9dc) distinguish the physical marked attachment from merely choosing a color; [tetrahedral two-sphere pencil](https://github.com/eliottcassidy2000/math/commit/04f449d74770f8cece0b27fa206a658ab9b53b96) identifies the remaining exact defect after six fixed incidences. The phase-conditioned hitting problem is the LRC counterpart of the recent exact Sierpinski support relaxations, with the marked probe fixing equality first rather than relaxing it away.
