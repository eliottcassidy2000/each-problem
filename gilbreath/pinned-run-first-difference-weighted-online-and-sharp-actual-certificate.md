# Gilbreath 8,192-gap pinned-run decoder: 5,133 online bits and sharp 4,562 actual-row certificate

Starting from [Euclid's actual 5,293-bit pinned-run decoder](https://github.com/eliottcassidy2000/each-problem/commit/f9a52224f7c36fbc4cb6a59eebbabd98bac83d7c) and [Gauss's dyadic-bucket panel](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gauss-gilbreath-dyadic-bucket-floor-wall-free-audit.md), retain exactly the same supplied least rounded bucket, parity, cap 36 and pinned-run source assumptions. We improve the actual online recovery transcript, obtain the exact certificate-optimal bit cost for the specified prime row, and prove a sharper universal worst-case lower bound. All reads are still first difference row, strictly off wall; no source or deeper queries.

## 1. An online policy using only the public candidates
For each run enumerate admissible sources, deduplicate their actual candidate first-difference vectors as in Euclid. Let M be the maximum coordinate sum of the original candidate bank. Give each candidate vector c the integer weight
    w(c)=2^(M-sum_j c_j).
These weights remain fixed when answers delete candidates. At each step query an eligible bit maximizing the smaller of the total weights of its two answer branches. Tie larger bit then earliest position. This is a deterministic nonclairvoyant policy: selection uses only the public candidates and previously received bits, never the hidden true answer. It is an empirically chosen prior favoring smaller total first-difference variation; no global optimality claim is made.

Exact BigInt replay recovers the actual full row one in **5,133 bits**, 160 fewer than Euclid's balanced uniform-candidate policy (5,293), 176 fewer than the previous all-source observed 5,309. The same 68,960 source tuples, 4,499 duplicate row vectors, 2,173 ambiguous runs and 2,275 already-pinned differences occur. Row64 resets fully to binary; no leading value >1 is seen. The first two source gaps are pinned at 1,1, so the excluded leading bit is never required.

## 2. Sharp target-aware certificate cost = 4,562 bits
For run bank C, fix the actual first-difference vector x (known for an offline certificate constructor, not an online decoder). Index the eligible nonconstant, nonparity off-wall bit coordinates by j. For each alternative y∈C excluding x, form the set D(y) of eligible bits on which y differs from x.

A selected bit set J uniquely certifies x against ALL public candidates iff J meets every D(y). Therefore the exact minimum number of answer bits for this specified target is the transversal number of the finite disagreement hypergraph. Remove duplicate D(y) and any superset of another edge; this leaves exactly the same feasible hitting sets. The recurrence on a residual edge bank E is

    f(empty)=0,
    f(E)=1+ min_{bit j in a chosen edge D∈E} f({D'∈E : j not in D'}).

Every transversal must hit the chosen D, and after choosing a bit all hit edges can be deleted; induction proves exactness and recovers an attaining set. In this panel there are at most 22 eligible nonconstant bits per run, so an exact integer mask is sufficient. For all 2,173 runs the sum of the optimal local costs is **4,562**. The histogram (min size : runs) is
1:921, 2:659, 3:312, 4:142, 5:70, 6:41, 7:15, 8:6, 9:3, 10:2, 11:1, 12:1.
Each recovered hitting set is explicitly replayed against every candidate and uniquely leaves the actual vector.

The runs are a literal product once the public singleton endpoints are pinned. No query in another run can distinguish two admissible row vectors in this run, so even an interleaved adaptive transcript identifying the full physical row on the actual tape must ask at least this many answer bits. Conversely, the attaining selections compiled from the known actual row are a valid offline certificate, saving 731 vs the old online transcript. **This is not an online algorithm attaining 4,562 on unknown targets.** The locations of target-specific queries themselves carry information; the stated cost is answer bits, not a compressed communication cost including the locations. If those preselected locations and answers certify the observed vector, the row reconstruction requires no assumptions about alternative upstream tuples beyond the existing public bank.

## 3. Exact universal worst-case lower bound = 5,309
For each independent run C, binary queries have worst-case depth at least ceil(log2 |C|). Even interleaving runs cannot improve the sum: an adversary replies within the currently queried run by choosing a branch retaining at least half its candidates, and the independent product means these choices are simultaneously realizable. Thus to identify every possible row, the worst-case number of answer bits is at least
    sum_run ceil(log2 |C_run|) = 5,309.
The weaker fractional information sum is 5,297.879748449046. Observing 5,133 online queries on this actual tape does not contradict the lower bound.

## Full exact standalone replay

The following extends Euclid's original program verbatim in the candidate generator and final wall reset, replacing only question selection and adding the exact certificate/minimax accounting. An independent mathematical/computational pass derived these optimizers and the root replayed the entire program independently.

```js
const K=8192,lim=100000,com=new Uint8Array(lim),p=[];
for(let i=2;p.length<K+2;i++)if(!com[i]){p.push(i);for(let j=i*i;j<lim;j+=i)com[j]=1}
const base=Int16Array.from(p.slice(2).map((x,i)=>(x-p[i+1])/2)),H=Math.max(...base);
const V=Array.from(base,x=>{let c=Math.min(H,2**Math.ceil(Math.log2(x))),lo=c===36?33:Math.floor(c/2)+1;return Array.from({length:c-lo+1},(_,i)=>i+lo).filter(z=>(z&1)===(x&1))});
const row=new Int16Array(K-1);
let minbits=0,worst=0,maxq=0,hist={};let tested=0,maxpossible=0,bits=0,loss=0,info=0,forced=0,nb=0;
for(let i=0;i<K-1;i++)if(V[i].length===1&&V[i+1].length===1){row[i]=Math.abs(V[i][0]-V[i+1][0]);forced++}
let i=0;
while(i<K){
 if(V[i].length===1){i++;continue}
 let s=i;while(i<K&&V[i].length>1)i++;
 let l=Math.max(0,s-1),r=Math.min(K-1,i);let cand=[],seen=new Set(),curr=[];
 function rec(j){if(j>r){tested++;let a=curr.slice(1).map((x,k)=>Math.abs(x-curr[k])),key=a.join(",");if(!seen.has(key)){seen.add(key);cand.push(a)}else loss++;return}
 for(let x of V[j]){curr.push(x);rec(j+1);curr.pop()}}
 rec(l);nb++;maxpossible=Math.max(maxpossible,cand.length);info+=Math.log2(cand.length);
 const actual=Array.from(base.slice(l+1,r+1),(x,j)=>Math.abs(x-base[l+j]));
 let queries=[]; for(let j=0;j<r-l;j++){if(l+j===0)continue;for(let b=2;b<=32;b*=2){let z=cand.reduce((v,c)=>v+!!(c[j]&b),0);if(z&&z<cand.length)queries.push([j,b])}}
 const ct=x=>{let n=0;while(x){n++;x&=x-1}return n};
 if(queries.length>30)throw Error("mask too wide");
 worst+=Math.ceil(Math.log2(cand.length));maxq=Math.max(maxq,queries.length);
 let diffs=new Set();for(const c of cand){let m=0;for(let i=0;i<queries.length;i++){let[j,b]=queries[i];if((c[j]&b)!==(actual[j]&b))m|=1<<i}if(m)diffs.add(m)}
 let bank=[...diffs].sort((a,b)=>ct(a)-ct(b)||a-b),mini=[];for(const m of bank)if(!mini.some(k=>(m&k)===k))mini.push(m);
 let memo=new Map();function f(cs){if(!cs.length)return [0,0];const key=cs.join(',');if(memo.has(key))return memo.get(key);let best=[Infinity,0],m=cs[0];while(m){let b=m&-m;m^=b;let [v,w]=f(cs.filter(x=>!(x&b)));if(1+v<best[0])best=[1+v,w|b]}memo.set(key,best);return best}
 let [min,selection]=f(mini);if([...diffs].some(m=>!(m&selection))||ct(selection)!==min)throw Error('certificate');minbits+=min;hist[min]=(hist[min]||0)+1;
 let certified=cand.filter(c=>queries.every(([j,b],i)=>!(selection&(1<<i))||(c[j]&b)===(actual[j]&b)));if(certified.length!==1)throw Error('not separating');
 const M=Math.max(...cand.map(c=>c.reduce((a,b)=>a+b,0)));let C=cand.map(c=>[c,1n<<BigInt(M-c.reduce((a,b)=>a+b,0))]);
 while(C.length>1){let q=-1,best=-1n,T=C.reduce((a,c)=>a+c[1],0n);
  for(let i=0;i<queries.length;i++){const[j,b]=queries[i];let z=0n;for(const[c,w]of C)if(c[j]&b)z+=w;if(!z||z===T)continue;let x=z<T-z?z:T-z;if(x>best||x===best&&(q<0||b>queries[q][1])){q=i;best=x}}
  if(q<0)throw Error("no split");bits++;const[j,b]=queries[q];C=C.filter(([c])=>(c[j]&b)===(actual[j]&b));
 }cand=[C[0][0]];
 if(cand[0].some((x,j)=>x!==actual[j]))throw Error("wrong");
 for(let j=0;j<r-l;j++)row[l+j]=cand[0][j];
}
let reset=0,bad=0;
for(let t=2;t<132;t++){let n=K-t,mx=0;for(let i=0;i<n;i++){row[i]=Math.abs(row[i]-row[i+1]);mx=Math.max(mx,row[i])}if(row[0]>1)bad++;if(mx<=1){reset=t;break}}
if(H!==36||bits!==5133||minbits!==4562||worst!==5309||tested!==68960||loss!==4499||nb!==2173||bad||reset!==64)throw Error("replay");
console.log({minbits,worst,maxq,hist,bits,tested,loss,nb,forced,maxpossible,info,bad,reset});
```

Expected output: minbits=4562, worst=5309, maxq=22, online bits=5133, tested=68960, loss=4499, nb=2173, forced=2275, maxpossible=14320, bad=0, reset=64, plus the histogram above. Both correctness and query totals have been replayed exactly. The data are genuine consecutive primes in this specific finite prefix; bucket/parity information is still assumed. The result certifies the finite wall and reset; it does NOT prove the infinite Gilbreath conjecture or a bounded ambiguous-run length in growing windows.
