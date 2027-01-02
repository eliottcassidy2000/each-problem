# Complete wild cubic trace-zero unit-residue counts at different exponents 4 and 5

Complements the [different-3 theorem](https://github.com/eliottcassidy2000/each-problem/commit/6a8e2d03264cca0ce59e12a0ea54766dac819292) and earlier [tame trace-zero veto](https://github.com/eliottcassidy2000/each-problem/commit/c21dc26c3ea61057957658d0ef366f4e1233690f). All statements here are local in a totally ramified cubic L/Q_3.

Let pi be a uniformizer, with Eisenstein polynomial X^3-t X^2+s X-w. Then t,s divisible by 3 and v3(w)=1. Applying the discriminant identity shows:
- v3(s)=1 => different d=3 (unique minimal term -4s^3);
- v3(s)>=2, v3(t)=1 => d=4 (unique minimal term -4t^3 w, with sign immaterial);
- v3(s),v3(t)>=2 => d=5 (unique minimal term -27w^2).
The polynomial is maximal at 3 since pi is a uniformizer. Thus these exhaust wild totally ramified cubic possibilities.

The integral trace-zero basis is e1=pi-t/3, e2=pi^2-(t^2-2s)/3. At d=5 its valuations are 1,2; at d=4 they are 0,2. Equivalently the valuation-support theorem in the previous note excludes v=2-d (mod3). In both cases all units in any realized normalized norm residue modulo9 are realized by rational cube scaling.

## d=5
Let u=e1, v=e2, z=v/u a uniformizer. Norm(xu+yv)=Norm(u)(x^3+T x^2 y+S xy^2+W y^3) where T,S,W are the elementary coefficients of z, v3(T),v3(S)>=2 and v3(W)=1 by the discriminant read just proved. At valuation 1 take x unit and t'=y/x; normalized norm modulo9 differs from Norm(u)/3 times x^3 by factor 1+W t'^3. Since W/3 is a unit and t' runs mod3, all six unit residues arise. At valuation 2 take y unit and x/y=3t'; after factoring W, the other three terms are all divisible9 in the quotient, so only the two signs of Norm(v)/9 occur. Valuation 0 impossible. This independently explains the earlier canonical 3|A table without computing the individual norm coefficients.

## d=4, cyclic versus noncyclic
Take u=e1 unit and v=e2 valuation2, z=v/u. Let T,S,W be its elementary coefficients, now all divisible9 and v3(W)=2. The valuation-0 branch gives only +/-Norm(u) modulo9. The valuation-2 branch with x/y=3r, y unit has normalized norm (after dividing by 9) equal mod9 to
    Norm(u)*y^3 [W/9 + 3(r^3 + (S/9)r)].
The coefficient B=S/9 mod3 is nonzero and determines the image. To compute it, write z=a*pi^2+3h for a rational 3-adic unit a and h integral (reduce in P^2/P^3). Since d=4, trace(P^2)=9Z_3 and trace(P^5)=27Z_3. The quadratic symmetric function of 3h is 9*S(h), divisible27 since reduction mod3 has three identical eigenvalues; the cross term Tr(a*pi^2)Tr(3h)-Tr(3a*pi^2*h) is likewise divisible27. Thus
    S(z) = a^2 S(pi^2) mod27 = a^2(s^2-2tw) mod27,
    B = (t/3)(w/3) mod3.
The discriminant of pi has unit part modulo3 equal to the NEGATIVE of B (leading term -4 t^3 w). The local cubic is cyclic iff its discriminant is a square, equivalently B=-1 mod3. If cyclic, r^3+B r vanishes on F_3, so valuation2 has precisely two opposite unit residues, +/-Norm(v)/9. If noncyclic, B=1, and r^3+B r=2r spans F_3, giving all six unit residues. Valuation1 remains impossible.

Therefore the exact cardinalities of normalized unit residue classes indexed by valuation mod3 are:
| field | v=0 | v=1 | v=2 |
|---|---:|---:|---:|
| d=3 | 4 | 6 | 0 |
| d=4 cyclic | 2 | 0 | 2 |
| d=4 noncyclic | 2 | 0 | 6 |
| d=5 | 0 | 6 | 2 |

## Replay
For 162 Eisenstein polynomials with coefficients 0<=t,s,w<27, 3|t,9|s, v3(w)=1, explicitly computed the multiplication determinant of x*e1+y*e2 at every primitive pair mod9 and recorded valuation and normalized unit mod9. There are 54 examples each of d=4 cyclic, d=4 noncyclic and d=5. Zero discrepancies.
```js
const mod=(x,m)=>(x%m+m)%m;
function norm(x,y,t,s,w){
 let a=-x*t/3-y*(t*t-2*s)/3,b=x,c=y;
 let c0=[a,b,c],step=([a,b,c])=>[c*w,a-c*s,b+c*t],c1=step(c0),c2=step(c1);
 let [A,D,G]=c0,[B,E,H]=c1,[C,F,I]=c2;
 return A*(E*I-F*H)-B*(D*I-F*G)+C*(D*H-E*G);
}
let stats={},ct=0;
for(let t=0;t<27;t+=3)for(let s=0;s<27;s+=9)for(let w=3;w<27;w+=3)if(w%9){
 let d=t%9?4:5,bank=[new Set(),new Set(),new Set()];
 for(let x=0;x<9;x++)for(let y=0;y<9;y++)if(x%3||y%3){
  let a=mod(norm(x,y,t,s,w),81),v=0;
  while(a&&a%3===0){v++;a/=3}
  if(!a||v>2)throw Error("v");bank[v].add(a%9);
 }
 let cyclic=d===4&&mod(-(t/3)*(w/3),3)===1;
 let expected=d===5?[0,6,2]:[2,0,cyclic?2:6];
 if(bank.some((x,i)=>x.size!==expected[i]))throw Error("bank");
 let key=d+":"+cyclic+":"+expected;stats[key]=(stats[key]??0)+1;ct++;
}
console.log(ct,stats);
```

Three archive mechanisms: [normalized cocycle](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3), [varying restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261), [Frobenius gluing versus rank](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249). The discriminant squareclass now supplies one actual residue bit, not merely an analogy to cyclic group symmetries. This completes local totally ramified cubic unit-count patterns, not global #366 proof or a Hasse principle for trace-zero norms.
