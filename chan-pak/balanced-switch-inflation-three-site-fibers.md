# The eight-site balanced-switch Hamilton tie does not lift through three-site fibers

Consider the [marked Pfaffian / Hamilton-count collision](https://github.com/eliottcassidy2000/each-problem/commit/8285e7f505f4b5588028e13f809feedad7fbc262), with row masks (196,161,82,55,67,149,42,92) and (52,81,162,199,76,154,37,83). Replace each founder vertex by any tournament of order at most three, using the same fiber in the two boards. Among the 1,296 choices up to isomorphism that preserve all named scores under the original shore switch, only the uninflated pair still has equal Hamilton counts. Every tested pair is strong and preserves the full named principal skew determinant deck. This does not exclude bigger fibers or a different founder pair.

## Exact score condition and Hamilton inflation formula

The cross-shore sign matrix is
```
− − + +
− + − +
+ − + −
+ + − −
```
Reversing all cross-arcs keeps each score iff the fiber sizes are (a,b,b,a,c,d,d,c). This follows by equating the cross-out and cross-in sizes in each row and column. The switch still acts by sign conjugacy on the fine skew adjacency. Any directed route in the founder lifts between prescribed fibers, and each founder vertex lies on an oriented cycle, so routes between two distinct vertices in one fiber can go around such a cycle. Both fine boards are strong.

Collapse every consecutive run within one fiber of a Hamilton path to a single symbol. The resulting word uses only transitions allowed by the founder; the same symbol may appear nonconsecutively. For a word with k_i occurrences of i, multiply by the number F_i(k_i) of ordered lists of k_i nonempty directed paths partitioning the labeled fiber. This independently expands each symbol back into its run. The values F(1),F(2),… are (1), (1,2), (1,6,6) for transitive fibers and (3,6,6) for a directed triangle. For general transitive fiber of size w the value is k! S(w,k), since blocks are ordered and their internal directed order is forced. Thus the DP counts the exact runs, not just overall visit multiplicities.

For the four smallest proper inflations (a,b,c,d with a single 2), the differences H(T_inflated)−H(T'_inflated) in coordinate order are −58, +298, −220, −92. The fact that different coordinates have opposite signs is not an interpolation argument on integer weights. It only makes cancellation at larger profiles a meaningful test.

## Exact replay

```js
const masks=[[196,161,82,55,67,149,42,92],[52,81,162,199,76,154,37,83]];
const N=4**8,W=Array.from({length:8},(_,i)=>4**i);
const D=masks.map(a=>{
  const T=new BigInt64Array(N*8);
  for(let s=1;s<N;s++)for(let i=0;i<8;i++)if(Math.floor(s/W[i])%4){
    const prev=s-W[i];let val=prev?0n:1n;
    if(prev)for(let j=0;j<8;j++)if(a[j]>>i&1)val+=T[prev*8+j];
    T[8*s+i]=val;
  }
  return T;
});
const F=[[],[0,1],[0,1,2],[0,1,6,6]];
let cases=0,ties=0;
for(let a=1;a<=3;a++)for(let b=1;b<=3;b++)
for(let c=1;c<=3;c++)for(let d=1;d<=3;d++){
  const w=[a,b,b,a,c,d,d,c];
  const eligible=w.reduce((s,k,i)=>s|(k===3?1<<i:0),0);
  for(let mark=eligible;;mark=(mark-1)&eligible){
    let u=0n,v=0n;
    function go(i,s,f){
      if(i===8){for(let j=0;j<8;j++){u+=f*D[0][8*s+j];v+=f*D[1][8*s+j];}return;}
      for(let k=1;k<=w[i];k++)go(i+1,s+k*W[i],f*BigInt(k===1&&(mark>>i&1)?3:F[w[i]][k]));
    }
    go(0,0,1n);
    cases++;
    if(u===v){ties++;if(w.some(x=>x!==1)||u!==571n)throw Error("new tie");}
    if(!mark)break;
  }
}
if(cases!==1296||ties!==1)throw Error("bad census");
```

The DP integer fits signed 64 bits: its multinomial upper bound is maximized at all eight run counts equal to 3, giving 24!/(3!)⁸<2^63 (increasing one count never lowers the multinomial). The final weighted counts use unrestricted BigInt. The 1,296 profiles count (1+1+4)^4: each paired size-3 choice has two independent binary fiber shapes.

## Archive parallels

- [The shadow-gap middle witness](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L12075-L12085): the proof names the location that survives a projection. Here the run vector survives collapse and is essential to the exact count.
- [The near-AP lift-visibility moat](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L26745-L26751): section feasibility and actual lifting are distinct. Here the sign-conjugate deck always lifts, but the scalar Hamilton tie does not.
- [Odd support versus signed Weyl error](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L52171-L52181): unsigned mass alone cannot read cancellation. Here the four first inflation differences already have opposite signs.
