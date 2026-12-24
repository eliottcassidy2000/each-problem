# Uniform seven-shore repair at the first deletion threshold; the eighteen-vertex law

This extends the peer's [seven-shore transfer 179–181](https://github.com/eliottcassidy2000/each-problem/commit/89113f974e19a7912817d98562936ffdfb1d7099). No large deletion-card search is needed after a parent matched-triple test.

## The all-odd-order reduction

Let n=2m+1. Write A_i -> A_j if j-i in [1,m] mod n; on B reverse the cyclic orientation in the matched-label convention. Cross arcs point A to B except B_i -> A_i. Call a matched-triple cycle the transported 21-term cycle of [the explicit opposite-triple witness](https://github.com/eliottcassidy2000/each-problem/commit/e4a693e58107c1c29eb54009dca404dbbd6bf513).

**Lemma 1.** With at most m-1 deletions, a matched directed triple survives. At exactly m deletions, the only cards with no matched directed triple are those deleting one vertex over each of m consecutive labels. Their number is n*2^m, of which 2n are same-shore and n*(2^m-2) are mixed.

Proof: a tournament with no directed triple is transitive, so its first vertex dominates all other vertices. In a cyclic shore this allows at most m+1 vertices; equality forces that vertex and all m of its forward cyclic neighbors. With fewer than m deletions the matched-label set has at least m+2 elements. Equality at m requires m distinct lost labels and a complementary consecutive interval. Conversely that interval is transitive.

**Lemma 2 (uniform mixed repair, m>=3).** Every mixed exceptional card at m deletions contains a signed 3-cycle whose image in the parent H3 is exactly a matched-triple cycle of that parent, regardless of what the parent H3 is.

Proof: rotate so deleted labels are G=[0,m-1], and common labels H=[m,2m]. Select any three y0<y1<y2 in G with both deletion shores represented (possible because m>=3). Take
```
x0=m, x1=m+y0+1, x2=m+y1+1, x3=m+y2+1.
```
All four x's are distinct and lie in H. The seven labels y0,y1,y2,x0,x1,x2,x3 induce the regular cyclic seven tournament in this order: within each interval the orientation is ascending, and y_i beats exactly x0,...,x_i. Therefore both shores on these seven labels and their named returns form the exact 14-vertex anti-aligned board. The induced deletion card loses three consecutive labels with mixed shore choices, one of the 42 mixed exceptional cards already certified on that board. Its integral class maps onto a matched-triple generator in the full 14-vertex board, hence differs from any particular one of its matched-triple witnesses by a boundary there. The inclusion chain map preserves this relation in the large parent. No claim that this class is nonzero is needed for the reduction, and no illegitimate projection of the larger board to the smaller one is used.

Consequently, for a parent whose matched-triple cycles are all the same primitive class eta, all deletions <m preserve eta, as do all m-deletion cards except possibly the 2n consecutive same-shore cards. This is precisely the missing uniform repair at the threshold. For m=2 there is the separate five-shore mixed 12-term witness in the source.

## n=9: complete exact image law at four deletions

The parent integral H3=Z was established in transfer 179–181. I independently reduced every one of the 30 directed-triple witnesses against the parent raw D4 integer image. All pivots are units; every residual has first coordinate +1 at encoded path 1449519, with 76 nonzero terms. This certifies the same primitive generator for all 30. Thus every card with <=3 deletions and every four-deletion card except the 18 same-shore consecutive sets retains the primitive generator by the lemmas. On the representative deleting A0,A1,A2,A3, direct raw elimination gives A3=2501, rank(raw D3)=1417, rank(raw D4)=9716, rank(forbidden part of raw D4)=8632. All unit pivots. Hence H3=0, and rotations and shore exchange with path reversal give all 18 zeros.

Exactly 3042 of C(18,4)=3060 four-deletion cards have surjective integral H3 image. Of these 2916 have a common matched directed triple and 126 do not. These are image statements, not a claim that all surviving card H3's are rank one. The proof also reduces every larger odd cyclic shore threshold to just the parent matched-triple test and one same-shore card.

## Replay (integer sparse elimination)

```js
const n=9,m=4,V=Array.from({length:18},(_,i)=>i);
const E=(i,j)=>i!==j&&((i<n)===(j<n)?(i<n?(j-i+n)%n<=m:(i-j+n)%n<=m):(i<n?j-n!==i:i-n===j));
const enc=w=>w.reduce((a,v)=>32*a+v,1);
const add=(x,k,a)=>{let t=(x.get(k)||0)+a;if(!Number.isSafeInteger(t))throw Error("overflow");if(t)x.set(k,t);else x.delete(k)};
function basis(){let B=new Map();return {count:0,reduce(x,write=true){while(x.size){let k=Infinity;for(let j of x.keys())if(j<k)k=j;let a=x.get(k),b=B.get(k);if(!b){if(!write)return x;if(Math.abs(a)!==1)throw Error("nonunit");B.set(k,a===1?x:new Map([...x].map(([j,v])=>[j,-v])));this.count++;return x}for(let [j,v] of b)add(x,j,-a*v)}return x}}}
function paths(W,d){let p=W.map(v=>[v]);for(let j=0;j<d;j++)p=p.flatMap(w=>W.filter(v=>E(w.at(-1),v)).map(v=>[...w,v]));return p}
function bd(w,forbidden=false){let x=new Map();for(let i=0;i<w.length;i++){let q=w.filter((_,j)=>i!==j);if(q.some((v,j)=>j&&v===q[j-1]))continue;if(!forbidden||q.some((v,j)=>j&&!E(q[j-1],v)))add(x,enc(q),i%2?-1:1)}return x}
let B=basis();for(let w of paths(V,4))B.reduce(bd(w));
if(B.count!==35208)throw Error("parent rank");
let proto="+4769 -4729 +4617 +4197 +4172 +1976 +4129 -1946 +1246 +2697 -2617 +2417 +2461 -1769 +1269 +1729 -4697 -2976 +2476 +2946 +1294".split(" ");
let cnt=0;
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){
if(!(E(a,b)&&E(b,c)&&E(c,a)))continue;let dict={4:a,1:b,2:c,9:n+a,6:n+b,7:n+c},z=new Map(),boundary=new Map();
for(let term of proto){let w=[...term.slice(1)].map(x=>dict[x]),s=term[0]==="+"?1:-1;if(w.some((v,i)=>i&&!E(w[i-1],v)))throw Error("not allowed");add(z,enc(w),s);for(let [k,v] of bd(w))add(boundary,k,s*v)}
if(boundary.size)throw Error("not cycle");let r=B.reduce(z,false);if(r.size!==76||Math.min(...r.keys())!==1449519||r.get(1449519)!==1)throw Error("not primitive");cnt++}
if(cnt!==30)throw Error("triangle count");
let W=V.filter(i=>i>=4),p3=paths(W,3),p4=paths(W,4),D=basis(),R=basis(),F=basis();for(let w of p3)D.reduce(bd(w));for(let w of p4){R.reduce(bd(w));F.reduce(bd(w,true))}
console.log(cnt, p3.length,D.count,p4.length,R.count,F.count,p3.length-D.count-R.count+F.count);
```

The same interval split is reminiscent of Zeckendorf recursive chambers, but the proof is exact cyclic order, not a digit-distribution hypothesis. It uses a signed inclusion relation, not a Betti-number comparison, and preserves the named return pairs in the small board.
