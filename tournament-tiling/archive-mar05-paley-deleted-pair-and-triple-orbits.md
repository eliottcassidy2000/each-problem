# March 5 S1: the Paley pair quotient is one orbit; triples split

[Historical T11 deletion lemma](https://github.com/eliottcassidy2000/math/blob/b2a2592b968bc39ed74364a5065092a2147f06f6/01-canon/theorems/LEM-001-c9-reduction.md) leaves two marked difference types. For **unordered** deleted pairs they are the same orbit: orient the pair u→v and apply x↦(x−u)/(v−u). The slope is a square, so this is an automorphism sending the pair to {0,1}. This holds for every Paley tournament on a field of order q≡3 mod 4. In fact the affine square-slope group acts regularly on the unordered pairs: its size is binom(q,2), and the oriented pair determines the unique normalizing map. A difference sign only matters if the order of the two deleted names is retained.

In T11, rooted cycle DFS gives 201 Hamilton cycles in the pair-deleted card. Hence C₉=55·201=11055. The old conjectural bound in the lemma is already impossible from this one count. A similarly economical *triple* ledger gives C₈=7425: after deleting 0,1 and a third vertex j=2,…,10 the counts are (41,47,47,47,41,47,47,47,41). Multiply their sum by 55 and divide by three, since each unordered triple has three pairs. Each transitive triple has 47 cycles on its complement, and every cyclic triple has 41; the three cyclic cases above are j=2,6,10. The tabulated check of all j, plus pair transitivity, proves the statement for every triple. It does not assert that triple symmetry in general follows from pair symmetry.

Replay (one named DFS root removes rotation but not orientation):
```javascript
const QR=new Set([1,3,4,5,9]),arc=(a,b)=>QR.has((b-a+11)%11);
function count(del){
 const v=Array.from({length:11},(_,i)=>i).filter(i=>!del.includes(i)),
       full=(1<<v.length)-1;
 let h=0;
 function go(i,mask){
  if(mask===full){h+=Number(arc(v[i],v[0]));return}
  for(let j=1;j<v.length;j++)if(!(mask>>j&1)&&arc(v[i],v[j]))go(j,mask|(1<<j));
 }
 go(0,1);return h;
}
console.log(count([0,1]),Array.from({length:9},(_,i)=>count([0,1,i+2])));
```

The correction connects the deleted-pair ownership issue to the recent marked Hamilton-cycle compiler and S331's distinction between a cut position and its unmarked host. The counts concern cycles, not a Hamilton path spectrum or a cryptographic property.
