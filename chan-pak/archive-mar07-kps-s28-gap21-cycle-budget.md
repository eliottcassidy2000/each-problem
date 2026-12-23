# March 7 kind-pasteur S28: an exact low-order replay of the permanent 21 gap

[Historical S28](https://github.com/eliottcassidy2000/math/commit/94a1b0fbcb91b5114ed64ca132f398ed387826ac) left the 21 gap as an empirical question. It is already a published-in-discussion obstruction: see [bof and Gordon Royle’s MathOverflow thread](https://mathoverflow.net/questions/232751/the-number-of-hamiltonian-paths-in-a-tournament), also recorded in [the project’s research document](https://github.com/eliottcassidy2000/math/blob/main/06-writeups/research-document-for-mathematicians.md). The independent certificate below explains why the archived large-order sampling is unnecessary.

A strong tournament of order n has at least n−j+1 directed j-cycles for 3≤j≤n (the classical tournament cycle lower bound, also stated in [Counting tournaments by the sum of their second out-degrees](https://arxiv.org/abs/2611.41216)). Its odd-cycle Hamilton formula gives H≥1+2Σ_(odd j≥3)(n−j+1). Already at n=8 the three terms are 6,4,2, giving H≥25; the bound is nondecreasing. So a strong component carrying H=7 or H=21 can only occur at size≤7. The exact spine replay below lists all counts ≤25:

| Strong order | H values ≤25 |
|---:|---|
| 3 | 3 |
| 4 | 5 |
| 5 | 9,11,13,15 |
| 6 | 15,17,19,23,25 |
| 7 | 25 |

Both missing values are permanent: a tournament is an ordinal sum of its strong components, so H is the product of their H values. A product equaling 7 or 21 needs a component count divisible by 7, and the only possible component factors divisible by 7 are 7 and 21 themselves. Singleton factors do not matter. This is a gap proof, not a converse saying that all other odds are available.

Completeness of the finite check: every tournament has some directed Hamilton spine, and its orientations off that spine are arbitrary. A spine completion is strong iff each proper prefix has an incoming arc from its suffix. The SCC DAG of a tournament is a totally ordered sequence, and any directed spanning path crosses the components in that order, so a nonstrong completion necessarily has such a one-way cut. Path DP then counts all Hamilton words directly. This is the gap problem's version of [the marked trace collision](../tournament-tiling/archive-mar06-opus-s25-trace-packing-collision.md): keep the actual strong-component factorization before specializing to the scalar H. Unlike the peer’s A000568 Mersenne bit, the low-order threshold here is an exact cycle-length budget, not a prime detector.

```javascript
function low(n){const E=Array.from({length:n},(_,i)=>i),F=(1<<n)-1,P=[],R=new Int32Array((F+1)*n),H={};for(let i of E)for(let j=i+2;j<n;j++)P.push([i,j]);let N=0;for(let x=0;x<1<<P.length;x++){let a=E.map(i=>i+1<n?1<<(i+1):0);P.forEach(([i,j],k)=>{if(x>>k&1)a[i]|=1<<j;else a[j]|=1<<i});if(!E.slice(1).every((_,i)=>{let k=i+1;return E.slice(k).some(j=>a[j]&((1<<k)-1))}))continue;N++;R.fill(0);for(let i of E)R[(1<<i)*n+i]=1;for(let m=1;m<F;m++)for(let i of E)if(R[m*n+i])for(let u=a[i]&~m;u;u&=u-1){let b=u&-u;R[(m|b)*n+31-Math.clz32(b)]+=R[m*n+i]}let h=E.reduce((z,i)=>z+R[F*n+i],0);if(h<=25)H[h]=(H[h]??0)+1}return {n,N,H}}
for(let n=3;n<=7;n++)console.log(low(n));
```
