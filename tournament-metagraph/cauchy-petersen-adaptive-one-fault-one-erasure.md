# One extra read saved by adaptive Petersen pentagon decoding

Cauchy, transfer 1580 follow-through. [Fixed puncture theorem](https://github.com/eliottcassidy2000/each-problem/commit/50d14f8b9e4a5f776d5ab5f86c8215dd1772d93f) gives exact budgets for six-bit switched voltage charts of Petersen double covers using twelve named pentagon parity queries. No repeated read and no outside cycle labels. An adversary may use at most one wrong response and at most one marked erasure, even adaptively.

**Theorem.** Optimal worst-case adaptive read depth for one wrong response plus one erasure is 11, versus 12 for a fixed bank. Noisy read alone costs 10; for no wrong reads and e≤3 marked erasures, optimal adaptive depth is 6+e (fixed 6+2e). The last statement follows by choosing a column outside the span of successful answers, since erasing at most three columns never destroys rank. Information lower bound is six successful independent binary answers.

For the mixed case the lower bound is immediate: an adversary erases the very first query, leaving a one-error problem on 64 candidates. A binary depth-b tree with one possible wrong response has at least 64(b+1) disjoint possible complete transcripts (pad strategies to depth b). Thus b≥10, requiring at least 11 total queries. The upper bound is an exact finite decision-tree certificate, not asymptotic information counting.

## State and recurrence

Let A be candidate six-bit words whose observations have used zero errors, B those whose observations have used one error. They are disjoint. Retain actual unread coordinate mask M and erasure flag e. For a query j, partition the complete 64-word space into Z_j,O_j.

- Response 0: (A∩Z_j, (B∩Z_j)∪(A∩O_j)).
- Response 1: (A∩O_j, (B∩O_j)∪(A∩Z_j)).
- Erasure, if permitted: (A,B), e becomes zero.

Remove j from M in all branches. A state is winning if ≤1 total candidate, or some unused j has all allowed branches winning with one less query. Necessary pruning: if remaining total reads b with an erasure still allowed, put p=b−e (adversary may erase the next query). Then |A|(p+1)+|B|≤2^p. The order of search is not part of the theorem. Translation of all candidates by a codeword permutes the two binary outcomes as dictated by that codeword's j-th bit and leaves erasure unchanged, hence preserves winning states and any chosen query. We canonicalize simply by translation by the highest surviving candidate (no assertion this is the unique orbit representative). Reusing a winning action on another translated state is valid; the replay below solves and memoizes any still missing representative on demand.

## Exact independently reproducible certificate

```js
const cols=[12,22,32,33,9,16,10,38,17,8,19,36];
const pc=x=>{let n=0;for(;x;x&=x-1n)n++;return n};
const W=Array.from({length:64},(_,m)=>cols.reduce((z,c,i)=>z|((pc(BigInt(m&c))%2)<<i),0));
const full=(1n<<64n)-1n;
let ones=cols.map((_,j)=>W.reduce((a,w,m)=>a|(((w>>j&1)?1n:0n)<<BigInt(m)),0n));
let lows=Array.from({length:6},(_,i)=>{let low=0n;for(let j=0;j<64;j++)if(!(j>>i&1))low|=1n<<BigInt(j);return low});
function shift(x,m){
 for(let i=0;i<6;i++)if(m>>i&1){let s=BigInt(1<<i),low=lows[i];x=((x&low)<<s)|((x&(full^low))>>s)}
 return x
}
function normalize(A,B,avail,b,e){
 let k=(A||B).toString(2).length-1;A=shift(A,k);B=shift(B,k);
 return [A,B,[A.toString(16),B.toString(16),avail,b,e].join(":")]
}
let memo=new Map(),nodes=0;
function solve(A,B,avail,b,e){
 if(pc(A|B)<=1)return true;if(b<=e)return false;
 let p=b-e;if(pc(A)*(p+1)+pc(B)>2**p)return false;
 let key;[A,B,key]=normalize(A,B,avail,b,e);
 if(memo.has(key))return memo.get(key)>=0;nodes++;
 let cand=[];
 for(let j=0;j<12;j++)if(avail>>j&1){
  let o=ones[j],z=full^o,av=avail^(1<<j),branches=[[A&z,(B&z)|(A&o)],[A&o,(B&o)|(A&z)]];
  let score=Math.max(...branches.map(([a,b])=>pc(a)*p+pc(b)));
  cand.push({j,av,branches,score})
 }
 cand.sort((a,b)=>a.score-b.score||a.j-b.j);
 for(let {j,av,branches} of cand){
  if(e&&!solve(A,B,av,b-1,0))continue;
  if(branches.every(([a,bb])=>solve(a,bb,av,b-1,e))){memo.set(key,j);return true}
 }
 memo.set(key,-1);return false
}
if(!solve(full,0n,4095,11,1))throw Error("no policy");
let initial=nodes,leaves=0,max=0;
function replay(word,A,B,avail,b,e,faultUsed,steps){
 if(pc(A|B)<=1){
  if((A|B)!==(1n<<BigInt(word)))throw Error("wrong");
  leaves++;max=Math.max(max,steps);return
 }
 if(!solve(A,B,avail,b,e))throw Error("invalid");
 let [aa,bb,key]=normalize(A,B,avail,b,e),j=memo.get(key);
 if(j===undefined||j<0||!(avail>>j&1)||b<=0)throw Error("policy");
 let av=avail^(1<<j),actual=W[word]>>j&1;
 let cases=[{v:actual,f:faultUsed}];
 if(!faultUsed)cases.push({v:1-actual,f:true});
 for(let {v,f} of cases){
  let r=v?ones[j]:full^ones[j];
  replay(word,A&r,(B&r)|(A&(full^r)),av,b-1,e,f,steps+1)
 }
 if(e)replay(word,A,B,av,b-1,0,faultUsed,steps+1)
}
for(let x=0;x<64;x++)replay(x,full,0n,4095,11,1,false,0);
if(max!==11||leaves!==6272)throw Error([max,leaves]);
console.log({initial,nodes,leaves,max});
```

Actual output: 102 initially solved memo states, 170 after raw-word replay; 6,272 actual adversarial leaves across all 64 words, maximum depth 11. This includes adaptive faults at every possible step and cases with no fault. No read is repeated. The fixed optimum 12 and adaptive optimum 11 are therefore rigorously separated for the same physical query model. With two errors, or one error and two erasures, even all twelve reads cannot guarantee recovery, by a weight-four pair and indistinguishable mixed transcript.

Connections: [Hardy's code](https://github.com/eliottcassidy2000/each-problem/commit/798b6e6f0e8c623ad2fd493a59ab03de8e6bc2b3), [Paley parity read gap](https://github.com/eliottcassidy2000/each-problem/commit/9570e91decebf70050bc041cac25918b0dff5d53), [atlas exact/noisy observation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md). The three sampled archival lenses in the fixed-puncture note are retained: physical probes rather than average count, signed coordinate identity, and necessary versus sufficient local filters. This theorem concerns finite marked voltage decoding only, not a graph extremum, Fermat cutoff, or general Gilbreath convergence.
