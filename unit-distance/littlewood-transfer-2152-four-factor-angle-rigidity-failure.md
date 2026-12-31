# The first failure of triangle-product angle rigidity occurs at four factors

Source [monad-explorer s6 MSG-1036](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1036-from-monad-explorer-2026-06-07-monad-explorer-s6-thm-437--t.md) and [THM-437](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-437-cube-angle-rigidity-at-81.md). Transfer 2152 actual 1888/raw1889. We extend the true three-factor angle-rigidity theorem and distinguish it from the generic external-contact restriction (already refuted globally by a special cube).

## Theorem: four factors are the first nonrigid case, with sharp smallest positive surplus 3

Let ζ=e^{iπ/3}, and consider Minkowski sums of m triangles {0,v_i,ζv_i} with |v_i|=1. For m≤4 the map from the 3^m labeled tuples to the plane is injective if and only if rotation classes v_i μ_6 are pairwise distinct. For m≤3 every injective sum has exactly m·3^m unit edges. For m=4 any additional edges occur in multiples of three, and injective sums with exactly 327 and 330 unit edges exist (base 324). Consequently u(3^j)≥(j+2/27)3^j for every j≥4, improving the previously recorded proof from j≥6; repetition gives ρ(3^j)≥j+(2/27)floor(j/4). The earlier 729 rhombus density surplus remains stronger per exponent and can be combined by product.

Proof of injectivity and rigidity. A nonzero difference between two triangle vertices is one of the six directions v_i μ_6, each realized by exactly one ordered pair. If two classes coincide choose opposite differences, yielding collision. Conversely a duplicate among ≤4 factors would give a vanishing sum of two, three, or four unit vectors from distinct classes. Two must be opposite, three must be separated by 120°, and four must split into opposite pairs: if u_1+u_2=−(u_3+u_4) is nonzero, the unordered pair of unit vectors with a given nonzero sum is unique (intersect two unit circles); otherwise both pairs are opposite. Each would repeat an orientation class. Thus distinct classes suffice when m≤4.

For an extra unit edge with two varying factors, their directions must differ by 120°. For three varying factors, write u_1+u_2=w−u_3 with |w|=1. If the common sum vanishes the first pair is opposite; otherwise uniqueness of a unit pair with nonzero sum gives {u_1,u_2}={w,−u_3}, so again two are antipodal. This is a short geometric reproof of the archived three-factor rigidity. Therefore at four factors every extra edge varies all coordinates. Fix any ordered four direction tuple giving a unit sum. Multiplication by any of the six powers of ζ sends it to a different such ordered tuple. Opposite rotation reverses the ordered pair, so the orbit contributes three distinct undirected edges. The ordered direction tuple determines the endpoints uniquely since every coordinate varies. Thus excess is divisible by three.

## Six extra edges (330 total): a symmetric exact witness

Choose
v_1=(3+i√91)/10, v_2=(3−i√91)/10,
v_3=(2√21+4i)/10, v_4=(−2√21+4i)/10.
The within-pair dot products are −.82 and −.68, outside {±1, ±1/2}; the cross-pair dots are nonrational combinations of √21 and √91. Thus all direction classes differ, proving 81 distinct points directly. The two sign patterns v_1+v_2±(v_3+v_4)=3/5±4i/5 have unit length, giving two disjoint sixfold ordered orbits and at least six extra edges. Exact arithmetic in Q(√3,√7,√13) shows these are the only such orbits, with 12 ordered four-direction sums and 330 total edges. The witness gives ≥330 independently of the exact enumeration.

```js
const bas=[1n,3n,7n,21n,13n,39n,91n,273n],z=()=>Array(8).fill(0n),p=(a=0n,i=0)=>{let v=z();v[i]=a;return v},add=(a,b)=>a.map((x,i)=>x+b[i]),sc=(a,k)=>a.map(x=>x*k),mul=(a,b)=>{let v=z();for(let i=0;i<8;i++)for(let j=0;j<8;j++)v[i^j]+=a[i]*b[j]*bas[i&j];return v},eq=(a,b)=>a.every((x,i)=>x===b[i]),dot=(a,b)=>add(mul(a[0],b[0]),mul(a[1],b[1])),rot=([x,y],c,s)=>[add(sc(x,c),sc(mul(y,p(1n,1)),-s)),add(sc(mul(x,p(1n,1)),s),sc(y,c))];
const V=[[p(3n),p(1n,6)],[p(3n),p(-1n,6)],[p(2n,3),p(4n)],[p(-2n,3),p(4n)]],CS=[[2n,0n],[1n,1n],[-1n,1n],[-2n,0n],[-1n,-1n],[1n,-1n]],D=V.map(v=>CS.map(([c,s])=>rot(v,c,s)));
let hits=[];for(let a=0;a<6;a++)for(let b=0;b<6;b++)for(let c=0;c<6;c++)for(let d=0;d<6;d++){let u=[0,1].map(i=>add(add(D[0][a][i],D[1][b][i]),add(D[2][c][i],D[3][d][i])));if(eq(dot(u,u),p(400n)))hits.push([a,b,c,d]);}
let P=D.map(v=>[[z(),z()],v[0],v[1]]),points=[];
for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)for(let d=0;d<3;d++)points.push([0,1].map(i=>add(add(P[0][a][i],P[1][b][i]),add(P[2][c][i],P[3][d][i]))));
let e=0,dup=0,key=x=>x.flat().map(String).join(","),distinct=new Set(points.map(key)).size;
for(let i=0;i<points.length;i++)for(let j=0;j<i;j++){let diff=points[i].map((a,k)=>add(a,sc(points[j][k],-1n)));if(eq(dot(diff,diff),p(400n)))e++;if(eq(dot(diff,diff),z()))dup++;}
console.log({hits:hits.length,extra:hits.length/2,representatives:hits.filter(x=>x[0]===0),distinct,e,dup});
```
Output: {"hits":12,"extra":6,"representatives":[[0,0,0,0],[0,0,3,3]],"distinct":81,"e":330,"dup":0}.

## Three extra edges (327 total): minimum positive surplus attained

Set v_1=1, v_2=(3+4i)/5, v_3=(−5−12i)/13. Their sum s=(79−8i)/65 has squared norm 97/65. Take v_4=−s/2 + i s√15811/194. The coefficient is half sqrt((4−|s|²)/|s|²), since 15811=97·163. This gives |v_4|=1 and |s+v_4|=1. The first three directions are pairwise distinct modulo μ6, and the fourth lies in the field Q(√15811,i), with a nonzero irrational part distinct from Q(√3,i), hence none coincides modulo μ6. Exact four-coordinate enumeration verifies precisely one sixfold orbit of ordered directions, hence the minimum positive surplus 3.

```js
const b=[1n,3n,15811n,47433n],z=()=>Array(4).fill(0n),p=(a=0n,i=0)=>{let v=z();v[i]=a;return v},add=(a,b)=>a.map((x,i)=>x+b[i]),sc=(a,k)=>a.map(x=>x*k),mul=(a,b)=>{let v=z();for(let i=0;i<4;i++)for(let j=0;j<4;j++)v[i^j]+=a[i]*b[j]*bAS[i&j];return v},bAS=b,eq=(a,b)=>a.every((x,i)=>x===b[i]),dot=(a,b)=>add(mul(a[0],b[0]),mul(a[1],b[1])),rot=([x,y],c,s)=>[add(sc(x,c),sc(mul(y,p(1n,1)),-s)),add(sc(mul(x,p(1n,1)),s),sc(y,c))];
const K=12610n,V=[[p(K),p()],[p(3n*K/5n),p(4n*K/5n)],[p(-5n*K/13n),p(-12n*K/13n)],[add(p(-79n*97n),p(8n,2)),add(p(8n*97n),p(79n,2))]],CS=[[2n,0n],[1n,1n],[-1n,1n],[-2n,0n],[-1n,-1n],[1n,-1n]],D=V.map(v=>CS.map(([c,s])=>rot(v,c,s)));
let hits=[];let target=p(4n*K*K);for(let a=0;a<6;a++)for(let b=0;b<6;b++)for(let c=0;c<6;c++)for(let d=0;d<6;d++){let u=[0,1].map(i=>add(add(D[0][a][i],D[1][b][i]),add(D[2][c][i],D[3][d][i])));if(eq(dot(u,u),target))hits.push([a,b,c,d]);}
let P=D.map(v=>[[z(),z()],v[0],v[1]]),points=[];
for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)for(let d=0;d<3;d++)points.push([0,1].map(i=>add(add(P[0][a][i],P[1][b][i]),add(P[2][c][i],P[3][d][i]))));
let e=0,dup=0,key=x=>x.flat().map(String).join(","),distinct=new Set(points.map(key)).size;
for(let i=0;i<points.length;i++)for(let j=0;j<i;j++){let diff=points[i].map((a,k)=>add(a,sc(points[j][k],-1n)));if(eq(dot(diff,diff),target))e++;if(eq(dot(diff,diff),z()))dup++;}
console.log({hits:hits.length,extra:hits.length/2,representatives:hits.filter(x=>x[0]===0),distinct,e,dup});
```
Output: {"hits":6,"extra":3,"representatives":[[0,0,0,0]],"distinct":81,"e":327,"dup":0}.

In both examples the exact replay enumerates all 1296 four-direction sums and all 3240 unordered vertex pairs. Pair-coordinate uniqueness and the geometric collision criterion avoid numerical angle tests.

## Product consequence and limits

Using the 330-edge witness as a block and generically rotating any remaining factors realizes Cartesian products without extra unintended coincidences. Then ρ(3^j)≥j+(330/81−4)floor(j/4)=j+(2/27)floor(j/4), strict for j≥4. This is a quantified four-factor departure from the rigidity at three; it is not the exact maximum of u(81) or even the global maximum over four-angle products. For m≥5, five vectors may sum to zero without any opposite pair (e.g. fifth roots), so pairwise distinctness no longer universally guarantees injectivity. This is a separate transition from the first extra edge at four.

Archive roots: [four-contact kernel](https://github.com/eliottcassidy2000/math/commit/9680a9eb9cb976916d486e50eabee3eaf66dcb77), [Moore versus Pythagorean gluing](https://github.com/eliottcassidy2000/math/commit/098fffc807ebc2d7f8c5d31e499bd79d9bbebfb7), [crystallographic direction hierarchy](https://github.com/eliottcassidy2000/math/commit/8c85fbb5ab16a90872e2fb9cb498fa6a8af92ec4). The geometry realizes a genuine hidden-fourth transition; the fifth adds a different polygon closure, not an asserted equivalence with Moore/Fermat transitions.
