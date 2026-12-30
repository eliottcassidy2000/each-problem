# Every admissible Jiang wing realizes all three directions

The [uniform upper deck](https://github.com/eliottcassidy2000/each-problem/commit/b4f28f6c534ab1c1b856bb7e0346502de4f9aeb6) and the construction below give the exact deck RLL, LLR, RLR for every admissible pair of wings of [Jiang's Theorem 1.2](https://borowiecki.dev/pdf/2612.25518#page=3). This needs only a check of three founder words; the extension is direct and does not require another search. Reversal gives the already stated reverse deck.

On the founder tape, immediately before a cursor leaves cut 3 or cut 22, inspect its two partner cursors. For both of the moving cursor's letters, the partner must already be at the stay parity. The partner for the moving cursor's *even* letter can have any weight, but the partner for its *odd* letter must have weight at least 1. The port pairs, used in even/odd order, are A:(B even,C even), B:(A even,C odd), C:(A odd,B odd). The three words in the replay satisfy this check at all six departures. Every old departure is legal, so the departing cursor has already attained the old cut weight.

At such a departure, first walk the moving cursor over *all* the inserted pairs, alternating its two letters and leaving the other cursors still, then emit the original letter. Each inserted even site has weight 0 and each inserted odd site has weight at most 1, so every new site attains its own weight immediately. The total inserted length is even and does not change the parity seen by the original event. If two cursors depart cuts on the same event, walk them one at a time before emitting it. Any partner temporarily parked at the end of an insertion has the old cut parity and weight at least the old cut's weight 0; a partner needed at weight >=1 was never at the old cut. The local walks all finish before an old event is emitted, so the original event returns all moving cursors to their original sites (renumbered). Only weight-0 or weight-1 events were inserted, hence the weight-2 direction witnesses are unchanged. Neither first nor last letter condition is altered: the cursor at an internal cut has used both letters and will use each again after crossing. Thus the expansion is universal. It adds exactly three letters per new tape site, one visit by each cursor. The replay also verifies 2,883 literal expanded schedules on the finite wing bank.

```js
const W=["xyxyxyzyzyxzxzxzyxyzyzxyzyxzxyzyzyzyxyxyxyzyzyxzxzxzxzyxyxyx","xyzyzyzyzxyxyxzxzxzxzxzxyzyzyxzxyxyxyxyxyxyzyxzxzxzyxyxyzyzyzyx","xyxyxyzyzyxzxzxzyxyzyzxyzyxzxyzyxyxyxyzyxzxzxzyxyxyzyzyzyx"];
function expand(W,L,R){
const base=[..."220001201200020121012100022"].map(Number),s=[...base.slice(0,4),...L,...base.slice(4,23),...R,...base.slice(23)];
let p=[-1,-1,-1],J=[[0,0,1,0],[0,1,2,0],[1,1,2,1]],out="";
for(const l of W){const [a,aa,b,bb]=J["xyz".indexOf(l)];
for(const [c,par] of [[a,aa],[b,bb]]){if(p[c]===3||p[c]===22){if((p[c]&1)!==par){const mate=[[1,2],[0,2],[0,1]][c];for(let j=0;j<2;j++){const d=mate[j];const want=[[0,0],[0,1],[1,1]][c][j],min=j===1?1:0;if(p[d]<0||(p[d]&1)!==want||base[p[d]]<min)throw Error('bad stationary port');}const lab=[["x","y"],["x","z"],["y","z"]][c];out+=(lab[par]+lab[1-par]).repeat((p[c]===3?L:R).length/2);}}}
for(const [c,par] of [[a,aa],[b,bb]])if(p[c]<0)p[c]=0;else if((p[c]&1)!==par)p[c]++;
out+=l;
}return [s,out];}
function deck(s,w){let p=[-1,-1,-1],R=s.map(()=>0),m=Array.from({length:3},()=>[]),first={},last={};const J=[[0,0,1,0],[0,1,2,0],[1,1,2,1]];
for(const l of w){const [a,aa,b,bb]=J["xyz".indexOf(l)];
for(const [c,f] of [[a,aa],[b,bb]]){if(p[c]<0){if(f)throw Error("first parity");p[c]=0;}else if((p[c]&1)!==f)p[c]++;}
const wt=Math.min(s[p[a]],s[p[b]]);if(first[l]===undefined)first[l]=wt;last[l]=wt;
for(const c of [a,b])m[c][p[c]]=Math.max(wt,m[c][p[c]]??0);
if(l==="y"&&wt===2)R[p[2]]|=p[0]>p[2]?2:1;
}if(!m.every(x=>x.join("")===s.join(""))||![..."xyz"].every(l=>first[l]===2&&last[l]===2))throw Error("invalid");
return R.filter((_,i)=>i>0&&i<s.length-1&&i%2===0&&s[i]===2).map(x=>"?LRB"[x]).join("");}

let checks=0;for(let i=0;i<31;i++)for(let j=0;j<31;j++){function pair(n,rev){return [...(n+1).toString(2).slice(1)].flatMap(b=>rev?[+b,0]:[0,+b]);}for(let k=0;k<3;k++){const d=deck(...expand(W[k],pair(i,false),pair(j,true)));if(d!==["RLL","LLR","RLR"][k])throw Error(d);checks++;}} checks;
```

Related archives: [tile diagonal classes](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483) suggests naming the parity at a geometric interface; [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8) illustrates checking a tiny fixed template separately from its growing family; [injective motifs](https://github.com/eliottcassidy2000/math/commit/f3a564318d610436caeb233a7724a5347c64bdc4) illustrates why the two named stationary partner sites are more informative than a scalar max. Scope: exact undirected direction deck of this scheduling family, not resolution of ordinal Erdős #592.
