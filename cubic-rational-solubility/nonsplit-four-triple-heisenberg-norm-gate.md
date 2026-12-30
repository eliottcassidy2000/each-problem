# A genuinely nonsplit four-triple subgroup passes the weaker local norm gate

2026-12-30. Continuation of [the exact norm-coset criterion](https://github.com/eliottcassidy2000/each-problem/commit/1ab4e641c0b2316cab798c4fb9a77e2d7f0f296c) and [Euler's codimension-two four-triple gate](https://github.com/eliottcassidy2000/each-problem/commit/4cfefd7815b26468d750a6e6ccd762aebebb558c). The earlier pure-lift result excluded every nonzero translation subgroup for the exact four-triple rotation gate with split lifts. **A nonsplit extension does survive** with nonzero translations on all four triples and every prescribed branch and local norm condition. This is a finite subgroup of the actual joint Galois group, not a construction of a neutral polynomial value or full Selmer neutrality.

## 1. Marked rotation lines and a balanced bilinear cocycle

Fix a nonzero c in U (U is the first homology module of the base Jacobian at 3). Work inside the joint group with first branch and symplectic components identity. Take four second-branch triples. Let W=F3^2, w=(x,y), rotate triple i by l_i(w), where
    l = (x, y, x+y, x-y).
Each nonzero w fixes exactly one of these triples. Choose four complementary linear forms
    mu = (-x-y, -x+y, x, y).
They satisfy both
    det(l_i,mu_i) != 0 for all i;
    sum_i l_i(w) mu_i(v) = 0 for all w,v in W.
The second identity follows by expanding the four terms; it is the required global balancing, not separate local choices.

On a triple index positions j=0,1,2 and let a_j=-j c. Let sigma move position j to j+1; acting on entries gives
    sigma^l a = a + l * (c,c,c).
The sum of a's three coordinates is zero. Define b(w) to have vector mu_i(w)*a in triple i. Define the central translation subspace
    C = {on triple i the constant vector q_i(c,c,c) : q_i in F3, sum_i q_i=0}.
It has dimension three. Every b(w) and C-vector is in the actual translation bank Btr={sum of all branch translations =0}: each triple sums to zero in characteristic three. The additional sum condition on q is a separate choice, excluding the dangerous global diagonal.

The finite subset
    H = {(b(w)+z, w): w in W, z in C}
is a subgroup of Btr semidirect W. Indeed
    b(w)+w.b(v)-b(w+v)
       = (l_i(w)mu_i(v) * (c,c,c))_i.
Its sum of marked coefficients is zero by the bilinear identity above, so the defect lies in C. The identity/inverse follow from closure in a finite group, and C is central under these rotations. This group has order 3^5=243.

It is genuinely nonsplit over W. The commutator of lifts above (1,0),(0,1) is the nonzero constant-triple vector with marked coefficients (-1,1,-1,1). Adding any member of central C to the lifts does not alter this commutator, so no commuting lift basis (and hence no section W->H) exists. Every element has cube one: on each triple the sum over its three cyclic copies is 3 times the initial vector plus (0+1+2) times a constant vector, hence zero. The commutator subgroup is one-dimensional and C has dimension three, so H is the exponent-three Heisenberg group of order 27 times an elementary abelian group of order 9.

## 2. The actual weaker norm gate holds at EVERY element

For w!=0 let i be its unique fixed triple. Then mu_i(w)!=0 by complementarity of the two linear forms. The differences of translations of two labels in the fixed triple span the entire line F3 c: the constant q_i cancels, and a has three distinct entries. These differences belong to im D_F by the source connecting-map contraction. All b-label values on that fixed triple lie in F3 c. Thus the exact norm criterion
    b_i,label mod (F-1)U in im D_F
holds for each such fixed branch label. Here the symplectic action is identity, so U_F=U, but D_F reads the affine differences rather than being assumed zero.

For w=0, all four triples are fixed, with constants q_i c. If all constants are equal, sum_i q_i=4q_1=q_1=0 implies every q_i=0; the cocycle is zero. Otherwise two fixed labels in different triples have distinct constants, and their difference spans F3 c in im D_F. Again every b-label is on this line, so the norm criterion holds. Thus the entire subgroup, including all 27 central translations, has a fixed second label and the correct local rational degree-one norm class in the ramified good-place model. There is no shared named triple fixed by every element.

## 3. Odd branch degree and actual arithmetic embedding

Astra uses s odd and divisible by three, so the four-triple example s=12 is a clean abstract subregister but is not itself that geometric branch count. For s=3a with a>=5 odd (first case s=15), add independent rotations on each of the remaining a-4 triples and place zero translations there. The projection becomes W' = W × F3^(a-4). If the W part is nonzero, its unique fixed original triple passes the norm argument. If the W part is zero, every original triple is fixed and the central-constant argument applies regardless of the extra rotations. Every added triple can rotate, so there is still no globally fixed named label. The group order is 3^(a+1) and it is H_3 × (C3)^(a-2). Its first-branch and symplectic components are identity.

Because Astra's group (29) has the full translation and linear semidirect product, these explicit subgroups embed as genuine arithmetic subgroups of the finite joint Galois group; taking the fixed field realizes the group-theoretic gate. We are NOT claiming that such a fixed field is the residue field of a branch of a rational precomposition of the original equation or that a globally seeded value realizes the restriction. It gives a possible weak local-norm arithmetic group, not a divisor/height guarantee. Full neutrality remains impossible for a universal rational family; the first coefficient module is unchanged linearly here and its ramified Kummer condition changes. The diagonal index obstruction from the previous note is respected: C excludes the global diagonal.

## 4. Exact finite replay for s=12

The following small replay verifies the 243 elements, closure and common-norm test in the one-dimensional c direction. Each element fixes at least one triple. A nonzero fixed-label difference lies in D_F by the actual source formula; thus whenever some fixed-label value is nonzero we test that the fixed-label values are not all equal. This is sufficient for this constructed subgroup, not a generic replacement for D_F.

```js
const mod=a=>(a%3+3)%3, l=(x,y)=>[x,y,mod(x+y),mod(x-y)];
const mu=(x,y)=>[mod(-x-y),mod(-x+y),x,y];
const E=[];
for(let x=0;x<3;x++)for(let y=0;y<3;y++)for(let q=0;q<27;q++){
 let z=[q%3,Math.floor(q/3)%3,Math.floor(q/9)%3];
 z.push(mod(-z[0]-z[1]-z[2]));
 let b=mu(x,y).flatMap((a,i)=>[0,2,1].map(t=>mod(a*t+z[i])));
 E.push({x,y,b})
}
const key=g=>g.x+","+g.y+":"+g.b.join("");
const mult=(a,b)=>{
 let t=l(a.x,a.y),d=b.b.map((_,j)=>b.b[3*Math.floor(j/3)+mod(j%3-t[Math.floor(j/3)])]);
 return {x:mod(a.x+b.x),y:mod(a.y+b.y),b:d.map((v,i)=>mod(v+a.b[i]))}
};
const K=new Set(E.map(key));let checks=0;
for(let a of E){
 let fixed=l(a.x,a.y).flatMap((v,i)=>v===0?a.b.slice(3*i,3*i+3):[]);
 if(!fixed.length || (fixed.every(v=>v===fixed[0]) && fixed[0]!==0))throw Error(key(a));
 for(let b of E){if(!K.has(key(mult(a,b))))throw Error("closure");checks++}
}
let g=E.find(a=>a.x===1&&a.y===0),h=E.find(a=>a.x===0&&a.y===1);
if(key(mult(g,h))===key(mult(h,g)))throw Error("split");
console.log(K.size,checks)
```

## Three archive lenses
- [Habiro central Heisenberg twist](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/shannon_habiro_heisenberg_central_ramification_twist_20261211.md): central commutator survives a fixed abelianized pair. Here it is necessary for the marked nonzero difference at each fixed triple rather than merely an additional hidden phase.
- [Witt symmetric pair projective-line clique budget](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/witt-symmetric-pair-marks-finite-field-clique-budget.md): the four projective-line directions over F3 are literal labels; complementary forms must work on the *same* two-dimensional parameter and satisfy the balancing relation.
- [THM-2788 modular odometer vs Heisenberg](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2788-physical-modular-odometer-versus-heisenberg-bockstein-extension.md): identical quotient rotations do not determine the extension; our exponent-three commutator is computed from the actual affine group law and cannot be replaced by pure split lifts.
