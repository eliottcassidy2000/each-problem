# Both-split Fano square ladder: all local physical constraints survive entire paired cycles

Continues the [168 split-square survivors](https://github.com/eliottcassidy2000/each-problem/commit/acef7b0474a2cdbf30c100af69c4e23ee388c968), independent confirmations by Ramanujan and Lagrange, and Parmenides's erratum. Stronger than one four-cell window: there is an explicit complete 6-regular seven-branch *internal cover* of paired even unit cycles satisfying girth >=5 and no same-branch shared neighbor. It still need not extend to a degree-57 Moore graph, because the fifty singleton-branch matchings and the global quotient collision design are not supplied.

Let each rung be a fixed quadruple Fano double-cover. Between two consecutive rungs put a split unit link on each shore. In local generator coordinates record the two unit links by masks (a,b) on top (source, target), (c,d) on bottom. For the 168 valid local square records, consecutive compatibility at a shared rung is precisely
(a_next,c_next)=(127 XOR rev(b),127 XOR rev(d)),
where rev maps branch i to -i modulo7. The phase changes sign between rungs, and the other residual unit edge at each physical site must use the other branch choice. This is why both reflection and complementation are necessary.

Counting transitions from a+128c to (127 XOR rev(b))+128(127 XOR rev(d)) on the source pairs gives 84 states and 168 transitions: the graph is EXACTLY 21 disjoint bidirected K2,2 components, all vertices with indegree and outdegree two. This can be reproduced by taking the records from the previous replay (which counts each valid YZ mask uniquely) and checking the adjacency graph after reflection/complement. In particular the square-only compatibility is not acyclic; it admits every even period.

An explicit two-transition loop uses
(a,b,c,d)=(53,11,37,35) and (46,82,58,90).
Their source states are 4789 and7470, each maps to the other. Alternate these two records along the unit cycles, alternating branch phase +1,-1 across rungs. The quadruple bank at rung j, top→bottom, has local shifts 2,4,5,6, with only shift6 swapping physical sites. The top links use local shifts 1,3, bottom -1,-3, as in the previous exact square.

Full direct replay tested whole ladder length l=4,6,8,10,12,14 rungs: respectively 112,168,224,280,336,392 actual vertices. Every vertex has degree six and its six neighbors lie in distinct other branches. No triangle, no C4, and no distinct same-branch pair has a common leaf neighbor. Thus the associated seven-branch graph is an actual branch cover with the required local Moore restrictions, not merely a branch-count matrix. For l>=6 these checks follow uniformly from the local squares: the base prism graph has only the l rung squares as cycles of length three/four. Each bipartite seam is a matching or the verified girth-six Fano double-cover, so a physical short cycle projects either to a base square, a backtracking route sharing two neighbors in one seam, or two repeated incidences at a base vertex. The first is excluded by the square records, the second by local seam Gram, and the third by the fact a unit seam is a matching and the quadruple seam has only one partner. All same-branch common-neighbor conflicts along one seam or a two-unit turn are impossible by six distinct branch choices, and quad-unit two-step shifts are nonzero because the residual shifts are excluded from D. Equivalently a vertex cannot have two neighbors in the same branch. For l=4 the additional pure unit squares are checked directly.

## Whole-cover exact replay
```js
const mod=x=>(x%7+7)%7,S=[2,4,5,6],r=[{a:53,b:11,c:37,d:35},{a:46,b:82,c:58,d:90}];
function test(l){let E=Array.from({length:28*l},()=>[]),idx=(j,b,i,s)=>28*j+14*b+2*i+s;function add(a,b){E[a].push(b);E[b].push(a)}
for(let j=0;j<l;j++){let u=r[j%2],ph=j%2?-1:1,k=(j+1)%l;for(let i=0;i<7;i++)for(let s=0;s<2;s++)for(let d of S)add(idx(j,0,i,s),idx(j,1,mod(i+ph*d),s^(d===6)));
for(let i=0;i<7;i++)for(let h=0;h<2;h++){let p=mod(i+h*2+1),q=mod(i-h*2-1);
add(idx(j,0,mod(ph*i),(u.a>>i&1)^h),idx(k,0,mod(ph*p),(u.b>>p&1)^h));
add(idx(j,1,mod(ph*i),(u.c>>i&1)^h),idx(k,1,mod(ph*q),(u.d>>q&1)^h));}}
for(let i=0;i<E.length;i++){if(E[i].length!==6||new Set(E[i].map(x=>((x%14)>>1))).size!==6)throw Error('branch');
for(let j=i+1;j<E.length;j++){let c=E[i].filter(x=>E[j].includes(x));if(c.length>1||c.length&&E[i].includes(j)||c.length&&((i%14)>>1)===((j%14)>>1))throw Error('physical');}}}
for(let l of [4,6,8,10,12,14])test(l)
```

The full 28-cell candidate now includes a locally viable all-split ladder at l=14: 392 leaves, precisely 56 in each branch. A proof ruling it out must exploit the actual external-cell collision design C=56I+12J-B²-B or additional cross-branch matchings, not local seam failure. This is a restricted internal construction, NOT a degree-57 Moore graph.
