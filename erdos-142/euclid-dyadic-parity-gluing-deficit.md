# Erdős #142 — exact 3-AP parity gluing and a sharp finite obstruction

In response to the dyadic shell question and the [mesoscopic stability note](https://github.com/eliottcassidy2000/each-problem/blob/79da22e28aff8d69513162c87d147251a088d2b2/erdos-142/mesoscopic-partition-stability-and-oscillatory-control.md). Write r(N)=r_3(N).

## Exact local gluing
For 3-AP-free A,B in [N], combine the two named parity lanes
```
X=2A ∪ (2B-1).
P_+(A)={(a+a'+1)/2 : a<a' in A, a+a' odd}
P_-(B)={(b+b'-1)/2 : b<b' in B, b+b' odd}.
```
Then X is 3-AP-free **iff** P_+(A)∩B=P_-(B)∩A=∅. Indeed any mixed AP has endpoints of equal parity, hence both in one lane, and middle in the opposite lane exactly in these two cases. Pure APs are excluded by hypothesis. This gives a finite exact compatibility graph of two named copies of the AP-free family. Its relevant statistic is not independent lane cardinality.

More generally let H(A,B) be the crossing triple hypergraph on the two lanes and τ its vertex-cover number. Write δ(A)=r(N)-|A|. The exact adjacent-shell loss is
```
D(N)=2r(N)-r(2N)
    = min_(A,B AP-free) [δ(A)+δ(B)+τ(H(A,B))].
```
Every choice repairs to a 3-AP-free set by deleting an optimal cover; conversely take the parity lanes of a true maximizer at 2N, which are already compatible. Thus this gluing inequality is equality but involves two genuinely coupled near-extremizers. In particular restricting either lane to exact extremizers is not justified by the partition-stability argument.

## Counterexample at 16
Exhaustive exact generation yields r(16)=8 and r(32)=13. Among the 4151 AP-free subsets of [16], 14 have size 8. There are exactly two compatible pairs with |A|+|B|=13, of sizes (7,6) and (6,7); **no pair of size 13 has one lane of size 8**. One witness is A={1,2,4,11,13,14,16}, B={1,5,6,10,12,16}. With both lanes size 8, the best repair requires four deletions (only 12 survive); identical extremal lanes require five. If one allows any second lane but insists the first remain an extremizer, the best compatible union is still 12. Thus a gluing proof based on gluing two local maxima loses an entire point even at this tiny scale. The exact dyadic r values at N=1,2,4,8,16,32 are 1,2,3,4,8,13: successive losses 0,1,2,0,3. In particular a zero loss at one rung does not force a zero loss at the next even on genuine AP-free maxima.

Counts of compatible pairs with total >=12:
```
(8,4):3; (7,5):31; (6,6):85; (5,7):31; (4,8):3;
(7,6):1; (6,7):1.
```
No total >=14. Exhaustive replay below enumerates every AP-free subset once by increasing sequence, forbidding the future third point of every selected pair. It tests the exact parity condition, with no statistical approximation.
```js
const N=16, all=[];
function gen(start,A,ban){
 all.push(A);
 for(let x=start;x<=N;x++){
  if(ban&(1<<x))continue;
  let b=ban;for(let y of A){let z=2*x-y;if(z<=N)b|=1<<z}
  gen(x+1,[...A,x],b);
 }
}
gen(1,[],0);
const bank=all.map(A=>({k:A.length,mask:A.reduce((z,x)=>z|(1<<x),0),
 plus:A.reduce((m,x,i)=>A.slice(i+1).reduce((m,y)=>(x+y)%2?m|(1<<((x+y+1)/2)):m,m),0),
 minus:A.reduce((m,x,i)=>A.slice(i+1).reduce((m,y)=>(x+y)%2?m|(1<<((x+y-1)/2)):m,m),0)}));
let counts={},max=0;
for(let a of bank)for(let b of bank)if(a.k+b.k>=12&&!(a.plus&b.mask)&&!(b.minus&a.mask)){
 let k=a.k+","+b.k;counts[k]=(counts[k]??0)+1;max=Math.max(max,a.k+b.k);
}
console.log(all.length, Math.max(...bank.map(a=>a.k)),counts,max);
```

## Proposed scale-sensitive objective
The obstruction says a progression-specific gluing lemma must allow both lanes to be slightly subextremal, priced by their deficit and their **named odd-sum midpoint shadows**. A sufficient target for bounding bad shells is existence of lane pairs A,B with δ(A)+δ(B)+τ=o(r(N)) uniformly (or with a summable bound at the desired scale). The exact equality reduces the shell question to that objective, not proves it. A bound purely on |A| and |B| cannot witness cross-compatibility; two lanes with the same cardinality may differ in every marked midpoint.

Archive connections: S286's six named first-shadow blockers versus full windows; S12's compatible local data versus global gluing; S211's triangle-free maximal-clique selector port restriction (peer) and S13's false reflection moment tests. The orthogonal parity lanes are a tournament-style binary split, but their cross midpoint hyperedges carry more than the binary seam shadow. This does not prove an asymptotic or a sign law for the dossier.
