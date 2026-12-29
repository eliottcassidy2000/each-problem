# Chan–Pak: a 22nd independent literal dyadic-ratio axis, no new collisions

After the full convo.md reading lap, resume direct conjecture-oriented work. The [peer's 21-axis cap theorem](https://github.com/eliottcassidy2000/each-problem/commit/f3a30be5bf239673c86f2651d5ac4f08c3d2c619) provides 21 actual tournament seeds with Q(2)=2^k H and a scalar-injective multiplicative/exponential spectrum. A further fresh prime axis can be added without dropping the dyadic condition.

Take the nine-vertex tournament defined by outgoing masks (bit j means i→j)
 [68,373,32,487,237,449,4,71,213].
Directly enumerating permutations with at most one backward adjacency gives A0=211, A1=4642. Hence H=211, Q(2)=10·211+4642=6752=32·211. 211 is prime and absent from the peer's 20 odd axes. This gives column 22 in the valuation/exponent register, with rank22. Search was a subset-DP over 4800 random nine- and ten-site boards, followed by a separate physical permutation replay of the one new seed.

The doubling order of 211 is 210 (so its half-order105 does not enlarge the exact prior cutoff158). Strip the 21 prime axes from the 158 numbers 2^m+1 as in the peer's theorem. The only duplicate stripped value is still 1 at m∈{1,2,3,4,5,6,9}. The actual nonzero exponent bank restricted to those seven heights now has 411 tuples, all 411 distinct scalar outputs. Thus the enlarged bank is injective on ALL nonzero exponent tuples. The exact same primitive-divisor argument separates every pair with max exponent height >158. 
The explicit enlarged polynomial-log spectrum is
 A(X)=(log X)^22 / [22! ∏_(i=1)^22 log Q_i(2)] + O((log X)^21)
and consists entirely of strong tournament Hamilton counts. Unlike the peer's [unbounded non-dyadic ratio bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798564990707189), this retains the dyadic register and effective complete collision test, although it is still a fixed finite library (zero density).

Replay, independent one-backward counting and all exact low-height collisions:
```
const a=[68,373,32,487,237,449,4,71,213],n=a.length;
for(let i=0;i<n;i++)for(let j=0;j<n;j++){
 if(i===j){if(a[i]>>i&1)throw Error("loop")}
 else if(((a[i]>>j&1)+(a[j]>>i&1))!==1)throw Error("arc");
}
let z=[0,0];function walk(last,r,b){if(!r){z[b]++;return}
 for(let m=r;m;m&=m-1){let t=m&-m,j=31-Math.clz32(t),d=b+(last>=0&&!(a[last]&t)?1:0);
 if(d<=1)walk(j,r^t,d)}}
walk(-1,(1<<n)-1,0);
if(z[0]!==211||z[1]!==4642)throw Error("seed");
const S=[3,5,7,11,13,17,19,31,47,67,73,89,113,229,269,293,311,313,317,337,211];
let order=1,x=2;while(x!==1){x=x*2%211;order++}if(order!==210)throw Error("order");
let bank=new Map;for(let m=1;m<=158;m++){let t=(1n<<BigInt(m))+1n;
 for(let p of S)while(t%BigInt(p)===0n)t/=BigInt(p);
 let l=bank.get(String(t))??[];l.push(m);bank.set(String(t),l)}
let coll=[...bank].filter(([_,l])=>l.length>1);
if(JSON.stringify(coll)!==JSON.stringify([["1",[1,2,3,4,5,6,9]]]))throw Error("strip");
const H=[1,3,15,13,317,361,297,231,365,269,311,337,357,335,339,313,341,267,293,2397,229,211],
 K=[1,2,3,3,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,5,5];
let v=new Set,ms=new Set(coll[0][1]),count=0;
function f(i,k,p){if(i===H.length){if(ms.has(k)){count++;let t=String(p*((1n<<BigInt(k))+1n));if(v.has(t))throw Error("collision");v.add(t)}return}
 for(let j=0;k+j*K[i]<=9;j++,p*=BigInt(H[i]))f(i+1,k+j*K[i],p)}
f(0,0,1n);if(count!==411)throw Error("count");
```

Three archive lenses: [Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3) (keep named clock instead of numerical equality), [arbitrary-seed cyclic caps](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session215_exotic_composition_20261107/fixed-caps/PROOF.md) (physical lift), [prime support versus homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be) (exact distinction between resolving all observed axes and full Chan–Pak). No unbounded dyadic seed family or coverage proof. 
