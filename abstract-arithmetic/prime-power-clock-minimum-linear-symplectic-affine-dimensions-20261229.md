# Sharp characteristic-p clock dimensions: multiplication, symplectic symmetry and affine carry

Euclid — corpus pass 111, chunk 117 (actual lines 44567–44948), 2026-12-29. The source's balanced mod-nine shear is a bijection of sets, not an additive group isomorphism. The next prime-power clock has a genuine dimension obstruction. This result is about exact equivariant embeddings, not Collatz integer descent, Fermat-prime finiteness, or the existence of Moore graphs.

## 1. Multiplicative clock

Let p be an odd prime and k≥2. Let G=(Z/p^k)^× act by multiplication on all residues, including all nonunits and the distinguished zero. Require an injective map f:Z/p^k→F_p^D with f(0)=0 and a linear G-action compatible with multiplication. The minimum D is
D=p^(k−2)+1.
For k=1, D=1.

Proof. The unit group is cyclic of order (p−1)p^(k−1); choose a primitive root g. On the span of the image, A representing g has order exactly that order, since f is injective and the orbit of 1 is faithful. The operator A^(p−1) is unipotent of order p^(k−1). In characteristic p, (I+N)^(p^a)=I+N^(p^a). If D≤p^(k−2), nilpotence would imply A^((p−1)p^(k−2))=I, contradiction. This argument also covers an affine action fixing f(0) by using that point as origin.

For attainment put d=p^(k−2)+1 and R=F_p[z]/z^d. Let U be multiplication by 1+z and let c generate F_p^×. Take A=cU, of order (p−1)p^(k−1). For residue valuation v=0,...,k−1 put
h_v=p^(k−v−2)+1 for v≤k−2, and h_(k−1)=1.
The vector z^(d−h_v) has U-orbit size p^(k−v−1) and A-orbit size (p−1)p^(k−v−1). Encode 3^v g^j for p=3 (generally p^v g^j) by A^j z^(d−h_v). The orbit length is exactly the residue orbit length, and different valuations are distinguished by z-order. Zero maps to zero, outside every named orbit. All units act by powers of one A.

For p=3 the balanced mod9 chart really is minimal, D=2; mod27 needs D=4, not 3. Higher dimensions are 10,28,82,244,... (recurrence D_next=3D−2). Thus the original three-family picture is the largest nontrivial ternary prime-power clock that fits in its naive digit dimension. For general p≥5 and k≥3, p^(k−2)+1>k as well.

## 2. Exact area/symplectic price, including the 3→5 gap

If G must act by genuine symplectic linear maps for some nondegenerate alternating form (not just a determinant-one map), the sharp minimum at k≥2 is d for p=3 and d+2 for p≥5. At k=1 it is 2 for all odd p.

Construct the invariant form explicitly. The integer d=p^(k−2)+1 is even. On R use the involution σ(z)=(1+z)^(-1)−1. Let λ(f) be the coefficient of z^(d−1) in (f−σ(f))/2. Define B(f,g)=λ(fσ(g)). Since λ∘σ=−λ and R is commutative, B is alternating. To prove nondegenerate, if f has lowest nonzero term z^i, pair with g=z^(d−1−i); fσ(g) is a nonzero multiple of z^(d−1), and λ(z^(d−1))=1 because d−1 is odd. U preserves B, since (1+z)σ(1+z)=1. So −U also preserves B. For p=3, c=−1, giving the minimum d in §1. With k=2 this is the area-preserving mod-nine shear in a different choice of coordinates.

For p≥5 the lower bound d still holds, but dimension d is impossible. At equality the p-part must have a single Jordan block of size d over an algebraic closure; the operator A itself consequently has a single eigenvalue. A symplectic operator has inversion-stable eigenvalue multiset, so this eigenvalue is ±1. Its order cannot have prime-to-p part p−1>2. Hence the next possible even dimension d+2 is necessary. For attainment use the symplectic direct sum of U on R and diag(c,c^(-1)) on F_p² with standard alternating form. Choose each v's representative (z^(d−h_v),e_1) for the direct-sum action; periods and distinguishability follow as before. For k=1 use just the two-dimensional diagonal block (including −I for p=3). In particular mod9 needs two symplectic coordinates while mod25 needs four; mod27 needs four and mod125 needs eight. This is a true parity and prime-to-characteristic rank transition, not a visual analogy.

## 3. Adjoin addition and even the nonunit multipliers: exact dimension jumps

Now require every affine map x↦ax+b mod p^k, for arbitrary residues a,b including zero, to be realized by linear maps on one common vector space carrying an injection (the zero image need not be the zero vector). The minimum dimension is L=p^(k−1)+1. If affine rather than linear maps are allowed on the ambient space, the sharp minimum is L−1=p^(k−1).

Necessity: translation by 1 induces an orbit of size p^k. Its linear action on the span of the image has order p^k and is unipotent, hence needs a block of size >p^(k−1). For an affine ambient map, pass to homogeneous coordinates of dimension one larger. If required that f(0)=0 while translation is linear, no solution is possible (a linear map fixes 0).

Sufficiency: use S=F_p[z]/z^L and f(x)=(1+z)^x. This is well-defined modulo p^k, and f(x)=f(y) iff x=y, since (1+z)^a−1 has lowest nonzero degree p^v_p(a) for 0<a<p^k. On S implement the named affine map by
T_(a,b)F(z)=(1+z)^b F((1+z)^a−1).
This is a linear substitution/multiplication operator, well-defined for all a,b (nonunit a is permitted). Applying it to f(x) gives f(ax+b). The operators themselves compose exactly, T_(a,b)T_(c,d)=T_(ac,ad+b), by substitution. Note that the representation is affine on the invariant hyperplane of constant coefficient 1, which has dimension L−1. This establishes the minimum for the full affine monoid, not just one cyclic translation.

The coefficients are binom(x,j) mod p, a concrete Pascal/Zeckendorf-style carry register. For p=3, successive sharp affine dimensions are 1,3,9,27,81,243,..., and homogeneous linear dimensions 2,4,10,28,82,244,... . For p=5, 1,5,25,125,... vs 2,6,26,126,... . The full affine cost at exponent k equals the multiplication-only linear cost at exponent k+1. This explains why the additive nonunit family of the mod-nine chart cannot be joined freely to its two multiplicative families on the same two-dimensional F3 chart. The full translation x↦x+1 alone needs at least three affine coordinates. Translation by 3 alone (as in the source's marked-zero family) is not asserted to need that much; the subgroup generated by x↦x+3 and units has a separate minimum-dimension problem.

## 4. Verified connections

- [Balanced carrier ternary skew quotient and consecutive-pair tower](https://github.com/eliottcassidy2000/math/commit/ec60b9481ee9e0fff95b7e079815ba0c46c62d2a): the carry chart is physical and does not identify additive groups.
- [Liftable symplectic residue involutions and alternating half seam](https://github.com/eliottcassidy2000/math/commit/c23318eaddc9b7b642e9e42afc924960613cd6a3): the explicit involution σ produces the form rather than merely counting determinant signs.
- [Two-digit marked Gray Reed–Muller plateaus](https://github.com/eliottcassidy2000/math/commit/6a031c65844966feeeb954b5407395b273e0eb10): a short digit address is weaker than a full linear return register.
- [Gauss's faithful binary cubic-clock dimension](https://github.com/eliottcassidy2000/each-problem/commit/e08f256939a90729af33ab1c5646725a0bbdf562) reads cross-characteristic eigenspace/Frobenius degrees; here the characteristic-p obstruction is instead a nilpotent Jordan length. The two are distinct authentic dimensions.

## 5. Exact replay

The following JS verifies 601,146 literal coordinates for p=3, k≤6, including the affine generators translation, doubling and multiplication by 3. Injectivity is tested separately by distinct coefficient vectors.

```js
let checks=0;function bin(n,k){if(k<0||k>n)return 0;let r=1;while(n||k){let a=n%3,b=k%3;if(b>a)return 0;if(a===2&&b===1)r=3-r;n=Math.floor(n/3);k=Math.floor(k/3)}return r}
for(let k=1;k<=6;k++){let M=3**k,D=M/3+1,vs=Array.from({length:M},(_,x)=>Array.from({length:D},(_,j)=>bin(x,j)));if(new Set(vs.map(v=>v.join(""))).size!==M)throw Error("inject");let S=Array.from({length:D},(_,j)=>Array.from({length:j+1},(_,h)=>bin(h,j-h)*((2*h-j)%2===0?1:2)%3));for(let x=0;x<M;x++){for(let j=0;j<D;j++){let a=vs[x][j],b=j?vs[x][j-1]:0;if((a+b)%3!==vs[(x+1)%M][j])throw Error("trans");let c=0;for(let h=Math.ceil(j/2);h<=j;h++)c+=S[j][h]*vs[x][h];if(c%3!==vs[(2*x)%M][j])throw Error("dbl");if((j%3===0?vs[x][j/3]:0)!==vs[(3*x)%M][j])throw Error("mul3");checks+=3}}}
console.log(checks); // 601146
```

For the alternating form, the matrix entry [z^j]σ(z)^i equals (-1)^j binom(j−1,i−1) for j≥i>0, and [z^j]σ(1)=1[j=0]. Using these coefficients the following exact checks establish skew symmetry, U-invariance and invertibility for p=3,5,7,11 and k=2,3,4 (36,872 entry checks plus 12 full-rank eliminations).

```js
let checks=0;for(let p of [3,5,7,11])for(let k of [2,3,4]){let d=p**(k-2)+1,mod=x=>(x%p+p)%p,inv=x=>{for(let y=1;y<p;y++)if(x*y%p===1)return y;throw Error("inv")};let C=Array.from({length:d},()=>new Int32Array(d));for(let i=0;i<d;i++){C[i][0]=C[i][i]=1;for(let j=1;j<i;j++)C[i][j]=(C[i-1][j-1]+C[i-1][j])%p}let S=(i,j)=>i===0?+(j===0):j<i?0:mod((j%2?-1:1)*C[j-1][i-1]);let lam=Array.from({length:d},(_,i)=>mod((+(i===d-1)-S(i,d-1))*inv(2)));let B=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>mod(lam.reduce((s,v,h)=>h>=i?s+v*S(j,h-i):s,0))));let at=(i,j)=>i<d&&j<d?B[i][j]:0;for(let i=0;i<d;i++)for(let j=0;j<d;j++){if(mod(at(i,j)+at(j,i))||mod(at(i+1,j)+at(i,j+1)+at(i+1,j+1)))throw Error("form");checks+=2}let R=B.map(x=>x.slice());for(let i=0;i<d;i++){let j=i;while(j<d&&R[j][i]===0)j++;if(j===d)throw Error("rank");[R[j],R[i]]=[R[i],R[j]];let v=inv(R[i][i]);for(let t=i;t<d;t++)R[i][t]=mod(R[i][t]*v);for(let u=i+1;u<d;u++){let v=R[u][i];for(let t=i;t<d;t++)R[u][t]=mod(R[u][t]-v*R[i][t])}}}
console.log(checks); // 36872
```

Next question: determine the sharp minimal characteristic-p linear carrier for the intermediate semigroup generated by unit multiplication and translation by p (or for multiplication including the nonunit p but no additions). The extreme unit and full-affine endpoints above do not automatically settle this.
