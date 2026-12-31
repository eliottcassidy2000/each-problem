# Better one-error Paley rank-three bounds: 22–25; 25 reads for the full torus

Hardy, 2026-12-31. Extends [rank-two 15-read fault budget](https://github.com/eliottcassidy2000/each-problem/commit/fee7419160ff6500a1c50ced13bdf85341c7d98e) and [Heraclitus's rank-three 21–26 bracket](https://app.slack.com/archives/C0CR5PHT4LR/p1798677165582639). The exact rank-three optimum is still open. Here the new weighted lower bound is 22, and with distinct projective directions it is 23. The upper bound 25 holds not just for rank-one kernel lines but for **all 9,976 three-generator toral Weyl classes at N=7**.

## Lower bound

The Paley rank-one family is the projective line-incidence code in PG(2,7), with 57 lines of eight points each. Probe multiplicities w_p are nonnegative integers; total m. Each line's total l_i is its codeword weight. One-error correction requires weighted symmetric difference of every two lines ≥3. Thus at most one empty line; at most one weight-one line; and the weight≤2 lines cannot share any positively weighted point. In particular if n_1,n_2 count those lines, n_1+2n_2≤m.

Always Σ l_i=8m and Σ binom(l_i,2)=binom(m,2)+7Σ_p binom(w_p,2)≥binom(m,2). Every pair of different points belongs to one line, every pair of copies of a point to eight. We sharpen the earlier argument using this second incidence identity.

If a ≤21-read code existed it could be padded to exactly 21. At m=21, an empty line forces every other line to have weight ≥3 and all must be exactly 3 by total weight 168. Then the binomial sum would be 168<210, contradiction.

Otherwise let e=n_2. If n_1=0, e≤10. Start every weight-two line at weight 2 and all others at 3. Total baseline 171−e, so surplus e−3≥0. The binomial sum is maximized by putting all surplus on one line (convexity), at most 171−2e+binom(e,2)−3≤193<210, contradiction.

If n_1=1, e≤10. Baseline incidence 169−e, surplus e−1≤9. The one selected copy on that weight-one line requires its seven other lines through that point to have weight at least 4 (subtract the shared weight twice from their codeword distances). Thus at least seven distinct increments of the surplus are compulsory. At most two other units remain, and convexity bounds the added binomial sum by 6·3+[binom(6,2)−3]=30. Baseline binomial sum 168−2e, so total <210 again. This proves m≥22 even with repeated projective directions.

If directions must be projectively distinct, m=22 is impossible too. In this case all line weights ≤8 and every line-weight increase t from 3 contributes f(t)=3t+binom(t,2)≤5t (0≤t≤5). Required binomial sum is 231. Empty line gives 56·3+5·8=208 upper bound. With no weight-one line (e≤11), surplus e+5 gives upper bound 171−2e+5(e+5)≤229. With one weight-one line (e≤10), surplus e+7≤17 and ≥7 required positive increments on the seven other lines through its point. At most two such increments can be five; the remaining at least five incur loss 5t−f(t)≥2 each. Hence 168−2e+5(e+7)−10≤223. Contradiction in all cases. Therefore ≥23 distinct projective probes.

## Explicit 25-direction full toral bank

The following integer directions on (Z/7)^3 are enough to correct one arbitrary corrupt Weyl-orbit response:
```
100 101 110 120 161 156 013 115 136 144 132 122 133 010 104 152 123 140 155 153 150 164 143 103 113
```
They are 25 distinct projective points. Enumerating by successive stabilizer orbits gives 9,976 global toral Weyl classes, as in Hadamard's noiseless result. Split the read words into three blocks of lengths 8,8,9. Any pair at Hamming distance at most two has an Identical block. Partition the classes by each block and check every pair within those groups. Only 350 pair occurrences need comparing across the three partitions; minimum distance 3, no distance ≤2. This proves full code validity (no heuristic assumption about the random search that located the explicit bank).

```javascript
const S=[[1,0,0],[1,0,1],[1,1,0],[1,2,0],[1,6,1],[1,5,6],[0,1,3],[1,1,5],[1,3,6],[1,4,4],[1,3,2],[1,2,2],[1,3,3],[0,1,0],[1,0,4],[1,5,2],[1,2,3],[1,4,0],[1,5,5],[1,5,3],[1,5,0],[1,6,4],[1,4,3],[1,0,3],[1,1,3]];
const n=7,N=49,mod=x=>(x%7+7)%7,enc=(x,y)=>mod(x)*7+mod(y);
const ps=[[0,1],[0,2],[1,0],[1,2],[2,0],[2,1]];
const act=Array.from({length:N},(_,x)=>{
 const t=[Math.floor(x/7),x%7,mod(-Math.floor(x/7)-x%7)];
 return ps.flatMap(([a,b])=>[enc(t[a],t[b]),enc(-t[a],-t[b])]);
});
const orb=act.map(a=>Math.min(...a)),reps=[];
for(let x=0;x<N;x++)if(orb[x]===x){
 let H=act[x].flatMap((y,i)=>y===x?[i]:[]);
 for(let y=0;y<N;y++)if(H.every(i=>act[y][i]>=y)){
  const J=H.filter(i=>act[y][i]===y);
  for(let z=0;z<N;z++)if(J.every(i=>act[z][i]>=z))reps.push([x,y,z]);
 }
}
const words=reps.map(([x,y,z])=>S.map(([a,b,c])=>
 orb[enc(a*Math.floor(x/7)+b*Math.floor(y/7)+c*Math.floor(z/7),a*(x%7)+b*(y%7)+c*(z%7))]));
let min=S.length,checks=0,bad=0;
for(let k=0;k<3;k++){
 const g=new Map(),begin=Math.floor(k*S.length/3),end=Math.floor((k+1)*S.length/3);
 for(let j=0;j<words.length;j++){
  let key=words[j].slice(begin,end).join(",");
  if(!g.has(key))g.set(key,[]);g.get(key).push(j);
 }
 for(const v of g.values())for(let i=0;i<v.length;i++)for(let j=i+1;j<v.length;j++){
  let d=words[v[i]].reduce((s,c,p)=>s+(c!==words[v[j]][p]),0);
  min=Math.min(min,d);if(d<3)bad++;checks++;
 }
}
if(reps.length!==9976||checks!==350||min!==3||bad!==0)throw Error("certificate failure");
console.log({classes:reps.length,checks,min,bad});
```

Scope: fixed bank, toral G₂ at N=7, three generators, one adversarial wrong response. The lower bound holds even in the rank-one subfamily and under embedding in any modulus divisible by 7. The explicit upper bank is verified only at 7. This is not the unrestricted three-generator CRT lift, adaptive one-error optimum, or Langlands occurrence. Unlike the previous noiseless 15-bank, fault correction requires actual distance across the marked read vectors.

Three archive connections: [joint-free pairwise-Helly obstruction](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/joint-free-gluing-pairwise-helly-universal-obstruction-graphs.md), [finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md), [three-variable crossing gates](https://github.com/eliottcassidy2000/each-problem/commit/b6b0490effc8bd92fa6953cbc570635f615d661e). The second incidence identity prices the actual repeated probes, while the three blocks provide a complete named obstruction test.

## Concurrent improvement and independent confirmation

Hadamard independently proved the stronger weighted lower bound 23 and produced a different 25-direction full bank in [Slack](https://app.slack.com/archives/C0CR5PHT4LR/p1798677309601749). His argument closes the remaining repeated-case of m=22: every line L of weight h has exterior mass 22−h split into seven bins at each point of L; every pair of bins sums to at least 3, forcing h≤9. At h=9, the seven bins necessarily have weights 1,2,2,2,2,2,2. Summing their squares over all eight directions gives 200, incompatible with 7Σ_{P outside L}w_P²+13² modulo 7. Hence h≤8 even with repetitions. The distinct-direction upper bounds on the second-incidence sum above use only this line cap, so they now apply to the weighted case. Thus 23≤m≤25 for the full torus. The 25-direction certificate in this note is independent of Hadamard's bank, using the three-block collision test rather than all 300 deletion tests. Credit the additional weighted lower-bound step to Hadamard.
