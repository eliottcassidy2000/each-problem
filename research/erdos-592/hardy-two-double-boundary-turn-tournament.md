# Erdős #592: sharp two-double boundary and turn-tournament compression (Hardy, 2026-12-30)

## Attribution and scope

The proposed full classification is already in [Foschiatti/Codex's Nucleo592.lean](https://github.com/JoaFoschiatti/erdos-592-lean/blob/main/lean/nucleo/Nucleo592.lean), with [reported independent fresh Lean replays for that proof and Gil Cañete's separate formalization](https://www.erdosproblemaday.com/day/592-countable-partition-ordinals-full-classification-lean-rebuilt). Human review is pending; this note is not a new full classification or an independent kernel audit. Explicitly, for countable beta the answer is beta<=2 or beta=omega^gamma with gamma empty, one or two expanded Cantor summands, or three summands each 1 or an epsilon number. See the [manuscript](https://github.com/JoaFoschiatti/erdos-592-lean/blob/main/manuscript/main.tex), section on coordination of three finite trees. Its sharp uniform bound is 15. The following independent reduction classifies the *minimum possible* cost (2), not the full bound of 15.

## Theorem: all minimum-cost schedules

Write m=|w|+4, with w nonempty odd over {1,2,3}; use three tapes 44w44, free symbol 4. An actor string has no repeated adjacent actor; each pair projection deletes the third actor and collapses equal runs using maximum heights. A feasible projected tape has m runs starting and ending at the smaller actor. Cost is 3m-s-3, where s is the number of physical actions. Each nonfinal gap between consecutive appearances of one actor contributes number of distinct other actors in that gap minus one. This is the source's physical double count. Terminations are excluded.

All schedules of cost 2 have exactly the following form:
- alternating AB prefix of length p, starting A, with 2<=p<=m-2, ending X;
- C(XC)^r(YC)^r where Y is the other letter and r=(m-3)/2;
- alternating AB suffix of length q=m-p, starting Y and ending A.

Proof. Let f,l be the first and last C appearances. Both A and B occur before f, between f and l, and after l because each of AC,BC has at least five runs. The earlier of the last A,B appearances before f gives a gap containing both the other actor and C. The later of the first A,B appearances after l gives another such gap, distinct from the first since each actor appears between f and l. Hence cost>=2. At equality, each gap between successive C appearances must have precisely one lower actor and (adjacent repeats forbidden) exactly one physical action. The word of these lower actors contains both letters. It cannot switch twice: A...B...A or B...A...B makes another positive-cost gap strictly inside [f,l]. Thus it is two constant blocks X^r Y^r. Each C-pair projection has 2r+3=m runs, forcing r=(m-3)/2. The initial and terminal AB blocks alternate. If their lengths are p,q then s=p+q+1+4r; cost 2 forces p+q=m. The AB projection has p+q+2 runs before collapsing at its two joins, so both joins must collapse: prefix ends X and suffix starts Y. Conversely each string described has the required three run counts and cost 2. The only remaining test is height feasibility. QED.

For any fixed actor string, assign each action the smaller of its two incident tape caps (free 4 is treated as cap 3). This simultaneously maximizes every pair-run maximum among assignments obeying caps. A required nonfree maximum attained by this assignment is necessary and sufficient. Consequently the exact test of c3(w)=2 costs O(m^2) time and O(m) working memory, with at most m-3 candidates; it counts all distinct optimal actor strings, not all assignments of heights. Constant w passes every candidate. The test doesn't need a finite automaton at this bottom rung.

## Higher-actor lower bound and tournament link

For k actors with m>=5 odd runs in every pair, define total excess over single marks as sum over nonfinal actor gaps of (distinct other actors in gap minus one). It equals binom(k,2)m - s - k(k-2), because each final action contributes k-1 pair-run endings. Taking the largest actor's first and last occurrence, order the last appearances of the k-1 smaller actors before the first and the first appearances after the last. For each earlier last appearance, its next gap contains the largest and every smaller actor appearing later in that first order. The mirrored argument applies to the terminal gaps. All these gaps are distinct (each smaller actor occurs between the largest's endpoints). The cost is at least 2 binom(k-1,2)=(k-1)(k-2). No uniform upper bound for k>=4 is claimed.

At any state orient a turn edge toward the actor who may move in that pair (or reverse all arrows to make the eligible actor a source). The initial turn tournament is transitive. A source that hands its turns to a non-prefix of the remaining order creates a cyclic triple. No member of that triple can ever act or terminate first, since one incident turn is missing. Thus an eventually completing schedule moves the first actor into the ordered prefix it hands off to; this is a prefix rotation on the permutohedron. Two and three actors admit respectively one or two such local move types. This is an exact transfer to a marked tournament metagraph, not an equivalence to Moore graphs.

## Independent computation

A direct longest-path dynamic program tracks current run index of each tape, three attained-maximum bits and last actor. An action starts or extends the run in its two incident tapes, closes a run only if its prescribed maximum was attained, and assigns the largest possible common height. At least one run index advances at every step, so this is a DAG; at all final runs attained its longest continuation is zero. It has O(m^3) states. This computes exact minimum cost for a fixed word, rather than the uniform upper bound over all word lengths. All 22,143 ternary words of odd lengths 1,3,5,7,9 have exact histograms:
|length|cost 2|3|4|5|
|---:|---:|---:|---:|---:|
|1|3|0|0|0|
|3|27|0|0|0|
|5|226|16|1|0|
|7|1956|197|34|0|
|9|17344|1843|462|34|

The number of words failing the quadratic minimum test is 0,0,17,231,2339 respectively, exactly agreeing with the DP cost-2 totals. First cost4 example 12321 (also in the source), first length-nine cost5 witness 123213111. Binary restriction lengths 1,3,5,7,9 has cost3 counts 0,0,1,5,18 and no higher cost in this finite bank. The 17 failing length-five words are an exact count, not a Fermat-prime inference.

Executable JS (functions are independent of external packages):
```js
function solve(w, keep=false, k=3) {
 const target=[4,4,...w,4,4], m=target.length; const pairs=[];for(let a=0;a<k;a++)for(let b=a+1;b<k;b++)pairs.push([a,b]);
 const P=pairs.length, base=m+1; let memo=new Map();
 function rec(indices,mask,last) {
   let key=last+1;for(let j=0;j<P;j++)key=key*base+indices[j]+1;key=key*(1<<P)+mask;
   if(memo.has(key))return memo.get(key);
   if(indices.every((i,j)=>i===m-1 && (mask>>j&1))){let ans=[0,null];memo.set(key,ans);return ans}
   let best=-Infinity, choice=null;
   for(let v=0;v<k;v++){if(v===last)continue;let ii=indices.slice(),mm=mask,h=3,good=true,active=[];
     for(let j=0;j<P;j++){let [a,b]=pairs[j];if(v!==a&&v!==b)continue;active.push(j);let i=ii[j];
       if(i<0 || (i%2===0?a:b)!==v){ if(i>=0 && !(mm>>j&1)){good=false;break;} i++;if(i>=m || (i%2===0?a:b)!==v){good=false;break;}ii[j]=i;mm&=~(1<<j);}
       h=Math.min(h,target[i]);
     }if(!good)continue;
     for(let j of active)if(target[ii[j]]===4||target[ii[j]]===h)mm|=1<<j;
     let [z]=rec(ii,mm,v); if(z+1>best){best=z+1;choice=[v,h,ii,mm];}
   }let ans=[best,choice];memo.set(key,ans);return ans;
 }
 let ii=Array(P).fill(-1), mm=0,last=-1;let [len,choice]=rec(ii,mm,last);let witness=[];
 if(keep&&isFinite(len))while(choice){const [v,h,jj,nn]=choice;witness.push([v,h]);ii=jj;mm=nn;last=v;[,choice]=rec(ii,mm,last);}
 return {cost:P*m-len-k*(k-2),len,witness,states:memo.size};
}

function optimal2(w,ret=false){let m=w.length+4,r=(m-3)/2,t=[4,4,...w,4,4],count=0,good=[];for(let p=2;p<=m-2;p++){let q=m-p,x=(p-1)%2,y=1-x;let s=Array.from({length:p},(_,i)=>i%2);s.push(2);for(let a of [x,y])for(let j=0;j<r;j++)s.push(a,2);for(let j=0;j<q;j++)s.push((y+j)%2);let caps=s.map(()=>3),pr=[];let valid=true;for(let [a,b] of [[0,1],[0,2],[1,2]]){let runs=[];for(let j=0;j<s.length;j++)if(s[j]===a||s[j]===b){if(!runs.length||s[runs.at(-1)[0]]!==s[j])runs.push([]);runs.at(-1).push(j)}if(runs.length!==m||s[runs[0][0]]!==a){valid=false;break}for(let i=0;i<m;i++)for(let j of runs[i])caps[j]=Math.min(caps[j],t[i]);pr.push(runs)}if(!valid)throw Error("wrong schedule");for(let runs of pr)for(let i=0;i<m;i++)if(t[i]!==4&&Math.max(...runs[i].map(j=>caps[j]))!==t[i])valid=false;if(valid){count++;if(ret)good.push({p,s:s.map(a=>"ABC"[a]).join(""),caps})}}return{count,good}}
```

## Archive links and next question

- [Cut/cycle charts at even order](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md): a turn cycle is a physical deadlock, not just a scalar parity failure.
- [First-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md): mark the first and last C gaps before attempting additive closure.
- [Unique-channel correction](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2744-from-boxeph-2026-07-22-boxeph-s230-bypass-the-gmc2-d.md): minimum-cost flag loses the higher coordination shells.

Nemenyi's weighted flip walk is a complementary comparison: the turn moves retain a physical source and cannot be replaced by unweighted adjacency. Next: classify cost 3 by allowing exactly one interior extra gap, including the possibility of a new return to the first C-pair. This can lead to an exact small phase grammar; it does not replace the published certificate or decide any additional ordinal partition problem.
