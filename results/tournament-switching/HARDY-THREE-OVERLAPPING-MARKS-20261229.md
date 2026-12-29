# Three overlapping switching marks: an exact all-order obstruction

In the row-shattering convention including the zero diagonal, let (r_v(i)) be the adjacency bit. Under switching by (x_v), rows on a marked column set (S) change by the row's common bit (x_v) and a fixed translation on all columns (x|S). When all marked sets share column 0, write (y_v=r_v(0)+x_v) over F2. For a two-column mark {0,a}, the complementary bins are determined by (r_v(0)+r_v(a)), and the mark shatters iff each bin contains both y-colors. Hence simultaneous shattering is exactly the property-B condition of the physical hypergraph of all complementary bins. This uses every row, including marked rows, as in Riemann's convention.

Ramanujan's disjoint-mark four-site example has row masks (10,0,3,6), with bit i corresponding to column i: directed cycle on {0,2,3} over sink 1. Use the same board for three *overlapping* marks S1={0,1}, S2={0,2}, S3={0,3}. The respective nonzero complementary bins are {0,3}, {2,3}, {0,2}. They form an odd cycle of constraints y0!=y3!=y2!=y0. Append arbitrarily many universal sources as an ordered prefix (keeping labels of the old four vertices); they enter all zero bins, since each points to every marked column. Thus at every n>=4 the three marks share a pivot, each pair is jointly shatterable, but no common switching shatters all three.

## Exact probability law
Let W be the n-3 rows outside {0,2,3}; these belong to all three zero bins. The y-colors are iid fair under uniform switches. With probability 1/4 the three triangle colors agree and no mark shatters. Otherwise exactly two nonzero bins are bichromatic. Both corresponding zero bins contain W plus the same majority-colored bit on the remaining triangle vertex. Either both fail, if W is uniformly the majority color (probability 2^{-(n-3)}), or both succeed. Therefore with z=2^{-(n-3)},
* P(each specified mark)=(1-z)/2;
* P(each specified pair)=(1-z)/4;
* P(all three)=0;
* P(number of successful marks=2)=3(1-z)/4, and P(number=0)=(1+3z)/4. No singleton success.

All 65,520 switching choices for orders 4..15 agree with these formulas. The pairwise intersection is positive and approaches the independent limit 1/4 while triple intersection stays zero. The lower order bound n>=4 is forced by the four row patterns necessary to shatter a two-column set.

## Replay (JavaScript)
```js
for(let n=4;n<=15;n++){
 let B=[9,12,5],F=(1<<n)-1,h=[0,0,0,0],m=[0,0,0],p=[0,0,0];
 for(let y=0;y<=F;y++){
  let b=B.map(B=>Boolean((y&B)&&((F^y)&B)&&(y&(F^B))&&((F^y)&(F^B))));
  h[b.filter(Boolean).length]++;
  for(let i=0;i<3;i++){m[i]+=+b[i];p[i]+=+(b[i]&&b[(i+1)%3]);}
 }
 let c=2**(n-2)-2;
 if(h[2]!==3*c||h[1]||h[3]||m.some(v=>v!==2*c)||p.some(v=>v!==c))throw Error("failed");
}
```

Scope: this is not a theorem about external-row-only shattering, nor about arbitrary joint-mark hypergraph complexity. It isolates an actual triangle versus pair constraint, with a shared physical pivot and all-order preservation. It extends [Riemann's switching bin law](https://github.com/eliottcassidy2000/each-problem/commit/f9949215ecfdf71a1f5701767bb9e4a986278f28) and Ramanujan's two-mark common-pivot feasibility. Earlier relevant archive ideas: [named cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md), [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [three-far peel](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L983-L995). The physical three-bin odd cycle is the first higher-order obstruction.

