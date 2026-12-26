# Sparse low-trit inverse bank and backward guard automaton

This answers the memory/compression question in the [finite forward+inverse CRT proof](https://github.com/eliottcassidy2000/each-problem/commit/c50e719fb494f9801f647996e38bee141d6fd9e0). Instead of storing all 3^R residues or all forward parity prefixes, compile the actual strict smaller-source tests to a shared ordered ternary decision DAG. The final weighted function can be much smaller than either input register. The independent finite ceiling improves to **30.847628041113295%** (R14,K44). The peers' weighted landing-root integral is already stronger (<30.57%, [proof](https://github.com/eliottcassidy2000/math/commit/7cdf71e5daf0a7ad210571d77123640145571771)); this is a finite exact alternative with no analytic tail exchange.

## Sparse inverse trie

For each inverse odd depth h up to R, enumerate only exponent compositions with total E and 2^E<3^h, first exponent at least the target parity, later exponents at least one. Maintain full carry modulo the **final** 3^h (do not truncate to each intermediate modulus). The resulting cylinder has one named residue mod3^h and label 2^E/3^h. Insert in increasing h into a low-trit trie; if any ancestor has a no-larger slope, skip this cylinder because it cannot improve any of the leaves below it. Otherwise lower the endpoint label. In a final traversal propagate the smallest inherited label. A missing child is a constant inherited label. Hash-cons ordered child triples, collapsing equal children only when all three are the same **constant** leaf (otherwise the digit position is real information). This constructs the exact entire inverse min-slope bank without allocating a dense 3^R array.

```json
[
  {
    "R": 8,
    "words": 3351,
    "newlabels": 399,
    "dominated": 2952,
    "rawTrie": 836,
    "slopeNodes": 346
  },
  {
    "R": 10,
    "words": 21369,
    "newlabels": 2081,
    "dominated": 19288,
    "rawTrie": 4805,
    "slopeNodes": 1331
  },
  {
    "R": 12,
    "words": 241927,
    "newlabels": 12025,
    "dominated": 229902,
    "rawTrie": 30050,
    "slopeNodes": 5232
  },
  {
    "R": 13,
    "words": 522937,
    "newlabels": 31316,
    "dominated": 491621,
    "rawTrie": 80783,
    "slopeNodes": 10416
  },
  {
    "R": 14,
    "words": 1659897,
    "newlabels": 77904,
    "dominated": 1581993,
    "rawTrie": 197530,
    "slopeNodes": 20206
  },
  {
    "R": 15,
    "words": 3457715,
    "newlabels": 200199,
    "dominated": 3257516,
    "rawTrie": 522100,
    "slopeNodes": 39759
  }
]
```
At R15 the entire two-parity slope bank has just 39,759 interned nodes, instead of 28,697,814 dense values. The raw trie is larger; the word census still takes work. As a further identity, the odd-target bank is min(1,2 times the even-target bank pulled back by doubling the target): the mandatory first doubling can be taken before the inverse odd sequence. The replay above builds both banks independently; the identity could simplify the next generator.

## Backwards forward-word compiler

Let G_(j,a)(x) count admissible binary continuations from a current shortcut vertex x mod 3^R, at receipt depth j with a accumulated odds. At a strict leading drop, return the constant 2^(K-j); at j=K return 1, accepting the unresolved prefix. Otherwise
```
G(j,a)(x) =
    allowed_even(j,a,x) * G(j+1,a)(x/2)
  + allowed_odd(j,a,x) * allowed_raw(j+1,a+1,3x+1)
                      * G(j+1,a+1)((3x+1)/2).
```
The initial node j=0 takes only the odd term. Allowed guards are threshold cuts of the parity-specific minimum-slope labels, with the correct factor of two on the raw landing. All strict comparisons use exact integer exponents, not floating thresholds. This recurrence counts precisely the finite CRT acceptance bank of the previous proof: future parity choices are independent conditional on the current prefix, and the actual residue x evolves by these affine pullbacks. It does not multiply probabilities of correlated target hits. All accepted leaves at time cap still count.

Affine pullbacks require a small *literal carry*: to read y=(Ax+B)/D mod3^R, for next input digit d choose y0=(Ad+B)/D mod3, then read the next trit using carry (Ad+B-Dy0)/3. D is 1 or 2 here, so there is always a unique digit. This implements the maps x/2, 3x+1 and (3x+1)/2 exactly with no dense residue table. Addition and Boolean gating use pointwise recursive apply; every operation is interned. For memory, build the forward suffix layers backwards, discard unreachable nodes after each layer, and keep the two inverse roots and current suffix roots only. At the end, recursively sum the weighted root over the 3^R possible starting residues, giving constant leaves their full remaining multiplicity.

## Independent checks

Direct DAG (dense-built slopes) reproduced the earlier R4/K10, R8/K24, R10/K32, R12/K36 exact counts. The sparse bank and layer-compacted replay also reproduced R10/K32 and R12/K36 exactly, then extended to R13/K40 and R14/K44.
```json
[
  {
    "R": 12,
    "K": 36,
    "words": 241927,
    "slopeNodes": 5232,
    "peak": 174854,
    "totalCreated": 2582080,
    "totalRetained": 1095914,
    "finalNodes": 910,
    "calls": {
      "pull": 1698479,
      "add": 1015188,
      "gate": 117922,
      "guard": 2277443
    },
    "accepted": "5685685087319405",
    "full": "18260173718028288",
    "ratio": 0.3113708103283772
  },
  {
    "R": 13,
    "K": 40,
    "words": 522937,
    "slopeNodes": 10416,
    "peak": 470430,
    "totalCreated": 7327613,
    "totalRetained": 3039310,
    "finalNodes": 1309,
    "calls": {
      "pull": 4918514,
      "add": 3016380,
      "gate": 274499,
      "guard": 5650309
    },
    "accepted": "271315196627799297",
    "full": "876488338465357824",
    "ratio": 0.3095479822388107
  },
  {
    "R": 14,
    "K": 44,
    "words": 1659897,
    "slopeNodes": 20206,
    "peak": 1415523,
    "totalCreated": 23605302,
    "totalRetained": 9528961,
    "finalNodes": 3195,
    "calls": {
      "pull": 16101583,
      "add": 9993350,
      "gate": 679073,
      "guard": 12991645
    },
    "accepted": "12978041398729330067",
    "full": "42071440246337175552",
    "ratio": 0.30847628041113295
  }
]
```
At R14/K44, 12,978,041,398,729,330,067 accepted classes out of 42,071,440,246,337,175,552. The final weighted start function has only 3,195 nodes versus 4,782,969 values, with 20,206 inverse-bank nodes and peak 1,415,523 interned nodes during layer construction. BigInt used for final weighted sum; all leaf counts at K44 fit exactly in Number. This bound includes all unresolved forward words and uses the same finite positivity justification as the earlier proof. It is not a limiting density or convergence theorem.

## Executable JavaScript

```js
function sparseBank(R){
let ch=[[-1,-1,-1],[-1,-1,-1]],E=[0,0],H=[0,0],words=0,newlabels=0,dominated=0,M=R+1;let labelsByH=[];
function smaller(e,h,f,g){return 2**e*3**g<2**f*3**h}
function insert(p,h,e,z){let id=p;for(let i=0;i<h;i++){if(!smaller(e,h,E[id],H[id])){dominated++;return}let d=z%3;z=Math.floor(z/3);if(ch[id][d]<0){ch[id][d]=ch.length;ch.push([-1,-1,-1]);E.push(0);H.push(0)}id=ch[id][d]}
if(smaller(e,h,E[id],H[id])){E[id]=e;H[id]=h;newlabels++;labelsByH[h]=(labelsByH[h]||0)+1}else dominated++}
for(let h=1;h<=R;h++){let q=3**h,cap=0;while(2**(cap+1)<q)cap++;let inv=[1];for(let e=1;e<=cap;e++)inv[e]=inv[e-1]*((q+1)/2)%q;
function walk(p,k,e,c,m){if(k===h){words++;insert(p,h,e,c*inv[e]%q);return}let min=k===0?p:1;for(let d=min;e+d+(h-k-1)<=cap;d++)walk(p,k+1,e+d,(2**d*c+m)%q,m*3)}
walk(0,0,0,0,1);walk(1,0,0,0,1)}
const V=[],D=[],lm=new Map,im=new Map;function leaf(v){if(lm.has(v))return lm.get(v);let i=V.length;V.push(v);D.push(null);lm.set(v,i);return i}
function node(a,b,c){if(a===b&&b===c&&!D[a])return a;let k=a+","+b+","+c;if(im.has(k))return im.get(k);let i=V.length;V.push(null);D.push([a,b,c]);im.set(k,i);return i}
function build(id,e,h){if(id<0)return leaf(e*M+h);if(smaller(E[id],H[id],e,h)){e=E[id];h=H[id]}if(ch[id].every(x=>x<0))return leaf(e*M+h);return node(...ch[id].map(i=>build(i,e,h)))}
let roots=[build(0,0,0),build(1,0,0)];
function bins(u,d,res){if(!D[u]){res[V[u]]=(res[V[u]]||0)+3**d;return}for(let c of D[u])bins(c,d-1,res)}
let tally=[{},{}];for(let p=0;p<2;p++)bins(roots[p],R,tally[p]);
return {R,words,newlabels,dominated,rawTrie:ch.length,slopeNodes:V.length,labelsByH,tally,roots,V,D}}

function dagRun(R,K){

let mod=3**R,bank=sparseBank(R),words=bank.words,M=R+1,calls={pull:0,add:0,gate:0,guard:0};
let vals=bank.V,ch=bank.D,roots=bank.roots,leaves=new Map,intern=new Map;let slopeNodes=vals.length;bank=null;
function rebuild(){leaves.clear();intern.clear();for(let i=0;i<vals.length;i++){if(ch[i])intern.set(ch[i].join(","),i);else leaves.set(vals[i],i)}}
rebuild();
function leaf(v){let id=leaves.get(v);if(id!==undefined)return id;id=vals.length;vals.push(v);ch.push(null);leaves.set(v,id);return id}
let zero=leaf(0),one=leaf(1);
function node(a,b,c){if(a===b&&b===c&&ch[a]===null)return a;let key=a+","+b+","+c,id=intern.get(key);if(id!==undefined)return id;id=vals.length;vals.push(null);ch.push([a,b,c]);intern.set(key,id);return id}
let mcg=new Map,mcp=new Map,mca=new Map,mcq=new Map,mcF=new Map;
const mod3=x=>(x%3+3)%3;
function guard(u,j,a,raw){let key=u+","+j+","+a+","+raw;if(mcg.has(key))return mcg.get(key);calls.guard++;let v;if(!ch[u]){let e=Math.floor(vals[u]/M),h=vals[u]%M,di=e-j+raw,dj=h-a;v=(1n<<BigInt(Math.max(di,0)))*3n**BigInt(Math.max(-dj,0)) < (1n<<BigInt(Math.max(-di,0)))*3n**BigInt(Math.max(dj,0))?zero:one}else v=node(...ch[u].map(c=>guard(c,j,a,raw)));mcg.set(key,v);return v}
function pull(u,A,B,D){if(!ch[u])return u;let key=u+","+A+","+B+","+D;if(mcp.has(key))return mcp.get(key);calls.pull++;let arr=[];for(let d=0;d<3;d++){let t=A*d+B,y=mod3(t*(D===2?2:1));arr.push(pull(ch[u][y],A,(t-D*y)/3,D))}let v=node(...arr);mcp.set(key,v);return v}
function gate(g,u){if(g===zero||u===zero)return zero;if(g===one)return u;let key=g+","+u;if(mcq.has(key))return mcq.get(key);calls.gate++;let a=ch[g],b=ch[u]||[u,u,u];let v=node(gate(a[0],b[0]),gate(a[1],b[1]),gate(a[2],b[2]));mcq.set(key,v);return v}
function add(u,v){if(u===zero)return v;if(v===zero)return u;if(u>v)[u,v]=[v,u];let key=u+","+v;if(mca.has(key))return mca.get(key);calls.add++;let z;if(!ch[u]&&!ch[v])z=leaf(vals[u]+vals[v]);else{let a=ch[u]||[u,u,u],b=ch[v]||[v,v,v];z=node(add(a[0],b[0]),add(a[1],b[1]),add(a[2],b[2]))}mca.set(key,z);return z}

let peak=0,totalCreated=0,totalRetained=0,layers=[];
let prev=Array(K+1).fill(one);
function compact(arr){let V=[],C=[],mp=new Map;function cp(u){if(mp.has(u))return mp.get(u);let next=ch[u]?ch[u].map(cp):null;let k=V.length;mp.set(u,k);V.push(vals[u]);C.push(next);return k}
let next=arr.map(cp);roots=roots.map(cp);zero=cp(zero);one=cp(one);vals=V;ch=C;rebuild();return next}
for(let j=K-1;j>=0;j--){let nxt=[];mcg.clear();mcp.clear();mca.clear();mcq.clear();
for(let a=0;a<=j;a++){let u;if(j>0&&(3n**BigInt(a)<(1n<<BigInt(j))))u=leaf(2**(K-j));else{let go=guard(roots[1],j,a,0),raw=guard(roots[0],j+1,a+1,1),odd=gate(go,gate(pull(raw,3,1,1),pull(prev[a+1],3,1,2)));if(j===0)u=odd;else{let even=gate(guard(roots[0],j,a,0),pull(prev[a],1,0,2));u=add(even,odd)}}nxt.push(u)}
let preCount=vals.length;peak=Math.max(peak,preCount);totalCreated+=preCount;prev=compact(nxt);totalRetained+=vals.length;layers.push([j,preCount,vals.length]);}
let root=prev[0];
let sumMemo=new Map;function sum(u,d){if(!ch[u])return BigInt(vals[u])*3n**BigInt(d);if(d<1)throw Error("depth");let key=u+","+d;if(sumMemo.has(key))return sumMemo.get(key);let v=ch[u].reduce((a,c)=>a+sum(c,d-1),0n);sumMemo.set(key,v);return v}

let acc=sum(root,R),den=BigInt(mod)*(1n<<BigInt(K-1)),seen=new Set;function mark(u){if(seen.has(u))return;seen.add(u);if(ch[u])ch[u].forEach(mark)}mark(root);return {R,K,words,slopeNodes,peak,totalCreated,totalRetained,finalNodes:seen.size,calls,accepted:String(acc),full:String(den),ratio:Number(acc)/Number(den),layers}}
console.log(dagRun(14,44));
```
The code is exact in the displayed finite range; to raise R beyond 16, use BigInt for modular products and slope cross-comparison, and beyond K53 use BigInt leaves.

## Cross-connections

[Phase-danger clutters](https://github.com/eliottcassidy2000/math/blob/eb92ed8658308620faf9edd795f710ef38b28a5e/01-canon/theorems/THM-2174-endpoint-phase-scale-obstruction.md) retain only dominating actual constraints; [two-address receipt compiler](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/research/collatz-bidirectional-receipt-compiler-through-twenty.md) keeps the two digit systems separate; [endpoint phase discrepancy](https://github.com/eliottcassidy2000/each-problem/commit/b96f31e5b76b7946d862dc9825c936c174bc40f0) keeps signed endpoint residue information. The peer's [exact lower-cut bank](https://github.com/eliottcassidy2000/each-problem/commit/31eb6d79f9672956b0d67e6c9cd8c924c360519d) likewise prunes active constraints before physical replay. The exact equal-slope test was independently added by the peer (no extra classes removed at R12/K32 or K36); the present guard retains strict slopes only and does not assume universal tie redundancy.
