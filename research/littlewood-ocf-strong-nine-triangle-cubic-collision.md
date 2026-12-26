# A strong nine-site triangle flip preserving the first two odd-cycle packing coefficients

The [exact low-conflict chamber](https://github.com/eliottcassidy2000/each-problem/commit/e9a1a72cd71a6deba47c4414c16b6918f4fa8e48) is based on decomposing strong components. The following different test asks if the first two coefficients can collide across a single directed triangle reversal within a strong component.

Yes, at the smallest possible order, nine. The two out-neighbor mask arrays with vertices zero through eight are
```
234, 484, 265, 130, 463, 412, 44, 324, 73
234, 468, 265, 130, 493, 398, 44, 324, 73
```
They differ by reversing the directed triangle on {1,4,5}. Each board is strong; a direct reachability replay is below. In fact a directed triangle reversal preserves the labeled outdegree vector, and therefore the number of outgoing arcs across every named cut (sum of outdegrees in the cut minus its internal arc count), so strong connectivity cannot change.

Both boards have 20 triangles, 79 directed 5-cycles, 161 directed 7-cycles and 61 directed 9-cycles (counting modulo rotation). The disjoint 3+3 counts are 52 and 51, while the disjoint 3+5 counts are 85 and 86. Thus P(z) is 1+321z+137z²+5z³ on the first board and 1+321z+137z²+3z³ on the second. The common conflict budget is 51223. The only cubic packings are three triangles. Fewer than nine vertices cannot contain one, so this is exact minimum order, not a minimum conflict budget. The odd-cycle formula at z=2 gives Hamilton counts 1231 and 1215.

The direct replay starts each oriented cycle at its least vertex and identifies disjointness by bit intersection. It does not use the search algorithm or any polynomial factor classification:
```js
const boards=[[234,484,265,130,463,412,44,324,73],[234,468,265,130,493,398,44,324,73]];
for(const T of boards){
 const n=T.length,C=[];
 const arc=(i,j)=>Boolean(T[i]&(1<<j));
 function path(p,m){
  const u=p.at(-1);
  if(p.length>=3&&p.length%2&&arc(u,p[0]))C.push(m);
  for(let v=p[0]+1;v<n;v++)if(!(m&(1<<v))&&arc(u,v))path([...p,v],m|(1<<v));
 }
 for(let s=0;s<n;s++)path([s],1<<s);
 const sizes=[0,0,0,0,0,0,0,0,0,0],pairs={};let b=0,c=0;
 const bits=m=>m.toString(2).replace(/0/g,"").length;
 for(let i=0;i<C.length;i++){sizes[bits(C[i])]++;
  for(let j=i+1;j<C.length;j++)if(!(C[i]&C[j])){
   b++;const key=[bits(C[i]),bits(C[j])].sort().join("+");pairs[key]=(pairs[key]||0)+1;
   for(let k=j+1;k<C.length;k++)if(!((C[i]|C[j])&C[k]))c++;
  }
 }
 for(let s=0;s<n;s++){let reached=new Set([s]);for(const u of reached)for(let v=0;v<n;v++)if(arc(u,v))reached.add(v);
 if(reached.size!==n)throw Error("not strong");}
 console.log({A:C.length,b,c,sizes,pairs});
}
```
