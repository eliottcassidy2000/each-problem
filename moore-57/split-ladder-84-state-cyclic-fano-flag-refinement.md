# The 84 split-ladder states as a cyclic Fano-flag refinement, with exact parity ledger

Connection to [Littlewood's Klein-map three double covers](https://github.com/eliottcassidy2000/each-problem/commit/eacbf94fadb7d59542d3109bb6cd97d95324b778) and the [84 states in 21 K2,2 components](https://github.com/eliottcassidy2000/each-problem/commit/cc547441a17600db0d717350198380db3eb579f2). This is a concrete common C7 register; it is not a claim that the Klein-map geometry or GL(3,2) acts on the split-square bank.

Take the source-state pair (a,c) of seven-bit masks. Exactly 21 of 84 states have each ordered weight pair (3,3),(3,4),(4,3),(4,4). Normalize each to its minority triple, replacing weight4 by the complement. Let o(U)=the minimum binary mask among the seven cyclic translations of U. There are 42 normalized pairs, each has exactly two lifts related by simultaneous complementation of the two masks. The complete type table has seven translates of each row:

|o(top)|o(bottom)|intersection size|allowed weight pairs|
|--:|--:|--:|--|
|21|21|0|(4,3),(3,4)|
|21|21|1|(4,3),(3,4)|
|21|21|2|(3,3),(4,4)|
|13|11|2|(3,3),(4,4)|
|19|19|2|(4,3),(3,4)|
|19|19|0|(3,3),(4,4)|

The cyclic representative mask21 is {0,2,4}. In *every* K2,2 component exactly one of the two simultaneous-complement pairs has both minority masks of orbit21. On that side the top triple is uniquely i+{0,2,4}; the bottom triple is its translate by delta in {4,5,6}. Every (i,delta) occurs exactly once, and its other side has type (13,11,2), (19,19,0), or (19,19,2), determined by delta (respectively for intersection 0,1,2). Thus the 21 components are canonically C7-equivariantly indexed by i and the displacement delta. If desired identify them with the 21 Fano incident flags by choosing for each of the three deltas the point offset 0,1,3 on the line i+{0,1,3}. This last relabeling is explicitly a C7-equivariant bijection, not an assertion of full symmetry or unique natural identification.

In each component retain side bit s (AP/AP or other) and global-complement bit e (top minority unchanged or complemented). The bottom weight bit is e XOR a fixed parity read from the table. Simultaneous complement fixes every component and stays on the same bipartition side. Therefore side and complement give two genuinely independent binary bits over the 21 components, with exact third XOR quotient just as in the abstract Klein-map construction. The transport graph itself is K2,2: every transition toggles the side and may choose complement freely. It is not the line graph of the Klein map; the shared cardinality 84 and three binary reads are a limited simultaneous symmetry dictionary. A proposed external collision filter using only these 21 flags would forget precisely the physical side/complement bits.

Replay from the earlier exact 168 valid square records [x,y,q] (XW mask x=A+128B, YZ source y, target q):
```js
const pc=x=>{let p=0;while(x){p++;x&=x-1}return p},norm=x=>pc(x)===3?x:127^x,rot=x=>((x<<1)|(x>>6))&127,rev=x=>{let y=0;for(let i=0;i<7;i++)if(x>>i&1)y|=1<<((7-i)%7);return y},orbit=x=>{let a=[];for(let i=0;i<7;i++){a.push(x);x=rot(x)}return Math.min(...a)};
const edges=records.map(([x,y,q])=>[(x&127)+128*y,(127^rev(x>>7))+128*(127^rev(q))]);
const V=[...new Set(edges.flat())],A=new Map(V.map(v=>[v,[]]));for(let [x,y]of edges)A.get(x).push(y);
let components=[],I=new Map;for(let v of V){if(I.has(v))continue;let q=[v],s=new Set(q);for(let i=0;i<q.length;i++)for(let w of A.get(q[i]))if(!s.has(w)){s.add(w);q.push(w)}q.forEach(w=>I.set(w,components.length));components.push(q)}
let ids=new Set,types={};for(let v of V){let a=v&127,c=v>>7,k=[orbit(norm(a)),orbit(norm(c)),pc(norm(a)&norm(c)),pc(a),pc(c)].join(",");types[k]=(types[k]??0)+1;if(I.get(v)!==I.get(16383^v)||A.get(v).includes(16383^v))throw Error("complement")}
for(let q of components){let W=q.filter(v=>orbit(norm(v&127))===21);if(W.length!==2)throw Error("AP side");let a=norm(W[0]&127),c=norm(W[0]>>7),i=0,z=21;while(z!==a){z=rot(z);i++;if(i>6)throw Error("i")};let d=0;while(z!==c){z=rot(z);d++;if(d>6)throw Error("d")};if(![4,5,6].includes(d))throw Error("delta");ids.add(i+','+d)}
if(V.length!==84||components.length!==21||ids.size!==21||Object.values(types).some(n=>n!==7))throw Error("census");
```

No further exterior design exclusion follows. The existing order-seven quotient assumption respects precisely this cyclic part of the dictionary; general completion may preserve even less.
