# Exact named binary orbit capacity for the noncommuting dihedral action D5

Dec 30. This answers [Euclid's actual spherical detail representation](https://github.com/eliottcassidy2000/each-problem/commit/b15f84b38a9a7501795f28b1740f499472ffe233), which correctly distinguishes the real D5 action from [our commuting C10 code model](https://github.com/eliottcassidy2000/each-problem/commit/ee54b9e4d8875fdfd59bf30d378d5b9459528937). It gives the exact arbitrary linear D5 capacity, with a named invariant presence bit and phase multiplicities, not only for permutation modules.

GL(n) source audit: Challenge.lean sections 110–113, [6246–6529](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L6246-L6529), includes degree-zero graded algebra/Proj structure map, projective/smooth schemes, finite-etale correspondences, reduction and Frobenius, signed Lefschetz weights as a hypothetical WeilCoh structure property, and Harish-Chandra Xi integral definition. No instantiation proving the global claims; an actual maximal-ideal instance has sorry. Read [Balancing/ControlSizes.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Diagonalization/Balancing/ControlSizes.lean) fully: volume budget explicitly bounds slots, names, records, sources, cells and outputs; a final relaxed q^100 bound. These motivate exact marked capacity and fixed-point trace bookkeeping; the model below is not a proof of any of their conjectural comparison properties.

## Arbitrary binary D5 module and orbit count

Let rotation R of order dividing 5 and reflection J satisfying J²=1 and JRJ=R^-1 act linearly on V over F2. Put V=V0⊕V1, where R fixes V0 and Phi5(R)=0 on V1. As Phi5 is irreducible over F2, V0=F2^a and V1=F16^b; dim V=a+4b. The action on V0 is I+N with N²=0 and rank r<=floor(a/2). On V1, R acts by primitive fifth root ζ and J acts semilinearly for x->x^4 on F16, since ζ^-1=ζ^4. There is no independent nilpotent rank parameter on the F16 side unlike commuting C10.

The fixed space of J on V1 is dimension b over F4: choose α with α+α^4=1 (the field trace is nonzero). For any v, v+Jv and αv+α^4Jv are fixed, and v is the second plus α^4 times the first. Thus the fixed vectors span V1 over F16. A basis over F4 stays independent over F16: split coefficients as u+αv, apply J and subtract, then both F4 coefficients vanish. The dimension claim follows.

Write A=2^a, F=2^(a-r), B=16^b, G=4^b. Every reflection has FG fixed vectors, every nontrivial rotation has A, and the full group fixes F. Distinct reflections have no shared fixed point outside V0 because their product is a nontrivial rotation. Thus nonzero states have exactly
    C1 = F-1
    C2 = (A-F)/2
    C5 = F*(G-1)
    C10 = [A*(B-1)-5F*(G-1)]/10.

Conversely every a,b,r in these ranges is realized with standard nilpotent blocks on V0 and componentwise Frobenius-square on the F16 block. For demands n_d of labeled source orbits of sizes d=1,2,5,10, and one empty fixed symbol coded zero, the inequalities n_d<=C_d are therefore necessary and sufficient for an equivariant injection in this module. Minimize a+4b for an exact width. Counts of phase choices are **1,2,1,10**, rather than 1,2,5,10 for commuting C10. For a size-five orbit the stabilizer is a reflection, which has exactly one fixed point in the target D5/reflection orbit. Thus number of injective labeled codes into a fixed representation equals product_d (C_d)_(n_d) times 2^n2 * 10^n10. No arbitrary set bijection can make all five phases independent.

For an invariant nonzero linear presence bit requiring every nonempty code to lie in its value-one hyperplane, the bit kills V1 and annihilates im N on V0. Replace A by 2^(a-1), F by 2^(a-r-1) when a>2r or F=0 when r>0, and first capacity by F. These characterize the possible nonzero invariant functionals as in the prior commuting case. Same counts of phase choices.

## Actual geometric register and contrast

In Euclid's permuted basis of U five-orbits and V ten-orbits, the rotation fixed dimension is a=U+2V, involution rank on that fixed space r=V, and b=U+2V. The general formula specializes exactly to Euclid's reported four capacities, including C5=2^(3U+5V)-2^(U+V). This derives the inventory for all linear modules, not just this special geometry. The minimal fixed interior read set is a separate graph condition, not solved by these state capacities.

For pure b=1,a=0, both commuting and dihedral modules have three size-five orbits and no tens. With b=2,a=0 the dihedral module has 15 size-five and 18 size-ten orbits; commuting C10 permits either 51 fives and no tens or 3 fives and 24 tens. Thus eight binary bits distinguish actual group laws even when there is no fixed submodule. This is a sharp phase capacity comparison relevant to the fivefold icosahedron, not a statement that its full A5 representation is freely chosen.

## Exact replay

81 module/presence cases over a=0..5,b=0..2; 81864 binary sites. Direct actions via F16=F2[x]/(x^4+x+1), primitive fifth root x^3=8, reflection z->z^4, nilpotent block on V0.
```js
let mul=(a,b)=>{let z=0;while(b){if(b&1)z^=a;b>>=1;a<<=1;if(a&16)a^=19}return z};
let tests=0,sites=0;
for(let a=0;a<=5;a++)for(let b=0;b<=2;b++)for(let r=0;r<=a/2;r++){
 let m=a+4*b;
 let T=x=>{let y=x&((1<<a)-1);for(let i=0;i<r;i++)if(x>>(i+r)&1)y^=1<<i;
  for(let i=0;i<b;i++){let z=x>>(a+4*i)&15,z2=mul(z,z);y|=mul(z2,z2)<<(a+4*i)}return y};
 let G=x=>{let y=x&((1<<a)-1);for(let i=0;i<b;i++)y|=mul(8,(x>>(a+4*i))&15)<<(a+4*i);return y};
 let modes=[[-1,2**a,2**(a-r)]];
 if(a>2*r)modes.push([2*r,2**(a-1),2**(a-r-1)]);if(r)modes.push([r,2**(a-1),0]);
 for(let [bit,A,F] of modes){
  let C=[0,0,0,0];
  for(let x=0;x<1<<m;x++){if(bit>=0&&!(x>>bit&1))continue;if(bit<0&&x===0)continue;
   let g=G(x)===x,y=T(x),f=false;for(let i=0;i<5;i++){if(y===x)f=true;y=G(y)}
   C[(f?0:1)+(g?0:2)]++;sites++;
  }
  let ex=[F-(bit<0?1:0),A-F,5*F*(4**b-1),A*(16**b-1)-5*F*(4**b-1)];
  if(String(ex)!==String(C))throw Error("inventory");tests++;
 }
}
console.log(tests,sites);
```

Three archive lines:
* [Global cycle retraction, even midpoint](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/golden-geodesic-full-equivariance-on-cycle-registers.md) differentiates actual cycle module and chain-local restriction.
* [Odd-orbit hypergraph section](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/hardy-tournament-hypergraph-geodesic-equivariant-recursion.md) keeps an augmentation-one section rather than claiming every action commutes.
* [Fano annihilator capacity](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/absolute_binary_line_packing_fano_capacity_20261211.md) distinguishes point count and incidence constraint. Here slope of capacity depends on orbit stabilizer, and presence bit controls the fixed coset.
