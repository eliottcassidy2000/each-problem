# Three unordered deletion marks: exact noncommuting transport and loop tariff

Follow-up to [S232's marked one/two-site fibers](https://github.com/eliottcassidy2000/each-problem/commit/96d9ae23d23343ba2f5b35941fbc8f5342a2e4f3). Fix an intrinsically good base on k vertices as defined there (rigid and NS, no near self-flip), and mark THREE new sites as an unordered set. Let N=2^k be the number of possible adjacency columns to the base.

**The exact simple fiber** has

    V=(4N³+2N)/3,
    E=(2k+2)N³-N²-kN/2.

Proof: the marked internal tournament is either transitive TT3 or a directed triangle C3. On the TT3 shore its unique order names the three attachment columns (x,y,z). All N³ ordered words occur. On the C3 shore the columns are modulo cyclic rotation, so Burnside gives (N³+2N)/3 states. Internal labels are not quotiented between these different types.

Four edge classes:

1. TT3 attachment flips give Q_(3k), with (3k/2)N³ simple edges.
2. TT3 short internal arc flips interchange consecutive column positions s1,s2. These TWO matching involutions do not commute. Each gives (N³-N²)/2 simple edges, excluding N² fixed-word loops. They have no common nonloop edges: (y,x,z)=(x,z,y) would require all three equal. Neither can duplicate an attachment cube edge because swapping distinct columns changes an even positive number of bits.
3. TT3 long internal arc flip gives one C3 orbit via the canonical orientation of the resulting cycle. Thus N³ cross-shore simple edges, one per TT3 source. At a C3 orbit with all columns equal all three internal flips have the same TT3 target and are in one cyclic physical orbit; otherwise the three targets are distinct.
4. C3 attachment flips form Q_(3k)/C3. Its physical unoriented edge orbit count is (3k/2)N³/3=kN³/2: nonidentity rotations fix no single bit coordinate, so Burnside has no such contribution. There are no loops by parity. Parallel orbit collapse happens precisely when exactly one physical row (one base vertex's three attachment bits) is nonuniform: if two flipped words lie in the same cyclic orbit then the original word differs from its rotated copy in at most two coordinates. A nonuniform binary triple differs by exactly two from its rotation, so at most one row is nonuniform. If all rows uniform the multiplicities are already identified by the source stabilizer; if one is nonuniform the sole surviving duplicate is the two distinct edge orbits between weights one and two on that triple (the three-bit cube quotient has four edge orbits but its simple graph is P4). All other rows have two uniform choices. Hence exactly k 2^(k-1)=kN/2 duplicates are removed, leaving kN³/2-kN/2 C3 simple edges.

Adding all categories proves the formula. The TT3 short-flip raw loop incidences count exactly 2N²; no other category contributes loops. The neighboring good-parent transport is still a perfect matching on this fiber, since it merely relabels the fixed base coordinates and possibly globally reverses orientation. The earlier asymptotic de-marking argument extends to r=3, dividing by binom(n,3). This is not the Q_(3k+3) graph itself nor a product of independent two-mark folds.

Exact exhaustive formula replay through k=6 (349,568 states, 3,665,728 simple edges at that order):
```js
function fiber3(k){
 const N=1<<k,base=N**3;const enc=(a,b,c)=>a*N*N+b*N+c,dec=t=>[Math.floor(t/(N*N)),Math.floor(t/N)%N,t%N],rot=([a,b,c])=>Math.min(enc(a,b,c),enc(b,c,a),enc(c,a,b));let cats=[0,0,0,0],loops=0,E=new Set;
 function add(type,x,y){if(x===y){loops++;return}let s=Math.min(x,y)+":"+Math.max(x,y);if(!E.has(s)){E.add(s);cats[type]++}}
 let CV=0;
 for(let t=0;t<base;t++){let a=dec(t);for(let j=0;j<3;j++)for(let b=0;b<k;b++){let q=a.slice();q[j]^=1<<b;add(0,t,enc(...q))}
 for(let j=0;j<2;j++){let q=a.slice();[q[j],q[j+1]]=[q[j+1],q[j]];add(1,t,enc(...q))}
 add(2,t,base+rot(a));
 if(rot(a)===t){CV++;for(let j=0;j<3;j++)for(let b=0;b<k;b++){let q=a.slice();q[j]^=1<<b;add(3,base+t,base+rot(q))}}}
 return {k,V:base+CV,E:cats.reduce((a,b)=>a+b,0),categories:cats,loops}
}

console.log(Array.from({length:7},(_,i)=>fiber3(i)));
```

All counts are for the marked fiber at a good base, not an arbitrary unmarked reconstruction deck. No global extremal Hamilton claim.
