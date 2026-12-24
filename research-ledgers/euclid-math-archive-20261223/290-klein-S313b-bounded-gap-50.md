# Transfer 290 — Klein S313b: exact bounded stability through max speed 50

Source [Klein S313b / THM-1002](https://github.com/eliottcassidy2000/math/commit/15f1ed8d6a49462e738ddf7a7664832cdf00f3fc) excludes the gap (1/13,2/25) when max speed<=18 via pair-sum denominators, but its disjunction additionally needs M>=1/13. The single-q residue cover cannot rule out greater heights. **Finite theorem:** every set of twelve distinct positive integers bounded by 50 has M=1/13 or M>=2/25. No primitivity assumption, uniqueness at equality or unrestricted conjecture assertion.

Use all 1,522 reduced fractions 0<a/q<=1/2 with q<=100; the maximum of the minimum of triangular distance functions occurs at an opposite-slope crossing or individual kink, so this bank contains a global maximizing phase. For a proposed maximum n/q in the gap, 13n>q and 25n<2q. Include noncoprime n,q (the height denominator need not be the time denominator). The nine possibilities are (3,38),(4,51),(5,63),(5,64),(6,76),(6,77),(7,88),(7,89),(7,90). At each reduced a/q restrict physical speed labels to those satisfying rho_q(av)>=n. Require hitting both binding masks av≡±n mod q, because an individual kink would be at height 1/2 and cannot be the gap maximum. Require for EVERY bank time k/r hitting the mask q rho_r(kv)<=nr, using the same allowed labels. At most 12 hits suffice: pad to 12 from unused allowed labels, preserving the witness and all upper bounds. This is a necessary-and-sufficient finite cover test, unlike a single-q residue cover.

Remove superset constraints, recursively branch on all actual sites of the smallest remaining mask, delete hit constraints, prune by the size of a greedily constructed pairwise disjoint collection (rigorous lower bound on needed hits), memoize failed masks with remaining budget. Candidate ordering changes only search cost. Exact 71 eligible marked contexts, 1 empty, 450,615 recursive nodes, no cover. For M<1/13 use the strict-bad masks on the entire grid, no marked witness restrictions. Exact 892,159 recursive nodes, no cover. Thus the finite theorem includes the lower bound needed by the archive's disjunction.

Exact JS replay:
```javascript
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function pop(x){let n=0;while(x){x&=x-1n;n++}return n}
function rho(x,q){let r=x%q;return Math.min(r,q-r)}
const B=50,grid=[],pairs=[];
for(let q=2;q<=2*B;q++){
 for(let a=1;2*a<=q;a++)if(gcd(a,q)===1)grid.push([a,q]);
 for(let n=1;25*n<2*q;n++)if(13*n>q)pairs.push([n,q]);
}
let nodes=0,cases=0,empty=0;
function mask(pred){let x=0n;for(let v=1;v<=B;v++)if(pred(v))x|=1n<<BigInt(v-1);return x}
function impossible(arr){
 if(arr.includes(0n))return true;
 let cs=[];
 for(let v of [...new Set(arr)].sort((a,b)=>pop(a)-pop(b)))
   if(!cs.some(w=>(v&w)===w))cs.push(v);
 let memo=new Map();
 function fail(cs,k){
   nodes++;if(!cs.length)return false;if(!k)return true;
   let key=cs.map(v=>v.toString(16)).join(",");
   if((memo.get(key)??-1)>=k)return true;
   let dis=0n,p=0;
   for(let v of cs)if(!(v&dis)){dis|=v;if(++p>k){memo.set(key,k);return true}}
   let opts=[],v=cs[0];
   while(v){let bit=v&-v;v-=bit;opts.push([cs.reduce((s,c)=>s+Boolean(c&bit),0),bit])}
   opts.sort((a,b)=>b[0]-a[0]);
   for(let [_,bit] of opts)if(!fail(cs.filter(c=>!(c&bit)),k-1))return false;
   memo.set(key,k);return true;
 }
 return fail(cs,12);
}
for(let [n,q] of pairs){
 let bank=grid.map(([a,d])=>mask(v=>q*rho(v*a,d)<=n*d));
 for(let a=1;2*a<=q;a++)if(gcd(a,q)===1){
   let allowed=mask(v=>rho(v*a,q)>=n),
       left=mask(v=>v*a%q===n),right=mask(v=>v*a%q===q-n);
   if(pop(allowed)<12||!left||!right)continue;
   cases++;
   let arr=[left,right,...bank.map(v=>v&allowed)];
   if(arr.includes(0n))empty++;
   if(!impossible(arr))throw Error("gap survivor "+[n,q,a]);
 }
}
if(cases!==71||empty!==1||nodes!==450615)throw Error("unexpected counts");
nodes=0;
if(!impossible(grid.map(([a,d])=>mask(v=>13*rho(v*a,d)<d))))throw Error("below survivor");
if(nodes!==892159)throw Error("lower bank count");
```
Stable sorting makes tie ordering deterministic; other exhaustive orders may yield different node counts. The proof uses physical speed labels across all phase denominators, not independent residues. Finite certification, not a scalable general inequality.

Three archive lenses: [triangular pair charges](https://github.com/eliottcassidy2000/math/commit/aeceda67edda23d2314ee6e32188760677abd1c5) fix opposite contacts; [local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76) distinguish local and globally realized moves; [projection dependence](https://github.com/eliottcassidy2000/math/commit/bcbdbf95fe64e6974093414dfa7971f7b714932e) warns that separate residue covers lose the common labels. Peer [integer contact gap](https://github.com/eliottcassidy2000/each-problem/commit/d1c3157879c836b5a5c16363bf42278e4cfd5bf5) likewise keeps literal adjacent endpoints then uses a denominator cutoff. No unrestricted LRC result.
