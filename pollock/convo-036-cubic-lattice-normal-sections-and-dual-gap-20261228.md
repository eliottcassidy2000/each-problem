# Cubic lattice sections: exact parity chain and only square/triangular directions

Conversation chunk 36 (12267–12606) read in full: D3 ⊂ Z³ ⊂ D3*, Voronoi rhombic dodecahedron/cube/truncated octahedron, A2 and square sections, honeycomb antipodal twist and Platonic curvature. The square/triangle correspondence has a sharp converse and a cyclic defect in every rational plane.

## 1. All rational normal sections of D_n

For n≥3 let D_n={x∈Z^n:sum x_i even}, M=D_n*=Z^n+Z(1/2,...,1/2). Given primitive integral normal a, Q=||a||² and H=a^⊥, put L0=D_n∩H, L1=Z^n∩H, L2=M∩H. Define I=[L1:L0], J=[L2:L1].

I=1 iff every a_i is odd, otherwise 2. Indeed the parity functional on Z^n∩H vanishes exactly when the sum functional mod2 is the same as a mod2. Every mod2 vector orthogonal to a lifts into H: take any lift and subtract 2 times a vector with prescribed integer a-dot product, possible by primitivity. J=2 iff Σa_i is even, otherwise 1, because a half-all-ones translate intersects H iff an integer vector has dot product −Σa_i/2.

If I=J=2, L2/L0 has order four and is cyclic for odd n, Klein for even n. A half-integral representative doubles to an all-odd integral vector, whose coordinate sum parity is n mod2. If IJ≤2 the quotient is of course cyclic. At n=3 the three cases are:
- one odd coordinate: (I,J)=(2,1), section quotient C2;
- two odd coordinates: (2,2), section quotient C4;
- three odd coordinates: (1,1), trivial section quotient.

The covolume of L1 in H is √Q: choose integer basis of L1 and extend by one integer vector with dot product 1, whose normal height is 1/√Q. Thus covolumes of L0,L1,L2 are I√Q,√Q,√Q/J respectively.

## 2. Section versus projection: exact cyclic gluing defect

The dual of L0 in H is the orthogonal projection pi_H(M). This follows by extending a primitive basis of D_n∩H to a basis of D_n, and extending every integral linear functional from that basis to the whole lattice. But the *section* L2 is generally smaller. The quotient has the exact normal-coordinate presentation

L0*/L2 ≅ a·M / a·(M∩R a).

Indeed projection has kernel M∩R a, and the additional subgroup M∩H is exactly the zero normal register. Since a is primitive, a·M is Z if Σa_i even, (1/2)Z otherwise. Intersection M∩R a is Z a unless all a_i odd, in which case it is (1/2)Z a. The latter follows because a primitive vector has Bezout combination 1, so a multiple lying in (1/2)Z^n has half-integral scalar; a nonintegral scalar works only if all coordinates odd.

Consequently **L0*/L2 is cyclic of order IQ/J**. This works in every n≥3, not just 3. In 3D the three parity cases give orders 2Q,Q,Q. The coordinate square section has cyclic gap 2; the (1,1,1) triangular section has cyclic gap 3 even though its three physical lattice sections coincide. So duality and intersection cannot be silently interchanged.

## 3. Sharp square/triangular converse in dimension three

For ANY of the three cubic lattices D3,Z³,D3*, a planar lattice section through the origin is similar to a square lattice iff its primitive normal has Q=1 (coordinate direction); similar to a triangular lattice iff Q=3 (body diagonal).

Only rational planes can have rank-two lattice sections, so take primitive a as above. Scale each selected section by 2 to get integral vectors. For a basis u,v of this scaled rank-two lattice, the cross product is ±c a with c a power of two: c=4I for D3, 4 for Z³, 4/J for D3*. This follows from the computed covolume and direction, and all are integral powers of two.

If square, ||u||²=||v||²=T and u·v=0. Then c²Q=T². For any odd prime dividing T, the two columns are isotropic and mutually orthogonal in the nondegenerate space F_p³. Their span cannot be two-dimensional: a two-dimensional totally isotropic subspace would be contained in its one-dimensional orthogonal complement. Therefore they are dependent modulo p, so p divides every coordinate of u×v. This contradicts primitivity of a and c a power of two. Thus T is a power of two, Q is a square power of two. A primitive integer vector in three dimensions cannot have Q divisible by 4, since sums of three square residues vanish mod4 only when all three are even. Hence Q=1.

If triangular, choose equal-length basis making 60 degrees: T is even and u·v=T/2. Then c²Q=3(T/2)². The same odd-prime argument now applies to primes dividing T/2, so T/2 is a power of two. Hence Q=3 times an even power of 2, with negative exponent impossible by integrality. Primitivity forces Q=3. Conversely Q=1 gives square coordinate sections in all three lattices; Q=3 gives A2 section in all three, by signed coordinate permutation of x+y+z=0 with basis (1,−1,0),(0,1,−1). Their Delaunay/Voronoi descriptions yield triangular/hexagonal tilings. There are no other undistorted rational plane directions.

## Archive and limits

[Solid chirality and tournament towers](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/heraclitus-solid-3-to-5-chirality-and-tournament-towers.md) gives the original global order-four quotient and actual FCC/BCC centers. [Marked cube/ternary/Platonic local chart](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/cube_marked_ternary_platonic_local_20261209/README.md) separates dual face/vertex reads; [FCC/BCC Pollock norm chart](https://github.com/eliottcassidy2000/math/blob/40e08a9baea089e9130489f0d047c499b7e96015/research/gauss-pollock-fcc-bcc-tetrahedral-window.md) is the actual norm geometry. Peer [primitive square-sum mod4/mod8 obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798455704972579) is another nested parity quotient where the second register changes the physical conclusion. Next: compute the discriminant quadratic form and classify which primitive sections retain a prescribed marked interval of shell points. This is not a Pollock, Moore57 or Hadwiger–Nelson proof.

## Exact finite replay

For 1,730 primitive normals with each coordinate between −6 and 6, 10,380 section/shape tests. For each lattice and shape, compute required squared length from the covolume; enumerate that exact integral length shell, check normal and lattice membership, then an orthogonal/60-degree pair. The accepted pairs automatically span by determinant. {"normalCount":1730,"checked":10380,"hist":{"FCC,triangular,3":8,"SC,triangular,3":8,"BCC,triangular,3":8,"FCC,square,1":6,"SC,square,1":6,"BCC,square,1":6}}.

```js
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),mod=x=>(x%2+2)%2;
let checked=0,accepted=[],normalCount=0;
for(let a=-6;a<=6;a++)for(let b=-6;b<=6;b++)for(let c=-6;c<=6;c++){
 if(gcd(gcd(a,b),c)!==1)continue;normalCount++;let Q=a*a+b*b+c*c,allOdd=[a,b,c].every(x=>mod(x)===1),sumEven=mod(a+b+c)===0,I=allOdd?1:2,J=sumEven?2:1;
 const lattices=[{name:"FCC",scale:4*I,ok:(x,y,z)=>![x,y,z].some(mod)&&mod((x+y+z)/2)===0},{name:"SC",scale:4,ok:(x,y,z)=>![x,y,z].some(mod)},{name:"BCC",scale:4/J,ok:(x,y,z)=>mod(x)===mod(y)&&mod(y)===mod(z)}];
 for(let {name,scale,ok} of lattices)for(let type of ["square","triangular"]){let t=Math.sqrt(scale*scale*Q*(type==="square"?1:4/3)),actual=false;if(Number.isInteger(t)&&(type==="square"||t%2===0)){let v=[],B=Math.sqrt(t);for(let x=-Math.floor(B);x<=B;x++)for(let y=-Math.floor(B);y<=B;y++)for(let z=-Math.floor(B);z<=B;z++)if(x*x+y*y+z*z===t&&a*x+b*y+c*z===0&&ok(x,y,z))v.push([x,y,z]);actual=v.some(u=>v.some(w=>u.reduce((s,x,i)=>s+x*w[i],0)===(type==="square"?0:t/2)));}
 let expected=type==="square"?Q===1:Q===3;if(actual!==expected)throw Error(JSON.stringify({a,b,c,name,type,t,actual,expected}));checked++;if(actual)accepted.push([name,type,Q]);}
}
let hist={};for(let a of accepted){let k=a.join(",");hist[k]=(hist[k]||0)+1;}return {normalCount,checked,hist};
```
