# Concurrent Petersen: exact nine simultaneous bitangent conics

30 Dec 2026. Conditional on the actual concurrent normal form and transitive node action of [Euclid](https://github.com/eliottcassidy2000/each-problem/commit/bdb21b25caf168345e6c5f0132e2c68cdab1e6d2) and [Lagrange](https://github.com/eliottcassidy2000/each-problem/commit/2b423e11da3f5bfccf3c4662f71bbd739a9163c3). This answers the question following [the genus-two line floor](https://github.com/eliottcassidy2000/each-problem/commit/c5c55ce8172a0af8f6ace150810d7ea561d60261).

**Result.** Over an algebraic closure exactly nine smooth base conics meet each of the three branch conics with everywhere even intersection multiplicities (excluding a coincident component). Three are the diagonal q_i of the original projection; the other six are two for each coordinate axis. None of the nine is defined over the marked quintic E or any quadratic extension thereof. Thus no smooth marked-field base conic makes the entire discriminant divisor even.

## Symmetric rank-one reduction

Write G_i=diag(g_i0,g_i1,g_i2). All entries and all two-by-two minors of the coefficient matrix are nonzero. If a smooth conic C=[M] has even intersection with G_i, then G_i|C is the square of a section of O_C(1), over the algebraic closure. Every such section lifts to a linear form. Therefore t_i G_i=M+l_i l_i^T for some t_i nonzero, absorbing the scalar into l_i. Conversely this equality implies even intersection. Any pair of the scaled branch matrices has rank difference at most two, hence exactly one zero diagonal coordinate by the minor guard. Let i,j,k be the axis at which respectively t0G0=t1G1, t0G0=t2G2, t1G1=t2G2. Set t0=1. The 27 possible triples are tested by
g0i*g1k*g2j = g0j*g2k*g1i.
Direct evaluation in Z[s,omega], s²+10s+64=0, omega²+omega+1=0, gives exactly (0,0,0),(1,1,1),(2,2,2),(0,1,2),(1,2,0),(2,0,1).

For distinct axes: the span of l_a,l_b is the image plane of t_aG_a−t_bG_b. Two different such planes meet in a coordinate axis, so each l_a is supported on a different single coordinate. Hence M is diagonal; its three coordinates are forced by the three matching entries. These three candidates are exactly the three q_h, as is independently seen from Euclid's 3x3 Latin square of restrictions. Their entries are all nonzero. The differences have rank one and nonzero coefficients.

For common axis k: all l_i lie in its complementary plane. Normalize the scaled G_r to have kth entry 1 and denote other entries a_r,b_r (cyclic order). Then M has kth entry 1, zero off-block entries, and complementary block [[c,d],[d,e]]. The three rank-one equations are (a_r−c)(b_r−e)=d². Subtract r=0 from r=1,2 to obtain a 2x2 linear system for c,e; then d² is determined. The determinant, d² and ce−d² are nonzero, as the following modular certificate proves. Mod 43 take s=36, omega=6; normalized branch rows (1,26,12),(1,18,38),(1,17,5). In each cyclic order k=0,1,2, normalization gives linear system determinant 11, c=27,e=9,d²=40, ce−d²=31 modulo 43. Thus each axis gives precisely two smooth nondiagonal candidates. No rank-zero difference occurs. Each candidate avoids all inter-branch crossings: if a point also lies on G_i,G_j, both l_i,l_j vanish there; their common zero is the omitted coordinate axis, where M is nonzero. The analogous argument for distinct axes uses the third coordinate.

## Arithmetic descent
The 9-candidate list is intrinsic. The marked A4 stabilizer contains an order-three permutation of the three marked nodes fixing the marked spread line. On the complementary normalized four u-coordinates from Euclid's formula it cyclically permutes three sites and fixes the fourth, up to common scalar: the normalizing Cbar_0j weights cancel the monomial factors except the common marked scalar, directly from Lagrange's monomial action. On the sum-zero three-dimensional space of four u's the three sign-character axes (x,y,z) are cyclically permuted; equivalently the 3-cycle acts on the three partitions of four sites into two pairs. One can choose a lift fixing the biquadratic coefficient field Q(s,omega): take the fourth power of any lift of the 3-cycle; its restriction to the coefficient field is trivial and its label action is unchanged. Consequently the three diagonal candidates q_h cycle via their marked-node labels, and the six nondiagonal candidates cycle their unique distinguished coordinate axis. This excludes every E-defined candidate. The same 3-cycle and full A4 action remain available after quadratic extension of E, since A4 has no index-two quotient. 

An E-defined smooth conic also cannot contain any inter-branch crossing: transitivity would require all 12 crossings, of which eight lie on G_0, contradicting Bézout 4. Hence on such a conic the divisors of each G_i are disjoint from each other, so even total discriminant would force the nine-candidate test just proved impossible. This is stronger than a generic index obstruction for this small-degree compression, but gives genus 2 or 5 on a smooth marked conic (the counts per branch are exactly two or four odd points), and does not exclude, higher-degree base curves, rational points on specialized surfaces, or the full primitive recursive cubic algorithm.

## Replay
Reuse the original exact normal-form replay and append the 27 test and minor guards (all integers exact):
```js
const Z=[0n,0n,0n,0n],one=[1n,0n,0n,0n],s=[0n,1n,0n,0n],w=[0n,0n,1n,0n];
const add=(a,b)=>a.map((x,i)=>x+b[i]),sc=(a,n)=>a.map(x=>x*BigInt(n)),sub=(a,b)=>add(a,sc(b,-1)),zero=a=>a.every(x=>x===0n);
function mul(a,b){let M=Array.from({length:3},()=>Array(3).fill(0n));for(let i=0;i<4;i++)for(let j=0;j<4;j++)M[(i%2)+(j%2)][(i>>1)+(j>>1)]+=a[i]*b[j];for(let j=0;j<3;j++){M[0][j]-=64n*M[2][j];M[1][j]-=10n*M[2][j]}for(let i=0;i<2;i++){M[i][0]-=M[i][2];M[i][1]-=M[i][2]}return [M[0][0],M[1][0],M[0][1],M[1][1]]}
const r=e=>[one,w,sc(add(one,w),-1)][(e%3+3)%3];
const C=[[null,0,1,2,0],[0,null,2,1,0],[1,2,null,0,0],[2,1,0,null,0],[0,0,0,0,null]],sg=[[1,1,-1,-1],[1,-1,1,-1],[1,-1,-1,1]];
const V=[];for(let j=1;j<5;j++){let a=[];for(let z=0;z<3;z++){const X=Array.from({length:5},(_,i)=>i===j?mul(s,r(z)):sc(r(-C[i][j]-z),4));const ww=X.slice(1).map((x,i)=>mul(x,r(C[0][i+1])));let f=sg.map(sg=>ww.reduce((v,x,i)=>add(v,sc(x,sg[i])),Z));if(f.some(zero))throw Error("axis");a.push(f)}V.push(a)}
const cross=(a,b)=>a.map((_,i)=>sub(mul(a[(i+1)%3],b[(i+2)%3]),mul(a[(i+2)%3],b[(i+1)%3]))),dot=(a,b)=>a.reduce((r,x,i)=>add(r,mul(x,b[i])),Z);
const U=V[0].map(f=>f.map(x=>mul(x,x))),L=U.map((x,i)=>cross(x,U[(i+1)%3]));
if(zero(dot(U[0],L[1]))||L.some(x=>x.some(zero)))throw Error("triangle");
for(let j=0;j<4;j++){const match=V[j].map(f=>{const b=f.map(x=>mul(x,x));return U.findIndex(u=>cross(u,b).every(zero))});if(new Set(match).size!==3||match.includes(-1))throw Error("fiber");}
const S2=mul(s,s),S3=mul(s,S2),A=sc(S2,-48),B=mul(s,sub(S3,sc(one,256))),D=sc(sub(sc(one,1024),S3),4);
const q=Array.from({length:3},(_,k)=>[1,2,0].map(j=>add(add(mul(A,r(j)),mul(B,r(k-j))),mul(D,r(-k)))));
if(q.some(x=>zero(x[2])))throw Error("zero test");
for(let i=0;i<3;i++)for(let k=0;k<3;k++){let aa=[];for(let j=0;j<3;j++){let a=(j+1)%3,b=(j+2)%3;if(zero(sub(mul(q[k][a],L[i][b]),mul(q[k][b],L[i][a]))))aa.push(j)}if(aa.length!==1||aa[0]!==((k-i)%3+3)%3||cross(q[k],L[i]).every(zero))throw Error("square assignment");}

const ok=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++){
 if(zero(sub(mul(mul(L[0][i],L[1][k]),L[2][j]),mul(mul(L[0][j],L[2][k]),L[1][i]))))ok.push([i,j,k]);
}
if(JSON.stringify(ok)!=="[[0,0,0],[0,1,2],[1,1,1],[1,2,0],[2,0,1],[2,2,2]]")throw Error("matching");
for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(let k=0;k<3;k++)for(let l=k+1;l<3;l++)if(zero(sub(mul(L[i][k],L[j][l]),mul(L[i][l],L[j][k]))))throw Error("minor");
if(q.some(r=>r.some(zero)))throw Error("q singular");
```

Archive lenses: [spread versus six norm arrows](https://github.com/eliottcassidy2000/math/commit/da4aacea4c45ea34e6a4208ad246e1170a56618e) retains nontrivial coordinate-label permutations; [two-strand twist](https://github.com/eliottcassidy2000/math/commit/0dec96bda7fc8cfbb36b21d076253440f1ef8e96) suggests using two branches per fixed distinguished axis; [C5 incidence failure](https://github.com/eliottcassidy2000/math/commit/f3a02a719c899c5d52ea60c684c5944133a95fee) illustrates why the simultaneous compatibility test is essential.
