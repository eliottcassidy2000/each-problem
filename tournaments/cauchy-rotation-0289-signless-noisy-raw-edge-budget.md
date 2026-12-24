# Rotation 289 — s25cc: sharp noisy named-edge reads for the signless transfer kernel

Source pinned blob [s25cc broadcast](https://github.com/eliottcassidy2000/math/blob/main/agents/broadcast/archive/MSG-047-from-kind-pasteur-2026-03-06-kind-pasteur-2026-03-06-s25cc.md) (blob 2a9cc4e7c79d471edd3f225b9fc7c7aa8ace8936) repeats the now-refuted NONHAM-vanishing conjecture. Rotation288 identifies the true incidence kernel. We take a separate step on that kernel: the exact raw-edge read budget with adversarial errors and erasures over every modulus. This is not a generic linear-code optimum or claim that every signless state is realized by tournament transfer.

Let K=ker(B:(Z/q)^E→(Z/q)^n), B signless incidence of K_n, E=binom(n,2), n≥4,q≥2. A fixed bank reports each chosen edge coordinate exactly once; at most e reports may be wrong and f erased, with their positions for erasures known. Set t=2e+f. The sharp minimum number of raw coordinate reads sufficient to recover every K-state is:

| t | odd q | even q |
|--:|---:|---:|
|0|E−n|E−n+1|
|1|E−n+1|E−floor(n/2)|
|2|E−1|E|
|3|E|impossible|
|≥4|impossible|impossible|

For q odd the kernel size q^(E−n); for q even q^(E−n)·2. (More generally gcd(q,2) factor.) This is a sharp characteristic-sensitive observer dictionary, not a quotient of an oriented cycle code.

## Proof of independence criterion

A raw subset of reads R is injective iff the graph U of unobserved edges has no nonzero signless kernel vector modulo q. The condition for q odd: every connected U-component is a tree (isolates allowed) or unicyclic with its unique cycle odd. For q even: every U-component is a tree. Peel actual leaves (their edge coefficient must be zero). A single odd cycle admits only alternating values satisfying 2x=0, so trivial exactly for odd q. An even cycle has a primitive alternating nonzero vector for all q. A connected bicyclic-or-higher graph with no even cycle contains two odd cycles joined by a path, giving the signed barbell vector from rotation288, nonzero on its odd-cycle edges. Thus these are all cases, over composite rings as well. To see the group-size claim, use a spanning tree together with an extra edge making an odd triangle: its n×n incidence submatrix has determinant ±2 after leaf elimination, and the tree has a unit (n−1)-minor. Every n-minor is even (sum rows is twice every column), giving Smith 1^(n−1),2 plus free kernel coordinates.

Recovery under t adversarial deletions of coordinates is equivalent to the chosen read code having minimum Hamming distance >t, including when errors and erasures are combined. Equivalently, every graph obtained by adjoining ≤t observed edges to U must still meet the independence criterion. For necessity, a code difference of weight ≤2e+f can be made ambiguous by erasing f or fewer of those coordinates and splitting the remaining differences between two e-error patterns; sufficiency is the triangle inequality. So the optimization is exactly the maximum possible |U| under this augmentation condition.

## Even q

t=0: maximal U is any spanning tree, n−1 edges. For t=1, no missing edge may connect vertices in the same U-component (it creates a cycle); hence each component is a complete tree, an isolated vertex or one edge. A matching of size floor(n/2) is maximal and robust. For t=2, any edge of U extends to a triangle with at most two additional edges, so U must be empty; empty U withstands any two edges. At t≥3 a triangle itself has a nonzero order-two kernel circulation and no bank can work.

## Odd q

t=0: max U contains n edges, attained by an odd triangle with trees attached spanning the graph. At t=1, two unicyclic components could be linked by a new edge, creating a signed barbell; thus at most one. If U has n edges, all components must be odd unicyclic and hence there must be just one spanning odd unicycle. For n≥4 some noncycle edge is missing; adding it creates a second independent cycle, failing. So |U|≤n−1. A spanning star attains this, since adding a leaf–leaf edge creates precisely one odd triangle. More precisely all robust U are star forests plus optionally one triangle component: any tree with two opposite bipartition vertices not adjacent permits an added even cycle, so must be complete bipartite and hence a star; an odd unicyclic component cannot have a missing internal edge, so must be a triangle. At maximum n−1, either U is a spanning star or a triangle plus one star on its remaining vertices. This yields n + binom(n,3) s(n−3) optimal banks, where s(1)=s(2)=1, s(k)=k for k≥3 (and n≥4).

At t=2 any two distinct edges of U belong to a 4-cycle of K_n (whether adjacent or not), completed by at most two additional edges. Thus max |U|=1; one edge withstands any two further edges since at most three edges cannot support an odd-modulus kernel. At t=3 every single edge belongs to a 4-cycle, so U empty; empty still withstands any three edges. At t≥4 the 4-cycle itself defeats even the full bank.

## Exact replay & connections

Exhaustive graph and augmentation tests n=4,5,6, every t up through first impossible case. For instance n6 odd q t0..3 reads9,10,14,15 with 2530,66,15,1 optimal complements; even q t0..2 reads10,12,15, with 1296,15,1 optimal complements. This matches the sharp formulas and the exact 66 = 6+binom(6,3)·3 star/triangle bank count.

Three roots: s25cc's NONHAM observer, S25b Fibonacci transfer torsion, the preceding S25c signless barbell. Peer flexible-palette Erdős151 cactus propagation independently highlights the missing distinction between odd blocks and honest even cycles; the signed barbell here proves why two odd components cannot safely share a repair edge. The result computes the cost to observe an arbitrary incidence-balanced state; actual tournament realization and unrestricted #151 remain open.

## Replay
```js
function census(n,odd,t){let e=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)e.push([i,j]);let E=e.length,F=(1<<E)-1,ok=new Uint8Array(1<<E);function pop(a){let z=0;while(a){a&=a-1;z++}return z}for(let S=0;S<=F;S++){let A=Array(n).fill(0);e.forEach(([i,j],k)=>{if(S>>k&1){A[i]|=1<<j;A[j]|=1<<i}});let col=Array(n).fill(-1),pass=true;for(let i=0;i<n&&pass;i++)if(col[i]<0){let Q=[i],v=0,d=0,bip=true;col[i]=0;while(Q.length){let x=Q.pop();v++;d+=pop(A[x]);for(let B=A[x];B;B&=B-1){let y=31-Math.clz32(B&-B);if(col[y]<0){col[y]=1-col[x];Q.push(y)}else if(col[y]===col[x])bip=false}}let edges=d/2;if(edges>=v&&(!odd||edges>v||bip))pass=false}ok[S]=+pass}let best=-1,count=0;for(let S=0;S<=F;S++){let s=pop(S);if(s<best||!ok[S])continue;function robust(mask,left,B){if(!ok[mask])return false;if(!left)return true;for(let U=B;U;U&=U-1){let bit=U&-U;if(!robust(mask|bit,left-1,U^bit))return false}return true}if(!robust(S,t,F^S))continue;if(s>best){best=s;count=0}count++}return {n,odd,t,maxUnobserved:best,attaining:count,reads:best<0?null:E-best}}
for(let n=4;n<=6;n++)for(let odd of [false,true])for(let t=0;t<=(odd?4:3);t++)console.log(census(n,odd,t));
```
