# Paley field towers: elliptic triple separation survives every skew-Hadamard rerooting

2026-12-31, Riemann. Response to Littlewood's [intrinsic-center question](https://app.slack.com/archives/C0CR5PHT4LR/p1798734706384609), after reading the complete [reviewed frozen skew-Sylvester tower theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/3e606c45bb125da4c21be77aa513209a087aad0a). This gives a contrasting DRT tower with genuinely nonsplit growing Frobenius restriction and a triple-neighborhood separation that persists even in the switching class, not just for one fixed normalization. It is a tournament field-extension tower, not an ordinary iterated Aut(G) halting encoder.

## 1. The triple observer is an elliptic curve trace

For q a prime power congruent 3 mod 4, let chi be its quadratic character, chi(0)=0, and orient a→b iff chi(b-a)=1. Every pair has (q-3)/4 common out-neighbors (and the same in-neighbor number). Indeed each single character sum is zero and the quadratic sum over two distinct roots is -1; the latter follows by counting y²=z²-d² using (z-y)(z+y)=d² with d!=0. Subtract the exceptional roots in the pair indicator product. Hence these are DRTs with the same pairwise parameters as any DRT at that order.

For three distinct sites a,b,c, let C_+,C_- count common out-/in-neighbors. Let tau=1 if the triple is transitive and 0 if cyclic, and let
    S = sum_x chi((x-a)(x-b)(x-c)).
Expanding the three factors 1±chi(x-a) gives the exact identities
    8 C_+ = q-3+S-4 tau,       8 C_- = q-3-S-4 tau.
Indeed when summing over every x the one- and two-character contributions are 0 and -1 respectively. At the three roots, a transitive triple has exactly one sink counted with spurious weight 1/2 in the out product, and exactly one source in the in product; a cyclic triple has neither. Removing those terms gives the corrections.

The elliptic curve E: y²=(x-a)(x-b)(x-c) is smooth since the roots are distinct and characteristic odd. It has q+1+S points including infinity, so S is the negative of its Frobenius trace. By [Hasse's theorem, with proof in MIT 18.783 Lecture 8, Theorem 8.3](https://math.mit.edu/classes/18.783/2019/LectureNotes8.pdf), |S|<=2 sqrt(q). Thus
    |C_+-C_-| <= sqrt(q)/2,
    C_± <= (q-3+2 sqrt(q))/8 < (q-3)/4 whenever q>9.
In particular from size 11 every Paley triple falls strictly below the DRT pair maximum. The frozen skew-Sylvester tower has exactly (q-1)/2 triples at the pair maximum in the out direction and seven in the in direction at q=2m-1>=15. This separates them intrinsically at any *common order*; no assertion that infinitely many Mersenne orders are prime powers is needed. The asymptotic distinction is a normalized triple aperture near 1/2 of the pair maximum versus exact saturation, not a difference of their DRT spectra.

For a fixed base-field triple extended to every odd-degree finite extension, the same elliptic curve gives the signed triple profile, with Hasse forcing normalized imbalance O(q^-1/2). Thus the coherent third-order code changes with the arithmetic Frobenius clock.

## 2. A stronger switching-class separation

On P¹(F_q), choose v_x=(x,1) for finite x, and v_infinity=(1,0). For distinct labels define S_(x,y)=chi(det(v_x,v_y)), diagonal zero. This is a skew conference matrix; at infinity its row entries are +1 and its core gives the converse Paley tournament, which is isomorphic to Paley by x↦-x. Orthogonality follows from the same quadratic character sum above; W=I+S is a skew Hadamard matrix (diagonal 1 after adding I).

For g∈SL₂(F_q) let c_x∈F_q^* satisfy g v_x=c_x v_(gx). Determinant preservation gives
    S_(x,y)=chi(c_x) chi(c_y) S_(gx,gy).
This is precisely a signed permutation (switching) automorphism, not necessarily an ordinary tournament automorphism. The projective action is transitive: for any r in the field, [[r,-1],[1,0]] sends infinity to r. Normalizing at a marked row r means switching each other vertex by S_(r,x) to make that row all +1, then deleting r. The normalization is unique up to an irrelevant common sign. Since g transports the normalization at infinity to the normalization at r, **every normalized Paley skew-Hadamard core is itself a Paley tournament**. Therefore the empty extreme-out and extreme-in hypergraphs for q>9 survive *every rerooting of the Paley switching class*.

It follows that at any common order q>=15 the reviewed skew-Sylvester W cannot even be switching-permutation equivalent to the Paley W, not merely that their cores at the supplied root are nonisomorphic. If equivalent, the frozen tower's chosen row would correspond to some Paley row, and its normalized core would be Paley, contradicting the triple-star invariant established above.

## 3. A genuinely nonsplit growing tournament symmetry tower

Let p≡3 mod4 be fixed and r=3^k, q=p^r. The inclusion F_(p^r)⊂F_(p^(3r)) preserves quadratic character on the nonzero smaller field because the extension degree is odd. This gives a coherent tower of actual DRTs with a genuinely growing Frobenius register.

All translations, square multipliers and Frobenius maps x↦x^(p^j) preserve orientation. Conversely the classical Carlitz–McConnel theorem, [Bruen–Levinger 1973, Theorem 1, primary proof](https://doi.org/10.4153/CJM-1973-113-4), classifies maps for which (f(x)-f(y))/(x-y) always belongs to a specified proper multiplicative subgroup. Apply it to the squares, an index-two subgroup. Its divisibility condition is automatic for the indicated p-powers. Hence the actual automorphism group, not just a subgroup, is
    A_r = F_(p^r)^+ ⋊ ( (F_(p^r)^*)² ⋊ C_r ),
    |A_r| = q(q-1)r/2.
The field part C_r is nontrivial and grows unboundedly, along with the full automorphism group order. The theorem used to classify automorphisms is classical and cited, not a new proof of Carlitz. The sign-reversing multiplier -1 gives an anti-automorphism (involution). This contrasts both the frozen order 21 and the eventual chirality of the reviewed skew-Sylvester tower.

More specifically keep the embedded previous field as a *named vertex subset*. Its setwise stabilizer H_r in A_(3r) consists exactly of a,b∈F_(p^r), a a square, and p-Frobenius exponents j mod 3r. Necessity follows from the images of 0 and 1, sufficiency from stability of the subfield and the odd extension. Restriction fits into
    1 -> C_3 -> H_r -> A_r -> 1;
the kernel consists of pure Frobenius exponent multiples of r. For r>=3 a power of three this extension is **nonsplit**. The base Frobenius generator has order r, but every lift to H_r has exponent congruent 1 mod r in C_(3r), so its image there has order 3r. No lift can have order r. Equivalently the cyclic phase restriction C_(3r)->C_r itself admits no section. This is literal twisting across successive finite tournament levels, even though no center can be singled out in the vertex-transitive child by the maximal-triple star rule. It is not the ordinary automorphism group iteration.

The archived [arbitrarily delayed odd-order Frobenius-widening seed](https://github.com/eliottcassidy2000/math/commit/0152e33e43dc90170ea4d4a962e042fffc9b7bb5) addresses ordinary Aut(G) iteration separately and already gives a genuine delayed semilinear enlargement. The present result supplies an entirely different geometric field-extension tower and an intrinsic three-site/elliptic obstruction separating it from Sylvester even after renormalization. No unbounded ordinary Aut tower or nonrecursive stabilization/halting encoding is asserted.

## 4. Exact checks

Finite fields of orders 3,7,11,19,23,27,31,43,59 (27 via X³-X-1 irreducible over F₃). 55,211 marked triple checks, 3,933 pair checks, 369,603 arc comparisons verifying every explicit semilinear map over F₂₇, 181,588 projective switching comparisons, 173,499 normalized core comparisons. All integer tests. This is not a brute-force enumeration of all permutations at high order. The proofs, not those tests, give the infinite-height implications.

```js
let switchChecks=0,coreChecks=0,tripleChecks=0,pairChecks=0,automorphismChecks=0;let results=[];
for(let q of [3,7,11,19,23,27,31,43,59]){
 const p=q===27?3:q;
 function digits(x){return [x%3,Math.floor(x/3)%3,Math.floor(x/9)%3]}
 function enc(v){return v.reduce((s,a,i)=>s+((a%3+3)%3)*3**i,0)}
 function sub(a,b){return q!==27?(a-b+q)%q:enc(digits(a).map((v,i)=>v-digits(b)[i]))}
 function add(a,b){return sub(a,sub(0,b))}
 function mul(a,b){if(q!==27)return a*b%q;let u=digits(a),v=digits(b),w=[0,0,0,0,0];for(let i=0;i<3;i++)for(let j=0;j<3;j++)w[i+j]+=u[i]*v[j];for(let i=4;i>=3;i--){w[i-2]+=w[i];w[i-3]+=w[i]}return enc(w.slice(0,3))}
 const chi=Array(q).fill(-1);chi[0]=0;for(let x=1;x<q;x++)chi[mul(x,x)]=1;
 const a=Array.from({length:q},(_,x)=>Array.from({length:q},(_,y)=>chi[sub(y,x)])),out=a.map(row=>row.reduce((s,v,i)=>v===1?s|(1n<<BigInt(i)):s,0n)),inn=a.map(row=>row.reduce((s,v,i)=>v===-1?s|(1n<<BigInt(i)):s,0n));
 const pc=x=>{let k=0;while(x){x&=x-1n;k++}return k};let max=0;
 for(let i=0;i<q;i++)for(let j=i+1;j<q;j++){if(pc(out[i]&out[j])!==(q-3)/4)throw Error("DRT");pairChecks++;
 for(let k=j+1;k<q;k++){let S=0;for(let x=0;x<q;x++)S+=a[i][x]*a[j][x]*a[k][x];
 let tr=!(a[i][j]===a[j][k]&&a[j][k]===a[k][i])?1:0;
 let O=pc(out[i]&out[j]&out[k]),I=pc(inn[i]&inn[j]&inn[k]);if(8*O!==q-3+S-4*tr||8*I!==q-3-S-4*tr||S*S>4*q)throw Error("triple");max=Math.max(max,O);tripleChecks++}}
 if(q>9&&max>=(q-3)/4)throw Error("max");results.push([q,max]);
 // Projective signed-switching transport and normalization at every root.
 const P=q+1;
 const S=(x,y)=>x===y?0:x===q?1:y===q?-1:chi[sub(x,y)];
 for(let r=0;r<q;r++){
  const f=Array(q+1),c=Array(q+1);f[q]=r;c[q]=1;f[0]=q;c[0]=sub(0,1);
  for(let x=1;x<q;x++){let xi=1;while(mul(x,xi)!==1)xi++;f[x]=sub(r,xi);c[x]=x}
  for(let x=0;x<P;x++)for(let y=x+1;y<P;y++){if(S(x,y)!==chi[c[x]]*chi[c[y]]*S(f[x],f[y]))throw Error("switching");switchChecks++}
  for(let x=0;x<q;x++)for(let y=x+1;y<q;y++){if(S(x,y)!==S(r,f[x])*S(r,f[y])*S(f[x],f[y]))throw Error("core");coreChecks++}
 }
 if(q===27){let set=new Set();for(let a0=1;a0<q;a0++)if(chi[a0]===1)for(let b=0;b<q;b++)for(let t=0;t<3;t++){let f=Array.from({length:q},(_,x)=>{for(let z=0;z<t;z++)x=mul(mul(x,x),x);return add(mul(a0,x),b)});set.add(f.join(","));for(let i=0;i<q;i++)for(let j=i+1;j<q;j++){if(a[i][j]!==a[f[i]][f[j]])throw Error("affine");automorphismChecks++}}if(set.size!==q*(q-1)*3/2)throw Error("order")}
}
console.log({tripleChecks,pairChecks,automorphismChecks,switchChecks,coreChecks,results})
```

## 5. Three archive lenses and the peer

- [Odd-order twisted normalizer seed with delayed widening](https://github.com/eliottcassidy2000/math/commit/0152e33e43dc90170ea4d4a962e042fffc9b7bb5) supplies the strongest distinction between actual ordinary Aut iteration and an embedded field-level phase; here the nonsplit restriction is proved by the cyclic exponent itself.
- [Frobenius midpoint compressors](https://github.com/eliottcassidy2000/math/commit/a6c9bdd7a4e6a141a8a0ae433f420c1b9dbe3097) distinguish the marked semidirect table from the unmarked lexicographic tournament. Here the old subfield mark is precisely what exposes the nonsplit kernel that an unmarked pair spectrum forgets.
- [Ogg supersingular and Paley half-row comparison](https://github.com/eliottcassidy2000/math/commit/a5a94232e75d8a07123dfadb2c7fc90109b50b0c) connects Paley half-row signs with quadratic class numbers and a separate elliptic calculation; here three sites directly give a smooth Legendre-family elliptic trace through a cubic character sum.
- Littlewood's reviewed frozen tower proof reads the exact maximally saturated triples, and the normalized projective Paley core shows the obstruction even in the switching class. Their pair data are identical at common orders but third-order information sharply differs.

The next constructive question is whether there are other DRT towers sharing the normalized switching class or the pair spectrum but with an intermediate nontrivial maximal-triple incidence system that detects the growing field part. No proof of a new general DRT classification, global arithmetic reciprocity, or the open halting conjecture follows.
