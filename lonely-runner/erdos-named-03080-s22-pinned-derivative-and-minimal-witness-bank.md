# S22 — the pinned derivative is not invariant, and exactly 15 times suffice for the binary 13-lift cube

Named archive session 798/5392, index 3080, kind-pasteur:2026-07-06:s22, [receipt 45fc255e84588403cb3048d70e4f84a9e3722b4e](https://github.com/eliottcassidy2000/math/commit/45fc255e84588403cb3048d70e4f84a9e3722b4e). Actual [script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc_nearap_rigidity_kps_S22.py) and [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc_nearap_rigidity_kps_S22.out) read. The output records one nonzero tight binary lift (the dilation 2*AP) and zero open-gap members among 4095; its random section stops at the heading, so I do not cite the larger listed random census as independently verified. The prose's >=2/23 single-lift floor is false: lifting runner 12 to 25 gives 1/12. The single-speed S21 result explains this exactly.

## The literal one-sided pinning law

Let p>=3 be prime, V one positive speed v_r in each nonzero residue r mod p. At every pin t=a/p, 1<=a<p, set w_+=v_(a^{-1}), w_-=v_(-a^{-1}), W=max V. For |delta|<=1/(2pW), the EXACT margin is
    f(t+delta)=1/p - w_+|delta| for delta<=0,
               1/p - w_- delta for delta>=0.
Other labels have distance >=2/p at the pin and >=3/(2p) on this neighborhood. The two active distances have opposite slopes, and never reach a wrap or the midpoint on this neighborhood (the p=3 endpoints are permitted by continuity). Thus EVERY residue lift preserves a strict local peak, not a balance-breaking direction at the pin. Any strictly greater witness must be outside these neighborhoods; in fact the offending runner alone forbids the entire left displacement through 2/(p w_+) and right through 2/(p w_-). The one-sided slope pair recovers the two literal speed marks. Across all pins the LEFT slopes alone, even as a multiset, recover the whole speed set. For sufficiently small eta>=0, the joint length of the pinned local portions above 1/p-eta is exactly 2 eta sum_{v in V} 1/v. This is a *local* mass and need not give the total upper-tail measure when off-grid maxima exist.

## Binary 13-lift cube: minimum below all other nondilations

An independent exact maximum scan of all 4096 masks (lift r by 13 iff mask bit r-1=1) finds precisely masks 0 and 1365 (AP and 2*AP) at 1/13. The unique non-dilation minimizing mask is 40, lifts 4 and 6, V={1,2,3,5,7,8,9,10,11,12,17,19}, M=2/25 at exactly t=6/25,19/25. There are 119 distinct margin values in the cube. A maximum lies at a tent peak or intersection of affine tent segments, so checking reduced rationals with denominator 2v, v+w or |v-w| is exhaustive. All denominators here <=49 (or 50 for the largest peak). This is the full finite binary cube, not all lifts.

## A smaller exact uniform witness certificate

Fifteen times suffice to certify 2/25 for all 4094 nondilations. They are
    48/275, 6/25, 127/425, 177/425, 34/125,
    12/25, 73/300, 48/425, 73/250, 24/275,
    26/75, 16/75, 3/25, 73/375, 23/350.
Each time filters each residue's two possible speed choices independently, yielding a Boolean subcube (fixed-one mask and free mask), not a stochastic independence claim.

The cardinality 15 is optimal among ALL real time banks for this cube at this threshold. Reflection reduces to [0,1/2]. Every time not at a boundary has its whole subcube contained in that of a neighboring closed boundary; boundaries have form (25j+2)/(25v) or (25j+23)/(25v) with 1<=v<=25, v!=13. At 0 nothing survives; at 1/2 the same argument applies by continuity from below. Thus 303 distinct boundary candidates suffice. 142 distinct nonempty cubes, 63 inclusion-maximal ones. Each mask generates an obligation (a bitset of maximal cubes covering it); discard duplicate obligations, then any obligation containing a smaller one. There are 3847 distinct obligations and 441 minimal ones. A literal hitting-set recursion with a disjoint-obligation lower bound and state memoization gives optimal 15 (443 nodes). This is a certified finite cover minimum, not a lower bound on witness times for arbitrary speed families.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function margin(V){let Q=new Set(V.map(v=>2*v));for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){Q.add(V[i]+V[j]);Q.add(Math.abs(V[i]-V[j]))}let bn=1,bd=13;
for(const q of Q)if(q!==13&&q)for(let a=1;a<=q/2;a++){if(gcd(a,q)>1)continue;let mn=q;for(const v of V){let r=v*a%q;mn=Math.min(mn,r,q-r);if(mn*bd<=bn*q)break}if(mn*bd>bn*q){bn=mn;bd=q}}let g=gcd(bn,bd);return [bn/g,bd/g]}
let hist={},min=[1,1],mins=[],tight=[];for(let mask=0;mask<4096;mask++){let V=Array.from({length:12},(_,i)=>i+1+13*((mask>>i)&1));let [n,d]=margin(V);hist[n+"/"+d]=(hist[n+"/"+d]||0)+1;if(n*13===d)tight.push(mask);else if(n*min[1]<d*min[0]){min=[n,d];mins=[mask]}else if(n*min[1]===d*min[0])mins.push(mask)}
console.log({tight,min,mins,distinct:Object.keys(hist).length});
let times=new Map();for(let v=1;v<=25;v++)if(v!==13)for(let j=0;j<v;j++)for(let a of [25*j+2,25*(j+1)-2])if(a*2<=25*v){let g=gcd(a,25*v);times.set(a/g+"/"+(25*v/g),[a/g,25*v/g])}
let cubes=new Map();for(let [a,q] of times.values()){let free=0,one=0,dead=false;for(let j=0;j<12;j++){let b0=(j+1)*a%q,b1=(j+14)*a%q;let x=Math.min(b0,q-b0)*25>=2*q,y=Math.min(b1,q-b1)*25>=2*q;if(!x&&!y){dead=true;break}if(x&&y)free|=1<<j;else if(y)one|=1<<j}if(dead)continue;let key=one+"/"+free;if(!cubes.has(key))cubes.set(key,{a,q,one,free})}
let C=[...cubes.values()].filter(x=>![...cubes.values()].some(y=>y!==x&&(x.free&~y.free)===0&&(x.one&~y.free)===y.one));
let obligations=new Set();for(let m=0;m<4096;m++)if(m!==0&&m!==1365){let bits=0n;for(let i=0;i<C.length;i++)if((m&~C[i].free)===C[i].one)bits|=1n<<BigInt(i);if(!bits)throw Error("uncovered");obligations.add(bits)}
let O=[...obligations];O=O.filter(x=>!O.some(y=>y!==x&&(x&y)===y));let best=19,sol=null,nodes=0;const pop=x=>{let n=0;for(;x;x&=x-1n)n++;return n};O.sort((a,b)=>pop(a)-pop(b));let visited=new Map();
function go(O,chosen){nodes++;if(chosen.length>=best)return;if(!O.length){best=chosen.length;sol=chosen.slice();return}let key=O.map(x=>x.toString(16)).join(",");if((visited.get(key)??Infinity)<=chosen.length)return;visited.set(key,chosen.length);let used=0n,lb=0;for(let x of O)if(!(used&x)){used|=x;lb++}if(chosen.length+lb>=best)return;let opts=[];for(let i=0;i<C.length;i++)if(O[0]>>BigInt(i)&1n)opts.push([i,O.filter(x=>!(x>>BigInt(i)&1n))]);opts.sort((a,b)=>a[1].length-b[1].length);for(let [i,N] of opts)go(N,[...chosen,i]);}
go(O,[]);console.log({boundaries:times.size,cubes:cubes.size,maximal:C.length,obligations:obligations.size,minimal:O.length,best,nodes,witnesses:sol.map(i=>[C[i].a,C[i].q])});
```

Three archive lenses: [common rational-time observer](https://github.com/eliottcassidy2000/math/commit/6d91ee00282b2881fcf5d48d2cd6b17f0238487c) isolates a reusable finite bank; [Golay winding resultant](https://github.com/eliottcassidy2000/math/commit/c9647b290e026bd03afc2dfeffc7337276f3d98b) keeps the literal sectors; [same-address descent charge](https://github.com/eliottcassidy2000/math/commit/22f96ed9468f62d23a6b63cb086a7891836ea55d) distinguishes a finite threshold from an unconditional descent proof. Cauchy's [four-shift discrete observer](https://github.com/eliottcassidy2000/each-problem/commit/441a06ba786697e0a4408717bc3488ec2ebbf768) likewise replaces larger geometric data by a small auditable observer. No claim of all-height near-AP rigidity or LRC.