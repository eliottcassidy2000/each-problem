# S264 continuation — close the 761 exception and all odd prime-power full-state targets

Status: PROVED, using two explicit tiny matrix-power certificates and an all-power lifting argument. This closes S264's exception at 761 and prime-power modular-control question, but not integer target-height control or Chan–Pak. Chronological rotation 142/5413.

Source: [pinned S264 affine controller](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session264_constructive_20261111/control/PROOF.md), which proves full-state residues for p≠2,5,761 and finite BFS at 5, leaving 761 and prime powers unresolved. Keep the full physical signed state y=r(M,q,E), r=±1 exact, not just a scalar. The legal positive F_a (a=3,5) is affine matrix
`T_a=[[-(a²+1),-a,1,0],[-(2a−2),0,0,0],[-a,1,0,-2],[0,0,0,1]]`
acting on column (y,1), flipping the exact offset sign. Let C_a be its linear 3×3 block. Any inverse of a word modulo odd n is realized by a nonnegative power in the finite group that ALSO retains the offset sign; no integer inverse or graph deletion is claimed.

## Theorem

For every odd prime p, every e≥1, and every actual initialized unit source, one can reach any prescribed (M,q,E) mod p^e and either EXACT offset sign by legal positive F3/F5 words. Effective BFS has at most 2p^(3e) states, so some word adds at most 8p^(3e)−4 actual vertices. This bound does not control the integer output relative to a requested target.

## 1. Exact pure translations in the two exceptional fields

For p=5 use g=T3² T5^7, d=24. For p=761 use g=T3 T5^960, d=761²−1=579120. Rightmost operation is applied first. The following identities are exact modular matrix powers:
`g^d = [[I_3,t],[0,1]]`,
where t=(3,0,4) for p5, and t=(704,161,161) for p761. Both words have even total length, hence preserve the exact sign. The columns t,C3 t,C3² t have determinants respectively 2 mod5 and 415 mod761. They therefore span the respective full three-dimensional vector spaces. Conjugation gives all those translation vectors and integer powers give all multiples. Thus both exceptional fields admit genuine pure-translation banks, replacing the order-five BFS certificate and closing the 761 Jordan-resonance gap. The affine F5 clock alone fails at 761; the longer mixed word is the repair.

For every other odd prime, use S264's already-proved F5^(p²−1) translation with vector v/10 (v=(1,−8,−13)), and one of two conjugate triples whose determinant minors have gcd8. This gives a nonzero full-span translation bank at every odd prime.

## 2. Lift a translation without accidentally lifting its linear error

Fix any actual even-length word g whose reduction mod p is y→y+t, with t nonzero. Write its linear part L and translation b over Z, L≡I modp, b≡t modp. For every e≥1,
`g^(p^(e−1)) : y -> y + p^(e−1)t  (mod p^e)`.
The notation means that the linear part is I modp^e and the affine vector has that reduction. Proof by induction. At level l, assume h=g^(p^(l−1)) has linear A≡I modp^l and b_h≡p^(l−1)t modp^l. Then A^p≡I modp^(l+1) by binomial expansion. Further,
`Σ_(j=0)^(p−1) A^j ≡ pI mod p^(l+1)`,
because the first correction is binom(p,2)(A−I), divisible by p^(l+1) for odd p, and all higher powers are divisible by p^(2l)≥p^(l+1). Thus the translation of h^p is congruent to p b_h≡p^l t modp^(l+1). The induction begins with l=1. All words preserve the exact sign.

The conjugated translation words likewise have even physical parity and the same lifting identity, since inverses can be represented by finite positive words modulo p^e with parity. Their top-digit translation vectors span F_p³. So having reached a target modulo p^(e−1), apply the lifted words to set all three remaining digits independently without altering any lower digit, and preserve r. By induction from §1 this reaches every target mod p^e. Initial sign is chosen with a single F3 if necessary (both signs correspond to actual states). The final BFS bound follows from the finite sign-and-state graph.

This is NOT a Hensel claim from pointwise transitivity alone; it uses the actual affine pure translation in characteristic p and a correct odd-prime binomial lift of its linear error. For p2 the cancellation step does not hold, and no claim is made there. For products of distinct primes, possible correlations of physical words are still separate from independent prime-power targets. No CRT factorization claim is made.

## 3. Reproducible exact modular certificate

Number arithmetic is exact in this test: for p up to761 the 4×4 products have entries below 4p²<2^53 and all computations reduce every product. The same replay checks the lifted linear/affine structure using BigInt modulo higher powers.

~~~js
const I=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>BigInt(i===j)));
const T=a=>[[-(a*a+1),-a,1,0],[-(2*a-2),0,0,0],[-a,1,0,-2],[0,0,0,1]].map(r=>r.map(BigInt));
function run(p,l,k,d,t){
 let P=BigInt(p),A=T(3),B=T(5);
 for(let e=1;e<=4;e++){
  let M=P**BigInt(e),mod=x=>(x%M+M)%M,
   mul=(A,B)=>A.map(r=>B[0].map((_,j)=>mod(r.reduce((s,a,i)=>s+a*B[i][j],0n))));
  function pow(A,n){let R=I;while(n){if(n&1n)R=mul(R,A);A=mul(A,A);n>>=1n}return R}
  let g=mul(pow(A,BigInt(l)),pow(B,BigInt(k))),
      R=pow(g,BigInt(d)*P**BigInt(e-1));
  let expected=I.map(r=>r.slice());
  for(let i=0;i<3;i++)expected[i][3]=BigInt(t[i])*P**BigInt(e-1);
  if(R.some((r,i)=>r.some((x,j)=>x!==expected[i][j])))throw [p,e];
  if(e===1){
   let v=t.map(BigInt),Mv=v=>A.slice(0,3).map(r=>mod(r.slice(0,3).reduce((s,x,i)=>s+x*v[i],0n)));
   let w=Mv(v),u=Mv(w),det=mod(v[0]*(w[1]*u[2]-w[2]*u[1])-v[1]*(w[0]*u[2]-w[2]*u[0])+v[2]*(w[0]*u[1]-w[1]*u[0]));
   if(det===0n)throw [p,det];console.log(p,String(det),w.map(String),u.map(String));
  }
  console.log(p,e,"exact");
 }
}
run(5,2,7,24,[3,0,4]);
run(761,1,960,579120,[704,161,161]);
~~~

The certificate proves the base affine matrices and independent conjugates; checks at e=2,3,4 independently validate the general induction. No claim of computational efficiency for the enormous explicit 761 physical word; its positive word is nevertheless finite and actual.

## Dictionary

The hidden affine F5 clock, mixed-word nonsemisimple Jordan obstruction at the discriminant761, and old Hensel carry/prime-slot lifting all become one exact positive-word modular controller. This relates to Kaczynski's marked J-letter saturation ([S14](https://github.com/eliottcassidy2000/each-problem/commit/97bd6b725aa24de1a6295ac85d1c587ae12e3c38)), where overlooking singular strata changes actual modular probabilities, and Shannon's three-phase CRT mixture ([proof](https://github.com/eliottcassidy2000/each-problem/commit/2fd0217fbaaf84db25f6ef149a6a3a2a1dbab31a)): separate prime-power control does not automatically certify independent mixed-prime control. The prime-power gap is now closed; the CRT/height gap remains.
