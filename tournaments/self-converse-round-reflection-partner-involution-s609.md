# S609: every odd-round reflection chart has a canonical invisible single-edge toggle

Source [S609](https://github.com/eliottcassidy2000/math/blob/2898fd35689124e156ad8795512310d1f248ed31/04-computation/lrc_n14_res27_fixed_bridge_s609.py), [S578 actual fixed-round generator](https://github.com/eliottcassidy2000/math/blob/2898fd35689124e156ad8795512310d1f248ed31/04-computation/lrc_n14_fixed_round_certificate_s578.py), and [S574 round-vector generator](https://github.com/eliottcassidy2000/math/blob/2898fd35689124e156ad8795512310d1f248ed31/04-computation/lrc_round_count_m89_s574.py). S609 found 64 self-converse round classes at order 13, all with distinct odd ordinary Hamilton-path counts. There is a weaker but structurally exact reflection-fixed count with an all-order partner involution.

## Unique boundary-pair toggle

Let n=2m+1>=3, and write the named circular tournament as the clockwise outintervals of lengths d_i. Suppose reflection i↦−i is an anti-automorphism (rotate its fixed vertex to 0). Equivalently d_i+d_{−i}=n−1, so d_0=m. For i=1,...,m let k_i=n−2i, the clockwise distance from i to its reflected partner. Reversing this paired edge and retaining the same circular order is possible exactly if d_i=k_i or d_i=k_i−1. In either case one endpoint loses its last outneighbor, the other gains its next outneighbor, and the reflection remains anti.

**Exactly one such i exists.** The lifted outinterval endpoints E_i=i+d_i are nondecreasing: if E_{i+1}<E_i, with j=E_i>i+1, then i→j and j→i+1 would force j→i by its clockwise outinterval, a contradiction. Hence d_i−k_i=E_i+i−n increases by at least one each step. Its first term is <=0 (d_1<=n−2 because 0→1); its last term is >=−1. It cannot skip both −1 and 0 between adjacent i,i+1. Indeed, writing j=n−i, if d_i<=k_i−2 then i does not beat j−1; if d_{i+1}>=k_i−1 then i+1 beats j. Reflection anti-symmetry would force i→j−1, contradiction. Nor can both −1 and 0 occur: if d_i=k_i−1 then i beats j−1, while d_{i+1}=k_i−2 implies i+1 does not beat j, again contradicting anti-symmetry. Thus the unique toggle exists.

Toggling changes only d_i,d_j by opposite unit increments and preserves reflection; the same edge is the unique toggle in the new chart. It changes the sum of squared degrees by 2+2s(d_i−d_j), s=±1; because d_i+d_j=n−1 is even, this is nonzero. The two tournaments are therefore nonisomorphic even without the circular mark. Also, for odd n all circular anti-reflections form a coset of the rotation automorphism subgroup; conjugation by a rotation in that subgroup acts transitively on the coset, since multiplication by two is invertible on the odd-order subgroup. Thus on rotation classes admitting a circular anti-reflection the partner is independent of which reflection is chosen.

## Fixed Hamilton paths

Reflection followed by sequence reversal acts on ordinary Hamilton paths. A fixed path has 0 in its center, exactly one vertex of each reflection pair in its first half, and the reflected reverse half thereafter. Conversely any directed first-half ordering of one vertex per pair, with its last vertex pointing to 0, determines a unique fixed path. No edge between a reflected pair can occur in a fixed path: one member occurs on either side of the center, never adjacent. Hence the partner toggle preserves the entire set of reflection-fixed named Hamilton paths, not merely their number. Ordinary Hamilton path counts need not remain equal.

An exact half-mask DP stores the reflection-pair subset S and last vertex v in S, adding either member of each unused pair when the corresponding arc is allowed. The final sum takes v→0. Complexity O(m²2^m) arithmetic operations. This is a different register from the full ordinary Hamilton count, and its odd parity follows also from the involution and Rédei's theorem.

## Exact finite census

Direct round-vector generation for orders 3,5,7,9,11,13 yields respectively 2,4,8,16,32,64 circular rotation classes admitting reflection anti-symmetry. In all 170 marked reflection charts across those 126 classes the toggle exists uniquely and the corresponding fixed-path count agrees with its partner. At order 13 there are exactly 32 different fixed-path counts, each shared by exactly two classes (the partners), while the source's ordinary H counts are all different. This injectivity on paired classes is a finite observation, not an all-order claim.

Order-13 fixed histogram:
```
{"1":2,"63":2,"163":2,"269":2,"319":2,"337":2,"377":2,"393":2,"413":2,"547":2,"659":2,"683":2,"701":2,"731":2,"799":2,"801":2,"815":2,"871":2,"885":2,"887":2,"949":2,"983":2,"985":2,"989":2,"1013":2,"1025":2,"1047":2,"1049":2,"1051":2,"1059":2,"1061":2,"1115":2}
```
For example the transitive tournament and the partner with normalized degree vector (6,5,4,3,2,1,1,11,11,10,9,8,7) each have one reflection-fixed path, while their ordinary H are 1 and 2049.

Three archive lenses: [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), [zero-loss flip census](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95), [order-two versus order-three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418). The [regular tournament one-defect repairs](https://github.com/eliottcassidy2000/each-problem/commit/967cb8391ab5a65723194a05308a388ede7a0268) preserve named root arcs but correct three contacts; here the single paired edge is invisible to the *fixed* path language. The result does not identify circular classes with arbitrary speed realizations, or prove LRC.

## Replay

```js
function gen(n){let d=Array(n).fill(0),rows=[];function rec(i){if(i===n){rows.push(d.slice());return}for(let k=0;k<n;k++){d[i]=k;let ok=true;for(let j=0;j<i;j++)if((i-j<=d[j])===(n-i+j<=k)){ok=false;break}if(ok)rec(i+1);}}rec(0);return rows;}
function run(n){let m=(n-1)/2,all=gen(n),classes=new Map;for(let d of all){let anti=[];for(let r=0;r<n;r++)if(d.every((v,i)=>v+d[(r-i+n)%n]===n-1))anti.push(r);if(!anti.length)continue;
 let key=Array.from({length:n},(_,i)=>d.slice(i).concat(d.slice(0,i)).map(x=>x.toString(16)).join("")).sort()[0];if(classes.has(key))continue;
 let root=(anti[0]*(m+1))%n,g=Array(n).fill(-1);for(let k=1;k<=m;k++){g[(root+k)%n]=g[(root-k+n)%n]=k-1;}
 function arc(i,j){return i!==j&&(j-i+n)%n<=d[i]}
 let dp=Array.from({length:1<<m},()=>Array(n).fill(0));for(let v=0;v<n;v++)if(v!==root)dp[1<<g[v]][v]=1;
 for(let s=1;s<(1<<m);s++)for(let v=0;v<n;v++)if(dp[s][v])for(let w=0;w<n;w++)if(w!==root&&!(s&(1<<g[w]))&&arc(v,w))dp[s|(1<<g[w])][w]+=dp[s][v];
 let fixed=dp[(1<<m)-1].reduce((a,b,v)=>a+(arc(v,root)?b:0),0),H=0;
 let dh=Array.from({length:1<<n},()=>new Int32Array(n));for(let v=0;v<n;v++)dh[1<<v][v]=1;for(let s=1;s<(1<<n);s++)for(let v=0;v<n;v++)if(dh[s][v])for(let w=0;w<n;w++)if(!(s&(1<<w))&&arc(v,w))dh[s|1<<w][w]+=dh[s][v];H=dh.at(-1).reduce((a,b)=>a+b,0);
 classes.set(key,{d,fixed,H,span:Math.max(...d)-Math.min(...d),anti:anti.length});
 }
 let values=[...classes.values()],hist={};for(let x of values)hist[x.fixed]=(hist[x.fixed]??0)+1;
 return {n,all:all.length,classes:classes.size,uniqueFixed:Object.keys(hist).length,hist,values};
}
const rr=[3,5,7,9,11,13].map(run);let c=0,partners=0;for(const R of rr){const n=R.n,m=(n-1)/2;const key=d=>Array.from({length:n},(_,i)=>d.slice(i).concat(d.slice(0,i)).map(x=>x.toString(16)).join("")).sort()[0],map=new Map(R.values.map(x=>[key(x.d),x]));for(const x of R.values){for(let a=0;a<n;a++)if(x.d.every((v,i)=>v+x.d[(a-i+n)%n]===n-1)){let root=a*(m+1)%n,d=x.d.slice(root).concat(x.d.slice(0,root)),I=[];for(let i=1;i<=m;i++)if([n-2*i,n-2*i-1].includes(d[i]))I.push(i);if(I.length!==1)throw Error("not unique");let i=I[0],j=n-i,s=d[i]===n-2*i?-1:1,old=d[i]**2+d[j]**2;d[i]+=s;d[j]-=s;let y=map.get(key(d));if(!y||x.fixed!==y.fixed||old===d[i]**2+d[j]**2||key(x.d)===key(d))throw Error("partner");c++;}partners++;}}console.log({checks:c,classes:partners,hist:rr.at(-1).hist});
```
