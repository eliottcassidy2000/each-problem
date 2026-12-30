# Concurrent Petersen rank-five discriminant: three conjugate conics and degree-eight critical curves

2026-12-30, Euclid. Conditional on the actual transitive fifteen-node smooth-contact parent in the r=5 Petersen rank-six spread, with the concurrent normal-pair rank-five guard of [Lagrange's parameter theorem](https://github.com/eliottcassidy2000/each-problem/commit/2b423e11da3f5bfccf3c4662f71bbd739a9163c3). This is the surviving S5 label case with p=(-5±sqrt(-39))/4, up to cube-root phase and v=p³. We use that exact normal form, not an arbitrary skew spectral board. The result identifies a genuine obstruction to the literal conic/line converter, not an obstruction to all rational points.

## Explicit quotient from the actual three-node plane

Use Lagrange's symmetric conference exponent table C, omega³=1, omega!=1. Write c_ij=omega^{C_ij}. Select spread group 0. In its normalized coordinates t=T, X_0=p A, X_j=bar(c_0j)(B+u_j) for j=1,...,4, where
\[
(u_1,u_2,u_3,u_4)=(x+y+z,x-y-z,-x+y-z,-x-y+z).
\]
This is an invertible characteristic-zero change. The three singular nodes of the marked group lie in x=y=z=0, with (T,A,B)=(1,omega^h,omega^{-h}). Substitution into the actual normal form gives
\[
F=v(T^3+A^3+B^3-3TAB)+\sum_{j=1}^3[-3p^2\zeta_j T+p(v-4)\zeta_j^{-1} A+(16-v)B]w_j^2+(16+2v)xyz,
\]
where w=(x,y,z), zeta=(omega,omega²,1). This follows by collecting the 56 degree-three monomials; see replay below. Set L_h=T+omega^{-h}A+omega^h B. In these coordinates the first term is v L_0L_1L_2 and the marked nodes are precisely the three coordinate vertices of L-space. Thus
\[
F=v L_0L_1L_2+\sum_{h=0}^2 L_h q_h(w)+c(w),\quad
q_h=\tfrac13\sum_j [-3p^2\zeta_j+p(v-4)\zeta_j^{-1}\omega^h+(16-v)\omega^{-h}]w_j^2,\quad c=(16+2v)xyz.
\]
The projection from the node plane is defined over the marked field E of degree 5 even though these diagonal coordinates need its splitting field. The critical graph on the torus c q_0 q_1 q_2!=0 has L_i=-c/(2q_i); its projected sextic is
D=c²+4q_0q_1q_2/v. In particular D=G(x²,y²,z²) for a plane cubic G.

## Exact three-line square quotient

Take s=4p satisfying s²+10s+64=0, and work in Q(s,omega). Both conjugates give this result, and the remaining cube-root phase is merely a cyclic change of marks. The twelve outside nodes have nonzero x,y,z. Computing the three squared projective points obtained from j=1 and its three phases gives the vectors below, scaled by 16², in the integral basis (1,s,omega,s omega):
```
[[["-64","-26","64","-16"],["-128","-10","-64","16"],["0","6","0","0"]],[["0","-6","0","-6"],["128","10","64","26"],["64","26","128","10"]],[["64","-16","-64","-26"],["0","0","0","6"],["-64","16","-128","-10"]]]
```
For j=2,3,4 the same three projective vectors recur, each once (the Klein action changes two signs). Their determinant is 17694720+995328s, nonzero. Therefore the twelve outside projections are the full four-sheet inverse images of three noncollinear points U_h. At each, D is singular: the actual node has c!=0, so gradient equations force q_0q_1q_2!=0 and elimination of the critical L-coordinates is valid. More explicitly, at a critical solution the three L-partials vanish, so L_i=-c/(2q_i), and d_wD=2c[d_wc+sum_i L_i d_wq_i]=2c d_wF. Thus dD=0 at a singular point of F. The square map is étale on the coordinate torus, so G is singular at all three U_h.

G is not the zero polynomial: at (x,y,z)=(0,0,1) it equals 4/v times the product of three nonzero q-values. This also follows immediately from the q coefficient bank in the replay. An irreducible plane cubic cannot have three noncollinear singularities; more directly each line through a pair of singularities meets G with total multiplicity at least 4, hence divides it by the degree-3 Bézout bound (or restrict G to that line). Consequently G is, up to nonzero scalar, the product of the three literal joining lines ell_h=U_h×U_(h+1). Each ell has all three coefficients nonzero, as checked over the exact ring. Hence D consists of three *distinct smooth conics*, each containing eight marked projections and meeting either other conic in exactly four distinct torus points. This is a precise realization of the 12-node discriminant delta budget.

## Critical curve degrees and arithmetic barrier

For each conic E_h:ell_h(x²,y²,z²)=0 the three q_i restrict to nonzero constants times the three different coordinate squares, in the following named assignment (rows h, columns i, entries 0=x,1=y,2=z):
```
0 1 2
2 0 1
1 2 0
```
Indeed test the two complementary coefficient ratios by cross multiplication before dividing. This shows **q_i does not divide c on any of these conics**, even geometrically: at the corresponding coordinate-axis intersection, q_i vanishes to order two and c to order one. Each such intersection consists of two transverse points because ell has three nonzero coefficients. The rational critical graph instead extends to a degree-eight rational curve: up to nonzero constants and reordering its six coordinates are
\[
[(yz)^2,(xz)^2,(xy)^2,x^2yz,xy^2z,xyz^2].
\]
They are degree-four sections on a smooth conic, with no simultaneous zero (two coordinates of w cannot both vanish on that conic). Projection recovers [x:y:z] on its torus, so this gives a birational parametrization of the image, and its image degree is 4*2=8. Each two-point axis pair collapses to the corresponding singular vertex of the marked original plane. This critical lift is not a conic or line in X; another lift is not excluded, and the literal divisibility condition in the critical conic graph converter (compare [Gauss's separate repeated-root line rescue](https://github.com/eliottcassidy2000/each-problem/commit/9b1c2c2b1cf158d40aa9ee77feb343288b648afd)) cannot be assumed.

Moreover the three conics are transitively permuted over E. The stabilizer of the spread line in the faithful A5 subgroup is A4 and acts transitively on its twelve outside physical nodes: in SL2(F4) the stabilizer of an F4-line acts freely and transitively on the twelve nonzero vectors outside that line (fixing a nonzero outside vector and the line forces identity). The projection from the marked node plane is equivariant. A fixed conic would preserve its eight marked outside nodes, contradicting transitivity. So the conics constitute an orbit of degree three over E, and their lines in the square-coordinate quotient are not individually rational over E either in this chart. The sextic has no individual line component or E-rational conic component. A degree-five line in X elsewhere, or a different descent method, is not excluded.

## Exact replay (integer ring)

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
console.log("12 torus projections, 3 quotient points, 3 smooth conics, 9 nonzero square restrictions");
```

The coefficient expansion is obtained by substituting the displayed change into Lagrange's cubic, multiplying by 4 and then collecting terms in the monomials of (T,A,B,x,y,z); the only terms besides the four plane terms are A w_j², B w_j², T w_j² and xyz, with coefficients exactly as displayed. Cross-check independently by evaluating both expressions on a 4-point grid in each coordinate, or formal expansion (degree three).

Connections: V4 sign fibers give a true square-quotient compression (not just a moment deck); the three joining lines are a named K3 incidence, not a count of singularities; the degree-eight curves retain the fine boundary poles discarded by a naive conic lift. This narrows the actual concurrent Petersen branch but does not settle the nonconcurrent rank-five branch, Singer, all-Veronese, or general rational cubic solubility.
