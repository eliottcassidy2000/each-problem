# The bilateral Pascal budget-five expansion adds no admissible orange packet

25 Dec 2026. Extends the [budget-three physical wheel census](https://github.com/eliottcassidy2000/each-problem/commit/b7799d738af6683587de5be11b76a93dd80f8387) using the exact [budget-five junta bank](https://github.com/eliottcassidy2000/each-problem/commit/a86856356b231f750e25e811f49d97f9bbba3b7a).

Same scope as the first source: first-difference row (a,w,b), two endpoints a,b in {2,3,4,5}, binary interior w of length 2^k with endpoint bits 1, a lift to half-gaps in {1,…,6}, final apex≥2. Now allow both binary edge-history weights ≤5. The apex formula is |F(a,L)−F(b,R)|, where F(h,t)=h−t if t≤h and (t−h) mod2 otherwise. Since a,b≤5, when both budgets equal five, the apex is at most one. Thus new candidates necessarily have asymmetric budgets (3,5) or (5,3); the new junta classification shows that those are exactly nine forms per triple of active coordinates in each orientation.

Exact complete counts:
| k | length | full bank | tested orange lifts | all-prime admissible lifts | interior words surviving |
|---|---|---|---|---|---|
|1|2|1|48|20|1|
|2|4|4|184|46|1|
|3|8|51|2944|42|3|
|4|16|335|366280|8|1|

These are exactly the old surviving literal gap words, not just equal cardinalities. For k≥5 the [binary-jump width cap32](https://github.com/eliottcassidy2000/each-problem/commit/10ab6a0a6abd3c75adb14df014392c279a90ea8e) already excludes the 33 consecutive half-gaps independently of edge budget. Hence the sharper budget limit does not affect the maximal dyadic width 16 for this model.

For each orientation, the NEW tested lifts at k=3 are rejected at prime 3:416, prime 5:4. At k=4 the respective counts are 79,718, 201, and 1 (prime 11). Exactly two new candidates survive the wheel through 7. Up to reversal the lone witness is half-gap word 6323432343233343216, with binary interior 1111111111001111 and edge weights (5,3). Its half-gap partial sums are 0,6,9,11,14,18,21,23,26,30,33,35,38,41,44,48,51,53,54,60; these cover every residue mod 11. The full witness is eliminated by an actual residue obstruction (doubling preserves exhaustiveness), not a heuristic that sparse binary masks cannot lift.

Exact replay of all NEW candidates (one orientation; reversal exchanges the two):
```js
for(let k of [1,2,3,4]){
 let N=1<<k,words=[];
 for(let A=1;A<N;A++)for(let B=A+1;B<N;B++){
  let g=[0,A,B];
  let f=Array.from({length:N},(_,u)=>g.reduce((c,x)=>c^Number((u&x)===x),0));
  let h=Array.from({length:N},(_,u)=>g.reduce((c,x)=>c^Number((u&x)===u),0)).reduce((a,b)=>a+b);
  if(h===5)words.push(f);
 }
 let hist={},ps=[3,5,7,11,13,17,19].filter(p=>p<=N+4);
 for(let f of words){
  function F(h,t){return t<=h?h-t:(t-h)%2}
  function walk(g,i,a){
   let h=g.at(-1);
   if(i===N){
    for(let j=1;j<=6;j++)if(Math.abs(j-h)>=2){
     let b=Math.abs(j-h);
     if(Math.abs(F(a,5)-F(b,3))<2)continue;
     let x=0,S=[0];for(let z of [...g,j]){x+=z;S.push(x)}
     let p=ps.find(p=>new Set(S.map(x=>x%p)).size===p)??0;
     hist[p]=(hist[p]||0)+1;
     if(p===11)console.log("last",f.join(""),[...g,j].join(""));
    }
    return;
   }
   for(let j of f[i]?[h-1,h+1]:[h])if(j>=1&&j<=6)walk([...g,j],i+1,a);
  }
  for(let x=1;x<=6;x++)for(let y=1;y<=6;y++)if(Math.abs(x-y)>=2)walk([x,y],0,Math.abs(x-y));
 }
 let expected=k<3?{}:k===3?{3:416,5:4}:{3:79718,5:201,11:1};
 if(JSON.stringify(hist)!==JSON.stringify(expected))throw Error("census "+k);
}
```

Every conclusion is conditional on the stated cap-six/two-spike geometry; actual consecutive prime occurrence and unrestricted Gilbreath are not proved. The next genuine question is whether the width 16 corridor has a structural (non-census) wheel certificate for those asymmetric budget pairs, or whether a broader initial-height cap changes the first admissible residue seam.
