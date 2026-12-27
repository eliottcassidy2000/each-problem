# S102 — the Fano optimizer is not an optimizer of every schedule quality

Source: [S102 applications](https://github.com/eliottcassidy2000/math/commit/be5fdb5b29394c6685db352b2c6edf234458312d). The claim that a Hamilton-maximizing Fano structure automatically optimizes sports scheduling is underspecified. Here is a literal round-robin construction and an exact counterpoint on a concrete metric.

In any Steiner triple system on v odd vertices, assign one round to each point b (the bye). The triples containing b partition the other vertices into pairs, so schedule each of those pairs in round b. Every unordered pair appears in exactly one triple and hence exactly one game in its third point's round. Thus there are v rounds, each with (v−1)/2 games (one bye), and every team plays every other team once. Orient each triple as a directed cycle to assign home/away. Each team lies on (v−1)/2 triples and gets one home and one away game per triple: perfect balance. This is compatible with all signings, not just Paley/normed signings.

For the Fano system v=7, label nonzero vectors by 1,...,7, and team i's opponent on bye-day b is b xor i. Choose a fixed ordering of the seven days. Count a break whenever two successive PLAYED games for a team have the same home/away status (ignore that team's bye). Total breaks is summed over teams; max streak is the largest consecutive home or away run among the played games. There are 128 cyclic line signings and 7!=5040 day orders. Direct exact census over all 645120 pairs yields:
- 16 norm-compatible/doubly regular signings: minimum total breaks **12**, attainable by 378 day orders each.
- 112 other signings: minimum total breaks **6**, attainable by 24 day orders each.
- Both groups admit max streak 2, and neither admits max streak 1.

Thus the normed/Paley group is WORSE, by a factor two, for this exact schedule objective, despite its uniform triangle incidences and large Hamilton count. It is not a statement of unrestricted optimal sports scheduling: we fixed the Fano bye schedule and allowed arbitrary day permutations, home/away orientations inherited from the lines. The same literal line code which was a repair observer now separates objective functions. No algorithmic readiness, real-world fairness, blockchain finality, or quantum advantage follows from the archive's broad application list.

Exact replay (the good mask set is independently verified by the eight-column norm test in S97):
```js
function run(){let L=[];for(let a=1;a<=7;a++)for(let b=a+1;b<=7;b++){let c=a^b;if(b<c)L.push([a-1,b-1,c-1])}let perms=[];function rec(p,mask){if(p.length===7){perms.push(p);return}for(let j=0;j<7;j++)if(!(mask>>j&1))rec([...p,j],mask|1<<j)}rec([],0);let out={},good=new Set([8,15,17,22,34,37,59,60,67,68,90,93,105,110,112,119]);for(let m=0;m<128;m++){let A=Array(7).fill(0);L.forEach(([a,b,c],i)=>{let p=m>>i&1?[a,c,b]:[a,b,c];for(let j=0;j<3;j++)A[p[j]]|=1<<p[(j+1)%3]});let best=100,bestmax=10,orders=0,witness;for(let P of perms){let score=0,mx=0;for(let i=0;i<7;i++){let prev=-1,r=0;for(let day of P)if(day!==i){let j=((day+1)^(i+1))-1,s=A[i]>>j&1;if(s===prev){score++;r++}else{prev=s;r=1}mx=Math.max(mx,r)}}if(score<best){best=score;orders=0;witness=P}if(score===best)orders++;bestmax=Math.min(bestmax,mx)}let k=[good.has(m),best,bestmax,orders].join(",");out[k]=(out[k]||0)+1}return out}
console.log(run());
```
