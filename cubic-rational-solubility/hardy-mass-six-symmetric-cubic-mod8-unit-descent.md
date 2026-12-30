# Exact mass-six symmetric-cubic exclusion via a mod-eight unit descent

30 December 2026. The [mass-six separable weighted pure-cube screen](https://github.com/eliottcassidy2000/each-problem/commit/48951e5b7115fbd434fad985d31c25c8d1bedf76) left 2+x³+y³−x−y without a bounded witness. This note proves it genuinely has NO rational affine zero, without a rank-table or BSD assumption.

Write s=x+y, d=x−y. For a putative affine zero, s cannot vanish (the original constant would remain 2), and
    3s d²=−s³+4s−8.
Set X=1−6/s, Y=−9d/s. Direct substitution gives E:Y²=X³−3X−25. This is a rational affine point since s is nonzero. Conversely X≠1 gives s=6/(1−X), d=−sY/9, x=(s+d)/2,y=(s−d)/2. The equation at X=1 is negative, so no real point there.

## Native cubic-field arithmetic

Let θ satisfy θ³+θ²−1=0, a monic irreducible cubic of squarefree discriminant −23 and signature (1,1). Hence O_K=Z[θ], class number 1 by Minkowski bound (4/π)(3!/3³)√23<2. θ is a norm-one unit. Put α=1+3θ, so α³−3α−25=0. This polynomial is irreducible; Z[α] has index 27 (basis transformation 1,α,α² has determinant 27). At the only prime dividing that index, p=3, the defining θ polynomial is irreducible modulo3, hence 3 is inert.

For any finite point (X,Y), write X=a/b²,Y=c/b³ with coprime a,b and b>0 by the usual negative-valuation argument for a monic integral Weierstrass equation. Then N(a−αb²)=c². At any prime p≠3 dividing this element, p∤b and the residue of α equals a/b². Since p does not divide [O_K:Z[α]], that residue identifies exactly one degree-one prime above p (Dedekind factorization, including the ramified case). Its valuation is even by the square norm. At p=3 the sole prime is inert of residue degree3, so its valuation is again even. PID then gives a−αb²=ε z², with ε a positive-norm unit and z integral.

Dirichlet's rank-one unit theorem implies norm-one units modulo squares form a group of order two. θ represents the nontrivial class because θ is not a square mod4. The following fixed mod8 test eliminates its occurrence for X−α.

## Exact residue certificate

Enumerate all triples (u,v,w) mod8 and form z=u+vθ+wθ². Reduce z² and θz² using θ³=1−θ². Enumerate all (a,b) mod8 with at least one odd and form the target triples (a−b²,−3b²,0). The set of these targets has empty intersection with θ times squares modulo8. At modulus4 the intersection is precisely {(0,1,0)}, so the one extra bit is essential for this test. The check simultaneously shows θ itself is not a square mod4.

Example standalone integer replay:
```js
function mul(a,b,m) {
 let c=[0,0,0,0,0];
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)c[i+j]+=a[i]*b[j];
 // theta^3 = 1-theta^2
 for(let i=4;i>=3;i--){c[i-3]+=c[i];c[i-1]-=c[i]}
 return c.slice(0,3).map(x=>(x%m+m)%m);
}
for(let m of [4,8]){
 let S=new Set(),T=new Set();
 for(let u=0;u<m;u++)for(let v=0;v<m;v++)for(let w=0;w<m;w++){
  let z=[u,v,w],zz=mul(z,z,m);S.add(zz.join());T.add(mul(zz,[0,1,0],m).join());
 }
 if(S.has("0,1,0"))throw Error("theta square");
 let C=new Set();
 for(let a=0;a<m;a++)for(let b=0;b<m;b++)if(a%2||b%2)
 C.add([(a-b*b%m+m)%m,(-3*b*b%m+m)%m,0].join());
 let J=[...C].filter(v=>T.has(v));
 if(m===4&&J.join(";")!=="0,1,0"||m===8&&J.length)throw Error("bad intersection");
 console.log(m,J);
}
```

It follows that ε is a square, so X−α is a square in K for every rational point. The elementary doubling argument of [Hardy's two earlier cubic-field descents](https://github.com/eliottcassidy2000/each-problem/commit/539d1cbb552be9b6af84b5308294336c1df6d235) applies unchanged: choose conjugate square roots r_i with product −Y, set s_1=Σr_i,s_2=Σr_i r_j,s_3=∏r_i, then Q=(X+s_2,s_3−s_1s_2) satisfies 2Q=P. Mordell–Weil finite generation therefore gives rank zero. Direct good-prime counts #E(F_5)=2 and #E(F_13)=19 force trivial torsion: reduction injects prime-to-p torsion at each prime, and the two counts are coprime with neither admitting the other's residual prime-primary possibility. Thus E(Q)={O} and the original cubic has NO affine rational zero.

This closes one actual unresolved mass-six form without relying on the database. The sum-of-two-cubes form 4+x³+y³=0 matches the mass-five short Jacobian Y²=X³−108 and can reuse the rank-zero/torsion certificate from the integrated proof; the two weighted 1,2 pure-head residuals remain genuinely open in this small bank. No general height conjecture resolution.

Three archive lenses: [native field squares](https://github.com/eliottcassidy2000/each-problem/commit/539d1cbb552be9b6af84b5308294336c1df6d235) now need an extra modulus bit because α generates a nonmaximal order; [marked Newton precision](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd) keeps the denominator/field step; [root-score Jordan splitting](https://github.com/eliottcassidy2000/each-problem/commit/3632c0af979146764c9b732fceefab07f758dcaf) likewise distinguishes the integral structure from a characteristic-two shadow.
