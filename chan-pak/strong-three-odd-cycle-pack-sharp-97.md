# The sharp strong three-odd-cycle Hamilton floor is 97

2026-12-26. A tournament with three disjoint directed odd cycles in a single strong component has at least **97** Hamilton paths. Equality is attained on nine vertices. This is a finite exact extension of the [two-cycle and tribonacci results](https://github.com/eliottcassidy2000/each-problem/commit/43407b550239f83362b6d5ca33c2c38513d449fa), not a theorem for all pack numbers.

The component has at least nine vertices. If it has ten or more, [Busch's exact strong-tournament minimum, Corollary 1](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3) is at least 125; the three residue classes give 125,225,375 at sizes 10,11,12 and multiply by five every three vertices. Thus only size nine needs enumeration, where any three disjoint odd cycles are exactly three triangles. Fix them as cyclic triples (0,1,2), (3,4,5), (6,7,8).

The cross matrices are nine-bit words ab,ac,bc; a one points from row to column. Canonicalize each edge of the three-shore triangle under independent rotations and reversal of shore order (complement transpose). Permute shores to put an interface of least canonical value first and realize that minimum by rotating its two endpoints. Then rotate the remaining shore to minimize the ordered pair (ac,bc). This can retain duplicates but visits a representative of every marked board. There are 1,009,054 cards. Test a quick lower bound on strong candidates before the strong check: if t=#triangles and p=#disjoint pairs of triangles, Moon's floors for lengths 5,7,9 are 5,3,1. By the odd-cycle packing identity and the three named triangles,
```
H >= 1+2(t+5+3+1)+4p+8.
```
This leaves 1,585 cards of which 1,234 are strong. Exact DFS finds none below 97. Nine retained cards reach 97; this is not an unmarked isomorphism-class count. One has cross masks (0,1,383), outneighbor masks (66,4,1,471,487,335,134,295,71), and odd-pack polynomial 1+20z+12z²+z³. Its 20 odd cycles split by length as (7,7,5,1). Concatenation over strong components gives the same bound when extra components are present.

### Standalone JS replay
```js
const V=511, pi=[1,2,0], O=new Int32Array(9), tri=new Int32Array(85);
function rot(a,r,c){
 let b=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)
 if(a>>(3*i+j)&1)b|=1<<(3*((i+r)%3)+(j+c)%3);return b;
}
function opp(a){
 let b=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)
 if(!(a>>(3*i+j)&1))b|=1<<(3*j+i);return b;
}
const can=Array.from({length:512},(_,x)=>{
 let a=x;for(let i=0;i<3;i++)for(let j=0;j<3;j++)a=Math.min(a,rot(x,i,j),rot(opp(x),i,j));return a;
});
const col=Array.from({length:512},(_,x)=>[x,rot(x,0,1),rot(x,0,2)]);
const ports=Array.from({length:512},(_,x)=>{
 let p=[0,0,0],q=[0,0,0];for(let i=0;i<3;i++)for(let j=0;j<3;j++)
 if(x>>(3*i+j)&1)p[i]|=1<<j;else q[j]|=1<<i;return [p,q];
});
function set(ab,ac,bc){
 let [a,b]=ports[ab],[c,d]=ports[ac],[e,f]=ports[bc];
 for(let i=0;i<3;i++){
  O[i]=(1<<pi[i])|(a[i]<<3)|(c[i]<<6);
  O[3+i]=(1<<(3+pi[i]))|b[i]|(e[i]<<6);
  O[6+i]=(1<<(6+pi[i]))|d[i]|(f[i]<<3);
 }
}
function reaches(converse){
 let m=1;while(true){let b=m;
 for(let j=0;j<9;j++)if(m>>j&1)b|=converse?(V^O[j]^(1<<j)):O[j];
 if(b===m)return m===V;m=b;}
}
let count=0,low=0,evals=0,best=98,minBoards=0;
function hcut(){
 let h=0;function dfs(i,s){
  if(h>best)return;if(s===V){h++;return;}
  for(let q=O[i]&(V^s);q;q&=q-1){let a=q&-q;dfs(31-Math.clz32(a),s|a);}
 }
 for(let i=0;i<9&&h<=best;i++)dfs(i,1<<i);return h;
}
for(let ab=0;ab<512;ab++)if(can[ab]===ab)
for(let ac=0;ac<512;ac++)if(can[ac]>=ab&&col[ac][1]>=ac&&col[ac][2]>=ac)
for(let bc=0;bc<512;bc++)if(can[bc]>=ab&&(col[ac][1]!==ac||col[bc][1]>=bc)&&(col[ac][2]!==ac||col[bc][2]>=bc)){
 count++;set(ab,ac,bc);
 let t=0;for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)for(let k=j+1;k<9;k++){
  let a=O[i]>>j&1,b=O[j]>>k&1,c=O[k]>>i&1;if(a===b&&b===c)tri[t++]=1<<i|1<<j|1<<k;
 }
 let lb=1+2*(t+5+3+1);
 for(let i=0;i<t&&lb<=best;i++)for(let j=i+1;j<t&&lb<=best;j++)if(!(tri[i]&tri[j]))lb+=4;
 if(lb+8>best)continue;
 low++;if(!reaches(false)||!reaches(true))continue;
 evals++;let h=hcut();if(h<best){best=h;minBoards=0;}if(h===best)minBoards++;
}
if(count!==1009054||low!==1585||evals!==1234||best!==97||minBoards!==9)throw Error("replay mismatch");
```

Archive parallels: [tagged carry double cosets](https://github.com/eliottcassidy2000/math/commit/f90985312466d52b799c296f0b63fefac2530d0d) keeps two gauges before comparing representatives; [cap-aware branch pruning](https://github.com/eliottcassidy2000/math/commit/060601062ade6b368f494bcb91783f551dee618f) separates a safe rejection from the exact leaf test; [named Krawtchouk cycle types](https://github.com/eliottcassidy2000/math/commit/824e53ca5fb0d6779927719da6759427e3e47d7c) keeps the named symmetry distinct from the final scalar count.
