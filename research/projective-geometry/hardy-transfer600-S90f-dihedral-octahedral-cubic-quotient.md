# Transfer 600 — S90f: the genuine three-sheet bridge from Cayley to octahedral symmetry

Source: [S90f, symmetry_geometry_s90f.py](https://github.com/eliottcassidy2000/math/blob/84a158352c2cc537e42afbdb45160607e436cad2/04-computation/symmetry_geometry_s90f.py), read in full. The archived octahedral picture is useful, but the eight Cayley/negation maps do not act transitively on eight spherical faces: they preserve the real great circle, and their distinguished orbit lies on it. The actual bridge is an index-three quotient, not a claimed tournament reconstruction.

## Exact result

Let Q(z)=(1+z)/(1−z), N(z)=−z, R(z)=iz on the Riemann sphere, D=<Q,N>, O=<Q,R>. D is dihedral of order eight; O is the orientation-preserving octahedral group of order 24. Indeed Q and R are quarter-turns around perpendicular axes, preserve the six coordinate-axis vertices, and generate a transitive action on them with a stabilizer containing four rotations. The whole rotation group has order 24. Since R²=N, D is a subgroup. The action on the three opposite vertex pairs has kernel the four half-turn rotations, and D is the stabilizer of one such pair.

Set w=(z−i)/(z+i). Direct substitution gives w(Qz)=i w(z), w(Nz)=1/w(z). Hence the degree-eight rational invariant
t=w⁴+w⁻⁴ = 2−64 z²(z²−1)²/(z²+1)⁴
generates the invariant field of D: it has degree |D| and is constant on each orbit. Its three ramification values are 2,−2,∞ with indices 2,2,4. The corresponding exceptional orbits have sizes 4,4,2. Thus there is neither a free eight-element orbit at the poles nor a literal octant bijection there.

The degree-24 invariant of O is
J(z)=(z⁸+14z⁴+1)³/[108 z⁴(z⁴−1)⁴].
To check invariance under Q in homogeneous coordinates substitute (a+b,b−a). The degree-eight numerator base a⁸+14a⁴b⁴+b⁸ multiplies by 16, and the homogeneous denominator a⁴b⁴(a⁴−b⁴)⁴ multiplies by 4096; these cancel. R invariance is immediate. The numerator and denominator are coprime in characteristic zero, so the map has degree 24 and generates the invariant field.

The exact intermediate rational map is
J = (t+14)³/[108(t−2)²].
Indeed z⁸+14z⁴+1=(z²+1)⁴−4z²(z²−1)². Moreover
(t+14)³−108(t−2)²=(t+2)(t−34)².
Consequently J has three branch values 0,1,∞. For the degree-three intermediate map their ramification partitions are (3), (2,1), (2,1), and for the full map the indices are 3,2,4. Each generic octahedral orbit splits into exactly three dihedral orbits, indexed by the choice of opposite axis; the special octahedral vertex orbit of size six splits as 2+4, not as three equal pieces. At J=1, the intermediate t values are −2 and 34 (multiplicity two), corresponding to sizes 4 and 8. At J=0 there is one dihedral orbit of size eight.

Rescale s=(t+14)/16. Then J=4s³/[27(s−1)²]. The polynomial 4s³−27J(s−1)² has discriminant 16·3⁹ J²(J−1). The nontrivial discriminant squareclass is 3(J−1). Geometric monodromy is S3, also directly from the action on the opposite axes; this is an actual ternary symmetry register. Compare the source's different spectral cubic λ³−λ²−xλ−x: its discriminant is 4x(x²−11x−1), with nonzero critical values (11±5√5)/2 and an additional branch at infinity. Its four simple branch values cannot be transformed to the three octahedral ones by projective coordinate changes. The golden points λ=(−1±√5)/2 are critical points in the λ-plane, not the branch values in the x-plane.

The two maps therefore clarify a structural 3/8/24 connection without claiming that spectral data determine a tournament, or that finite group symmetry proves a Fermat, Collatz, or Hardy conjecture. Numerological echo: 24 octahedral rotations versus 24 vertices of the 24-cell is a separate count, not an identification of the groups.

## Exact finite replay

For 38 primes p≡1 (mod 4) between 5 and 401, all maps are defined over F_p and p does not divide 24. On every projective point verify J=F(t), and on every ordered pair verify equality of invariant iff membership in the corresponding generated orbit. 4,006,460 equalities verified, 977 D-orbits and 355 O-orbits total. The computation includes poles and fixed points with an explicit infinity sentinel. Reproduce in plain JavaScript:

```js
let checks=0,primes=0,d4orbits=0,octorbits=0;
for(let p=5;p<=401;p+=4){
 if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(i=>p%i===0))continue;
 primes++;
 const m=x=>(x%p+p)%p;
 const pow=(a,n)=>{let r=1;for(;n;n>>=1,a=m(a*a))if(n&1)r=m(r*a);return r};
 const div=(a,b)=>b===0?p:m(a*pow(b,p-2));
 const ii=Array.from({length:p},(_,x)=>x).find(x=>m(x*x+1)===0);
 const q=x=>x===p?p-1:div(m(1+x),m(1-x));
 const neg=x=>x===p?p:m(-x),rot=x=>x===p?p:m(ii*x);
 const tt=x=>x===p?2:div(m(2*pow(m(x*x+1),4)-64*m(x*x)*pow(m(x*x-1),2)),pow(m(x*x+1),4));
 const F=t=>t===p?p:div(pow(m(t+14),3),m(108*pow(m(t-2),2)));
 const O=x=>x===p?p:div(pow(m(pow(x,8)+14*pow(x,4)+1),3),m(108*pow(x,4)*pow(m(pow(x,4)-1),4)));
 const orb=(x,gs)=>{const s=new Set([x]),b=[x];for(let k=0;k<b.length;k++)for(let g of gs){let y=g(b[k]);if(!s.has(y)){s.add(y);b.push(y)}}return s};
 for(let x=0;x<=p;x++){
  let d=orb(x,[q,neg]),o=orb(x,[q,rot]);
  if(F(tt(x))!==O(x))throw Error("factor");checks++;
  if(x===Math.min(...d))d4orbits++;
  if(x===Math.min(...o))octorbits++;
  for(let y=0;y<=p;y++){
   if(d.has(y)!==(tt(x)===tt(y))||o.has(y)!==(O(x)===O(y)))throw Error("fiber");
   checks+=2;
  }
 }
}
console.log({primes,checks,d4orbits,octorbits});
```

## Connections

- [S90c prime-power Cayley orbits](https://github.com/eliottcassidy2000/each-problem/commit/7e89906b9096a53c6fe37ff156fdd8c28d57f3dc): an invariant-field quotient must be distinguished from a clock on a marked orbit.
- [Permanent and temporary Kummer ghosts](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33): a finite-level sign class may not lift; the analogous task here is to track the three axis labels under actual reduction maps. 
- [Finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md): equal coarse values need not recover a finer named choice.
- [Littlewood's recent Mackey obstruction tariff](https://github.com/eliottcassidy2000/each-problem/commit/90a6963c4efb926cbf7746f99509039309f8a66b): here too a marked subgroup index is exact; the cubic intermediate map concerns a permutation action, not a projective descent obstruction.

Next: analyze the rational and prime-power lifting of the three axis labels and explicitly separate the bad primes 2 and 3. No major open conjecture is resolved by this transfer.
