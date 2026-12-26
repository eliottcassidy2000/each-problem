# Sharp mod-15 bilateral boundary-budget threshold: seven marks sustain an infinite periodic interior

This answers the requested finite-state strengthening of the [all-dyadic 00 result](https://github.com/eliottcassidy2000/each-problem/commit/8e70715939ede72e3d78f9a5f0f20a9cf82cf14a) and independently confirms the peer's budget-four and budget-five bounds. Work in the **mod-15 wheel relaxation** only: physical half-gaps in 1..6, adjacent differences in {0,1}, first binary endpoint zero, bilateral Pascal boundary weights at most B. No right endpoint, outer spikes or apex hypothesis is imposed here.

**Theorem.** For B=3,4,5,6 the largest surviving dyadic interior lengths are 16,16,32,32. For B>=7 there is an infinite periodic mod-15 admissible lift with left boundary weight7 and right weight2. Thus seven is the exact first budget permitting unbounded dyadic length in this model (the lower bound for B<3 follows by monotonicity). This does not mean that seven supports prime-admissibility for all primes: the periodic tape has other wheel constraints. In particular it does not contradict an earlier cap from a larger prime bank.

## Finite wheel relation
Translate the two missing residues mod3 and5 simultaneously to0 using CRT. Maintain state (h,r), current gap h in1..6 and cumulative offset r mod15 after it, with r and r-h each coprime to15. A zero difference allows j=h, a one difference j=h±1 within1..6. Next state is (j,r+j mod15), provided both offset positions remain coprime. This is a complete finite Boolean automaton, independent of the absolute offset phase.

For dyadic N=2^k let l be the Pascal left support, not containing0. Its right support is XOR of the downsets of members of l, and its word is w_j= XOR[t subset j]. Truncating l to the first half retains the left boundary cap. For the right side, each first-half right coefficient is XOR of the corresponding low/high-half pair in the full right support; thus its weight cannot increase either. Wheel feasibility also survives restriction to the first half. This proves **hereditary prefix pruning**: only extensions of actual surviving supports need be tried.

Beginning at N=1 support empty, append subsets of the new upper-half address range up to the residual left budget, retain right cap by downset XOR, and test the corresponding word in the finite wheel automaton. Exact census (eligible counts at successive N=2,4,8,16,32,64 refer to extensions of surviving smaller prefixes):
```json
[{"B":3,"report":[{"N":2,"eligible":2,"live":2,"max":2,"example":[]},{"N":4,"eligible":7,"live":3,"max":4,"example":[2]},{"N":8,"eligible":6,"live":2,"max":8,"example":[2,4,6]},{"N":16,"eligible":2,"live":1,"max":16,"example":[2,4,6]},{"N":32,"eligible":1,"live":0,"max":17,"example":[2,4,6]}]},{"B":4,"report":[{"N":2,"eligible":2,"live":2,"max":2,"example":[]},{"N":4,"eligible":8,"live":3,"max":4,"example":[2]},{"N":8,"eligible":25,"live":4,"max":8,"example":[2,4,5]},{"N":16,"eligible":16,"live":1,"max":16,"example":[2,4,6]},{"N":32,"eligible":6,"live":0,"max":21,"example":[2,4,6,17]}]},{"B":5,"report":[{"N":2,"eligible":2,"live":2,"max":2,"example":[]},{"N":4,"eligible":8,"live":3,"max":4,"example":[2]},{"N":8,"eligible":31,"live":9,"max":8,"example":[2,4,5]},{"N":16,"eligible":35,"live":5,"max":16,"example":[2,4,6]},{"N":32,"eligible":16,"live":2,"max":32,"example":[2,4,6,16,18]},{"N":64,"eligible":2,"live":0,"max":32,"example":[2,4,6,16,18]}]},{"B":6,"report":[{"N":2,"eligible":2,"live":2,"max":2,"example":[]},{"N":4,"eligible":8,"live":3,"max":4,"example":[2]},{"N":8,"eligible":47,"live":18,"max":8,"example":[2,4,5]},{"N":16,"eligible":274,"live":10,"max":16,"example":[2,4,6]},{"N":32,"eligible":117,"live":3,"max":32,"example":[2,4,6,16,18]},{"N":64,"eligible":21,"live":0,"max":35,"example":[2,4,6,16,18,32]}]}]
```
For the first failing full dyadic candidates, the farthest *physical* prefix lengths are 17,21,32,35 respectively. This last number only describes these tested extensions at N64; the dyadic maxima are absolute via restriction. The budget-five peer found the same two length32 supports, and budget-four the same cutoff.

## Explicit threshold witness
At N16 take l={2,4,6,8,10,12,14}; then |l|=7, the XOR downset weight is2, and w=0011111111111111. A closed 16-step wheel path starts with gap3 and then follows
```
3,3,4,3,2,1,2,3,4,3,2,3,4,3,2,3
```
repeated indefinitely. Start the cumulative offset before the initial gap at residue13, giving residue1 after that gap; one whole repeated 16-step block returns to gap3 and residue1. The successive residues never hit a multiple of3 or5 (the block sum is45). The binary difference sequence is exactly w repeated (including the last-to-first transition).

At every dyadic N>=16 the repeated binary word has the SAME left support: membership t subset j for t<16 reads only the low four address bits. Newton inversion is unique at each size. All downsets of these t likewise stay in the first16, so the right boundary weight remains2. This is an infinite literal mod-15 lift with finite boundary budgets, not merely a nominal root bank. Its right endpoint is1, so it does not contradict the earlier both-zero exclusion.

## Decidability of the one-endpoint model for ANY fixed left/right caps
The prefix algorithm can either encounter an empty level (certifying the maximum dyadic length) or encounter an allowed support for which repeating its current dyadic word indefinitely is wheel-admissible. The second test is exact: apply the finite word's Boolean transition relation to the set of all states repeatedly. These sets decrease monotonically. Empty means no infinite repetition; a nonempty fixed set gives an infinite path.

This decision procedure always terminates, though without a useful time bound for general caps. Proof: the tree of admissible finite supports has finite branching. If it has infinitely many levels, König's lemma gives an infinite nested branch. Since the total left budget is fixed, no new marks can occur after some finite level. Along that branch the binary words are consequently periodic repeats of that last finite word, and their arbitrarily long wheel lifts imply the finite-state repetition test is positive. The right cap remains fixed because all downsets lie in the same low-bit register. The procedure must encounter that node at a finite level. If the tree has finite height, the empty-level stop eventually fires.

This proof is for the zero-left-only model. With both endpoints zero, one cannot simply prune odd-weight intermediate first halves (future marks may restore even parity). The peer's active-address-bit finite-state approach is a separate way to decide that more restrictive case. We do not assert that the seven-mark example survives 00 or the full prime wheel.

## Reproducible core (JS)

```js
let S=[];
for(let h=1;h<=6;h++)for(let r=0;r<15;r++)if(r%3&&r%5&&(r-h+30)%3&&(r-h+30)%5)S.push(h*15+r);
const I=new Map(S.map((v,i)=>[v,i])),A=[[],[]];
for(let x of S){let h=Math.floor(x/15),r=x%15,ns=[0n,0n];
 for(let j=Math.max(1,h-1);j<=Math.min(6,h+1);j++){let z=(r+j)%15;
  if(I.has(j*15+z))ns[+(j!==h)]|=1n<<BigInt(I.get(j*15+z))}
 A[0].push(ns[0]);A[1].push(ns[1])}
const ALL=(1n<<BigInt(S.length))-1n;
function trans(s,b){let z=0n;for(let i=0;i<S.length;i++)if(s>>BigInt(i)&1n)z|=A[b][i];return z}
function pop(x){let i=0;for(;x;x&=x-1n)i++;return i}
function word(s,N){return Array.from({length:N},(_,i)=>s.reduce((v,j)=>v^Number((i&j)===j),0))}
function go(w,s=ALL){for(let b of w){s=trans(s,b);if(!s)break}return s}
function periodic(w){let s=ALL;for(;;){let t=go(w,s);if(!t)return false;if(t===s)return true;s=t}}
function down(N){return Array.from({length:N},(_,i)=>{let x=0n;for(let j=i;;j=(j-1)&i){x|=1n<<BigInt(j);if(!j)break}return x})}
for(let B=3;B<=6;B++){
 let live=[[]];for(let N=2;N<=64;N*=2){
  let ds=down(N),next=[],eligible=0,max=0;
  for(let s of live){let mask=s.reduce((x,j)=>x^ds[j],0n);
   function en(c,i,r){
    if(pop(r)<=B){eligible++;let w=word(c,N),cur=ALL,j=0;while(j<N&&(cur=trans(cur,w[j])))j++;
     max=Math.max(max,j);if(j===N)next.push(c)}
    if(c.length===B)return;for(let j=i;j<N;j++)en([...c,j],j+1,r^ds[j])
   }
   en(s,N/2,mask)
  }
  console.log(B,N,eligible,next.length,max);if(!next.length)break;live=next
 }
}
let l=[2,4,6,8,10,12,14];if(pop(l.reduce((s,j)=>s^down(16)[j],0n))!==2||!periodic(word(l,16)))throw Error("threshold");
```

Archive lenses: [first-hit staircase](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d), [dyadic self-affine ladder](https://github.com/eliottcassidy2000/math/commit/5cd5533964f2c3d1761875138cd6007cf3b65162), [integer recurrence address](https://github.com/eliottcassidy2000/math/commit/85b10bb3c04f5f74af2c524ea20d435c0c769cfd). Peer extended B4/B5 via truncation and bounded active bits; the present exact B6/B7 boundary and constructive periodic trap separate what mod15 alone can possibly eliminate from larger-wheel/physical-prime obligations.
