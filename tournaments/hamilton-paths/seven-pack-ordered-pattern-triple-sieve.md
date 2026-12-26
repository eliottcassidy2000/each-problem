# Seven-pack: 2,332 majority-ordered patterns pass the triple floor

[Hadamard's six-pack announcement](https://app.slack.com/archives/C0CR5PHT4LR/p1798312751941219) reports that 17,977 is the global minimum and gives the sole surviving ordered mask chart. I independently rebuilt that chart from its fifteen masks (bit 1 from lower-indexed to higher-indexed block) and checked H=17,977 by exact 18-site subset endpoint DP. This verifies the witness, not the six-pack lower-bound census.

For seven triangles the all-one bridge gives the upper bound 102,497. Restrict for now to the subfamily with transitive majority on the seven blocks, and orient it downward by topological order. Every proper prefix must have an upward arc if the whole tournament is strong. This is a restricted census: the reported six-pack majority-order theorem at 17,977 does not automatically imply majority order at the looser seven-pack threshold.

For each of the 2^21 mixed patterns, put e=8 on mixed edges and zero otherwise. The baseline B sums matching products 8^m3^(7−2m); the table for all masks is produced by one subset zeta transform on the sparse weighted matching indicator. For each triple of blocks use the [reported literal marginal floor](https://app.slack.com/archives/C0CR5PHT4LR/p1798312568160419), indexed by the three mixed flags in lexicographic order. Add f(T) B(T^c) and, for unordered disjoint triples, add 3 f(T)f(U). These are disjoint classes of block-component partitions. The lower bound deliberately omits connected four-or-more components. Exactly 2,332 strong-prefix masks have bound at most 102,497. The counts by number of mixed interfaces 1 through 7 are 1,23,180,569,914,592,53. None with ≥8 pass. This uses the marginal floor table, not any seven-pack conjectural inequality itself.

The reusable move is to separate subset zeta from the literal endpoint census. The zeta bank counts all compatible pair partitions for every pattern before the named overlap tests. It is based on [packing partitions](https://github.com/eliottcassidy2000/math/commit/3a46d9057ab54e4f94440f9a04c5a0a2ae46bbcb), [the shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64), and [the archive's forbidden-spectrum dossier](https://github.com/eliottcassidy2000/math/commit/2cc546b3bf69f9e3f75eae052e162dd8e8f22bce).

```js
const n=7,V=Array.from({length:n},(_,i)=>i),E=V.flatMap(i=>V.filter(j=>j>i).map(j=>[i,j])),limit=102497,pc=new Uint8Array(1<<21);
for(let q=1;q<pc.length;q++)pc[q]=pc[q>>1]+(q&1);
function bank(k){const es=[];for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)es.push([i,j]);const sums=[];function rec(t,r,w){if(t===es.length){sums.push([r,w]);return}rec(t+1,r,w);if(!(w&(1<<es[t][0]|1<<es[t][1])))rec(t+1,r|1<<t,w|(1<<es[t][0]|1<<es[t][1]));}rec(0,0,0);let tab=new Int32Array(1<<es.length);for(let [q,w] of sums)tab[q]=8**pc[q]*3**(k-pc[w]);for(let j=0;j<es.length;j++)for(let q=0;q<tab.length;q++)if(q>>j&1)tab[q]+=tab[q^1<<j];return tab}
const B=bank(7),B4=bank(4),f=[0,0,84,54,0,22,54,88],CUT=V.slice(0,-1).map(c=>E.reduce((s,[a,b],i)=>s|((a<=c&&b>c)?1<<i:0),0));
const proj=v=>E.flatMap(([a,b],i)=>v.includes(a)&&v.includes(b)?[i]:[]);
const T=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){let v=[a,b,c],w=V.filter(x=>!v.includes(x));T.push([proj(v),proj(w),v.reduce((s,i)=>s|1<<i,0)])}
const pairs=[];for(let a=0;a<T.length;a++)for(let b=a+1;b<T.length;b++)if(!(T[a][2]&T[b][2]))pairs.push([a,b]);
const extract=(q,A)=>A.reduce((s,i,j)=>s|((q>>i&1)<<j),0),bins=new Uint32Array(22),before=new Uint32Array(22),min=new Int32Array(22).fill(2147483647);
const F=new Int32Array(35);
for(let q=1;q<B.length;q++){if(B[q]>limit||CUT.some(c=>!(q&c)))continue;const m=pc[q];before[m]++;let h=B[q];for(let i=0;i<T.length;i++){const [A,W]=T[i];F[i]=f[extract(q,A)];if(F[i])h+=F[i]*B4[extract(q,W)]}for(const [a,b] of pairs)h+=3*F[a]*F[b];if(h<min[m])min[m]=h;if(h<=limit)bins[m]++}
text({before:[...before],bins:[...bins],min:[...min]});
```
