# Parity-lane gluing: exact census from 14 to 22

This extends the [parity-lane gluing and order-32 counterexample](https://github.com/eliottcassidy2000/each-problem/commit/86164350814c45211f6b8e2ce782f975e4393c12). Write the set in [2n] as 2A union (2B−1), with A,B⊂[n]. Each must itself avoid 3-APs. In a mixed progression the endpoints are in the same lane and the midpoint is in the other, so the two tests are M_+(A)∩B=∅ and M_−(B)∩A=∅, where M_± takes (i+j±1)/2 for distinct i,j of odd sum.

- The unrestricted column counts all largest compatible lane pairs, with labelled parity lanes.
- The one-max column forces |A|=r_3(n) (reflection interchanges lanes).
- The two-parents column insists A,B are each a subset of some lane optimizer, allowing deletions from both parents.

| n | AP-free subsets of [n] | r_3(n) | r_3(2n) | Optimal lane profiles (ordered multiplicities) | One-max | Two-parents |
|---:|---:|---:|---:|---|---:|---:|
|14|1760|8|11|(5,6):18; (6,5):18|9|10|
|15|2692|8|12|(6,6):1|10|11|
|16|4151|8|13|(6,7):1; (7,6):1|12|12|
|17|6314|8|13|(5,8):1; (6,7):6; (7,6):6; (8,5):1|13|13|
|18|9526|8|14|(7,7):2|13|13|
|19|14127|8|14|(6,8):17; (7,7):52; (8,6):17|14|14|
|20|20944|9|15|(7,8):10; (8,7):10|13|13|
|21|30848|9|16|(8,8):4|14|14|
|22|45589|9|16|(8,8):41|14|15|

In particular n=20 and n=21 lose two points even if deletions from both extremal parents are permitted. At n=22 the two constraints truly differ: one-max yields 14, whereas jointly deleting from two parents yields 15, and a genuine optimum is 16. This quantifies what a naive gluing argument misses; it does not show a uniform or asymptotic loss.

Reproduce the census with this short exact JavaScript (zero-based lane coordinates):
```js
function census(n) {
  const groups = Array.from({length:n+1},()=>[]);
  function add(i,bits,plus,minus,size) {
    groups[size].push({bits,plus,minus});
    for(let j=i;j<n;j++) {
      let ok=true,p=plus,m=minus;
      for(let l=0;l<j;l++) if ((bits>>>l)&1) {
        if ((j+l)%2) {p|=1<<((j+l+1)/2); m|=1<<((j+l-1)/2);}
        else if ((bits>>>((j+l)/2))&1) {ok=false; break;}
      }
      if(ok) add(j+1,bits|(1<<j),p,m,size+1);
    }
  }
  add(0,0,0,0,0);
  const r=groups.findLastIndex(g=>g.length);
  const compatible=(a,b)=>!(a.plus&b.bits)&&!(b.minus&a.bits);
  const subsets=groups.map(g=>g.filter(a=>groups[r].some(z=>(a.bits&z.bits)===a.bits)));
  function best(left,right) {
    for(let t=2*r;t>=0;t--) {
      const profiles={};
      for(let i=Math.max(0,t-r);i<=Math.min(r,t);i++)
        for(const a of left[i])for(const b of right[t-i])if(compatible(a,b))
          profiles[i+','+(t-i)]=(profiles[i+','+(t-i)]||0)+1;
      if(Object.keys(profiles).length) return [t,profiles];
    }
  }
  return [groups.flat().length,r,best(groups,groups),
          best(groups.map((g,i)=>i===r?g:[]),groups)[0],best(subsets,subsets)[0]];
}
for(let n=14;n<=22;n++)console.log(n,JSON.stringify(census(n)));
```
The recursion includes every 3-AP-free set once in increasing order, since a new violation has its largest endpoint at the new element. The compatibility test then checks all and only mixed progressions. The optimization scans totals downward, so every reported first nonempty level is optimal.