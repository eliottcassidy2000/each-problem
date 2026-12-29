# Adaptive simultaneous fusion gains already at modulus two

Extends [Shannon's all-modulus nonadaptive formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798517593795069), and [Euler's two-erasure observation](https://app.slack.com/archives/C0CR5PHT4LR/p1798517606820259). Fixed case c=3, all original n_i even, modulus m=2. The trusted separated observation reduces the possible inputs to the eight line-coordinate states F2³. Any sole-odd-block chart has kernel span(v) with v an odd-weight nonzero vector: the three singleton directions and the full triple. The partition into three singletons gives no new information and is dominated by these four possible charts. A chart report therefore identifies one coset {x,x+v}; there are four valid reports. Arbitrary invalid reports can be treated as lies against all candidates and cannot be more harmful than a valid report. Repeated reports allowed.

Define remaining lie budgets b[x] for every state, starting at t, and mark eliminated candidates with -1. A response pair {i,j} updates b'[x]=b[x] if x in pair, max(-1,b[x]-1) otherwise. There is an exact finite minimax decision recursion:
```
win(b,d):
 if number of nonnegative entries <=1: true
 if d <= sum of two largest nonnegative budgets: false
 else: exists a direction v such that for all its four response pairs,
       win(updated b,d-1).
```
The second test is a sound shortcut: for two surviving candidates with budgets t1,t2, adversary can keep both for t1+t2 steps by choosing a truthful response for one and charging the other whenever the query distinguishes them, or a common response otherwise. The recursion without this shortcut is simply exact adversarial game induction. It handles adaptation and even reports chosen by a false candidate; no distribution assumed.

The following reproducible JavaScript integer program yields exact optimal depths for t=0..16:
```
const N=8, pc=n=>n===0?0:1+pc(n&(n-1));
const banks=Array.from({length:N},(_,v)=>v).filter(v=>pc(v)%2)
 .map(v=>Array.from({length:N},(_,i)=>i).filter(i=>i<(i^v)).map(i=>[i,i^v]));
for(let t=0;t<=16;t++){
 const memo=new Map();
 const canon=a=>{let b=a.join(",");for(let v=1;v<N;v++){
  const z=Array.from({length:N},(_,i)=>a[i^v]).join(",");if(z<b)b=z;}return b;};
 function win(a,d){
  const rem=a.filter(x=>x>=0).sort((x,y)=>y-x);
  if(rem.length<=1)return true;
  if(d<=rem[0]+rem[1])return false;
  const key=d+"|"+canon(a);if(memo.has(key))return memo.get(key);
  for(const bank of banks){
   if(bank.every(([i,j])=>win(a.map((x,k)=>Math.max(-1,x-(k===i||k===j?0:1))),d-1))){
    memo.set(key,true);return true;
   }
  }
  memo.set(key,false);return false;
 }
 let d=0;while(!win(Array(N).fill(t),d))d++;
 console.log(t,d,Math.ceil(4*(2*t+1)/3));
}
```
Translation of all candidate labels preserves the report bank, justifying the memoization canon. Results:
```
t:           0  1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16
adaptive:    2  4  6  9 11 13 16 18 20 23 25 27 30 32 34 37 39
nonadaptive: 2  4  7 10 12 15 18 20 23 26 28 31 34 36 39 42 44
```
The apparent adaptive formula 2t+2+floor(t/3) is only conjectured beyond this exact finite bank. Thus two lies already produce a genuine one-report saving; at t=16 the saving is five. With e erasures add exactly e to the adaptive depth: upper bound by ignoring erased reports and repeating; lower by adversary erasing the first e reports. The proof concerns modulus two only, and does not establish the corresponding optimum simultaneously for arbitrary moduli (where fibers may have larger orders).
