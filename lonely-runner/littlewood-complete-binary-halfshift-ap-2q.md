# Complete binary half-shift AP strictness for twice-prime modulus

2026-12-30. Extends [the repeated-parity off-grid CRT construction](https://github.com/eliottcassidy2000/each-problem/commit/b7a75e95f271ff5ba391f99e1c6b32f08ec3838c) and [the complete original-grid sector classification](https://github.com/eliottcassidy2000/each-problem/commit/9071cebd528d3d11d12f0c7896c204fbd46f1d96). This is a structured scalar CRT analogue of Proposition 4.1 in Sungkawichai–Trakulthongchai [arXiv:2604.23906v3](https://arxiv.org/pdf/2604.23906v3), not a general shifted or unshifted Lonely Runner claim.

## Theorem

Let q≥3 be an odd prime and n=2q. Give the consecutive moving speeds 1,...,n−1 arbitrary binary half-shifts e_j/2, e_j∈{0,1}. Then some time τ has all distances strictly greater than 1/n, **except exactly the two masks e_j=0 for all j, and e_j=j mod2 for all j**. Those two have maximum1/n (the unshifted AP and its translate by 1/2).

Consequently the scalar CRT lifts u_i≡i mod P, u_i≡c i modq with arbitrary parity data modulo n are eventual proper for every auxiliary prime P>n(n−1)(n−2), in the finite-checking sense described in §6. The two tight masks are handled separately by a gcd clause or a direct closed rational witness. The strict shifted-AP statement is independent of the external computation in the cited preprint.

## 1. Reduce to the center-even residual masks

At τ=r/n, requiring the sector values e_j*n/2+r j modulo n to lie in {1,...,n−2} (with the more general odd multiplier s from the previous note) gives exactly the previously classified grid-sector condition. Taking c=0 in that proof absorbs any odd s into the half-shifts. If a sector vector succeeds, move slightly to the right: all lower boundary phases at 1/n increase, and no phase reaches the forbidden upper boundary. This yields strict safety.

The remaining e_q=0 patterns have no pair j,j+q with unchanged index parities, and are not the globally flipped pattern. A remaining e_q=1 pattern toggles under τ↦τ+1/2 and e_j↦e_j+(j mod2) to such a center-even residual. If the toggled mask is zero, the original mask is alternating and tight by AP pigeonhole; otherwise proceed.

For a nonzero center-even residual, there must be an even shifted label: if all even entries were zero, every odd entry paired with one of them must also be zero to avoid unchanged index parity, and the center is zero as well. Let i=2b be the least even label with e_i=1. Every even label below i is unshifted, and its odd partner at displacement q is also unshifted by the same no-unchanged-pair guard. When useful, toggle the entire parity pattern by index parity and translate time by 1/2. This does not change any even entries and allows a specified odd label b to be assigned either parity.

## 2. Small or large least shifted even label

Arrange e_b=0: if b is even this follows from minimality, and if b is odd it follows by the half-period toggle if necessary.

If b>2q/3, choose τ=1/(2b). The only indices divisible by b are b and2b; their shifted phases are both 1/2 by e_b=0,e_(2b)=1. Every other index has clearance at least 1/(2b)>1/(2q) for either parity. This is strict.

If 3b<q+1, choose τ=1/(2b)+ε, with
```
1/(6bq) < ε < min(1/(4bq), (1/(2b)−1/(2q))/(2q−1)).
```
The interval is nonempty by the guard. Nonmultiples of b start at clearance≥1/(2b) for either shift; the motion bound preserves strictness. Multiples mb with m≥3 move by more than1/(2q) and less than1/2−1/(2q), so are strict whether their baseline phase is0 or1/2. First b and2b start at shifted phase1/2 and remain strict. This is the same interval mechanism as the repeated-parity case, but it needs only the two specified parities, not a doubling orbit.

For primes q>3, the only remaining range is n/3<i<2n/3. When q=3 the exceptional i=4 is handled below.

## 3. Common middle-range danger-label lemma

Write i=2b and choose an integer a coprime to i. Use τ=a/i+ε with
```
2/(3ni) < ε < 1/(ni),
```
taking ε sufficiently close to the lower endpoint when required. Suppose e_b=0 and e_i=1.

At the baseline a/i, label b has phase1/2 and is unshifted, while i has phase0 and is shifted. These both remain strict. Larger multiples of b, starting at 3b, move by more than1/n, and every motion is less than1/i≤1/4 in the middle cases under consideration. Their baseline shifted phase is either0 or1/2, so they too are strict.

For a nonmultiple j of b, its baseline shifted residue is a j+e_j b modulo i, a nonzero integer. Positive motion smaller than1/i can only make it near zero if that residue is i−1. Therefore the only possible additional dangerous labels are
```
aj ≡ −1 mod i                   if e_j=0,
aj ≡ b−1 mod i                  if e_j=1.
```
Such a label remains strict if j ε < 1/i−1/n. At the lower ε endpoint the cutoff is
```
M = 3(n−i)/2.
```
Every label j<M stays strict for ε sufficiently close above that lower endpoint. It thus suffices to arrange that all labels j≥M in the first residue class are shifted, and all labels j≥M in the second residue class are unshifted. The two index classes are separated by b because a is odd.

## 4. Complete middle-range construction

### Case 4a: i divisible by four

Write i=2^k o with o odd and k≥2. No parity toggle is needed, since b is an even label smaller than i, hence e_b=0. Set
```
J0 = n−i+o,
choose a J0 ≡ −1 mod i.
```
J0 is odd and coprime to i: any odd common prime would divide both o and n, impossible since n=2q with q prime and i<n. The largest index in the first danger class is exactly J0, and
```
J0 < M
```
because o≤i/4 and i<2n/3. The largest index in the second class is J1=J0+b=n−i/2+o<n, also odd. Earlier members of that class are below M.

If i<2n/5, then J1<M, since o≤i/4<q−i. If i>2n/5 and J1≥M, then J1>q (as M>q) and J1<q+i (since o≤i/4<1.5i−q). Its even partner J1−q is therefore below i and unshifted; the no-unchanged-pair guard forces odd J1 itself unshifted. Thus it cannot be an additional shifted danger label. These alternatives verify the lemma.

Equality i=2n/5 is possible here only q=5,i=4. Then J0=7<M=J1=9. If e_9=0 the same proof works. If e_9=1, use the chamber value X=nτ=199/90. Direct integer floors give the only required shifted label as9 and the required unshifted labels as2,7. Both 2,7 are known unshifted (2<i and its odd partner), and 9 is shifted by assumption. The value lies strictly within its floor chamber, so this is a strict witness.

### Case 4b: i=2 mod4, so b is odd

Set
```
J0=n−b,
choose a J0≡−1 mod i.
```
This is an odd unit modulo i because an odd common factor divides both b and n. The largest first-class label is J0, and the largest second-class label is J1=n−i. All earlier members of the first class are at most n−3b.

If i<q, then J0<M and J1<M. Toggle if necessary to make e_b=0 and apply the lemma.

If i>q and the original e_b=1, toggle so e_b=0. The first-class maximum J0 is a high odd label with even partner J0−q=q−b<i, known originally unshifted; hence after the toggle J0 is shifted. The earlier first-class members are below M, and J1<M. The lemma again applies.

If i>q and the original e_b=0, toggle instead to make e_b=1 and use τ=1/b exactly. Since b>q/2, the only positive multiples of b below n are b,2b,3b. The first two are shifted after the toggle; the third, an odd high label, has even partner 3b−q<i known originally unshifted, so it is shifted as well. Every multiple is therefore at phase1/2. Since b odd and b<q, every nonmultiple clears at least1/(2b)>1/n for either shift. This case is strict too.

The boundary i=q cannot occur because q is odd.

For q=3,i=4, take X=nτ=29/20. Its floor vector modulo6 is (1,2,4,5,1); only label4 is required shifted, label2 required unshifted, both ensured by minimality. This resolves the sole exceptional middle endpoint. The q=3,i=2 case is already small.

These constructions exhaust the nonzero center-even residual patterns. The two AP-equivalent masks are not strict by pigeonhole on the n points 0,τ,...,(n−1)τ, and attain closed clearance1/n at unit grid times. This proves the exact strictness theorem.

## 5. Exact formula replay

The following replays every nonzero canonical center-even mask with no unchanged parity pair through q=13. A pair can be both0, both1, or flipped; its three-state enumeration is exhaustive. The globally flipped pattern is included as an additional check, though grid-success already handles it. Center-odd residuals follow by the parity toggle, while all grid-success masks follow by the exact sector classification and rightward perturbation.

The middle lemma is implemented by selecting the rational ε midpoint of its allowable upper and lower bounds: for potentially dangerous first/second class labels it explicitly tightens the upper bound to (n−i)/(n i j). The proof guarantees the chosen interval is nonempty.

```js
function gcd(a,b){return b?gcd(b,a%b):a;}
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
const simp=x=>{const g=gcd(Math.abs(x[0]),x[1]);return x.map(v=>v/g)};
const add=(a,b)=>simp([a[0]*b[1]+b[0]*a[1],a[1]*b[1]]);
const mid=(a,b)=>{const c=add(a,b);return simp([c[0],2*c[1]])};
function construct(q,mask){
  const n=2*q,e=j=>(mask>>(j-1))&1;
  let i=2;while(i<n&&!e(i))i+=2;
  if(i>=n)throw Error("nonzero residual needs even shift");
  let b=i/2,toggle=0,eps,a,t,kind;
  const E=j=>e(j)^((j%2)*toggle);
  if(q===3&&i===4){t=[29,120];kind=4;}
  else if(3*b<q+1||3*b>2*q){
    if(E(b))toggle^=1;
    if(3*b>2*q){t=[1,2*b];kind=0;}
    else{
      const lo=[1,6*b*q],u=[q-b,2*b*q*(2*q-1)];
      let up=[1,4*b*q];if(cmp(u,up)<0)up=u;
      eps=mid(lo,up);t=add([1,2*b],eps);kind=1;
    }
  }else if(q===5&&i===4&&e(9)){t=[199,900];kind=4;}
  else{
    let J;
    if(i%4===0){let o=i;while(o%2===0)o/=2;J=n-i+o;kind=2;}
    else if(i<q){if(E(b))toggle^=1;J=n-b;kind=3;}
    else if(e(b)){toggle^=1;J=n-b;kind=3;}
    else{toggle^=1;t=[1,b];kind=4;}
    if(!t){
      a=1;while((a*J+1)%i)a++;
      const lo=[2,3*n*i];let up=[1,n*i];
      for(let j=1;j<n;j++){
        const r=a*j%i,need=E(j)?r===i/2-1:r===i-1;
        if(need){const x=[n-i,n*i*j];if(cmp(x,up)<0)up=x;}
      }
      if(cmp(lo,up)>=0)throw Error("no interval");
      eps=mid(lo,up);t=add([a,i],eps);
    }
  }
  if(toggle)t=add(t,[1,2]);
  const [num,den]=t;
  for(let j=1;j<n;j++){
    const r=((2*num*j+e(j)*den)%(2*den)+2*den)%(2*den);
    if(n*Math.min(r,2*den-r)<=2*den)throw Error("not strict");
  }
  return kind;
}
for(let q of [3,5,7,11,13]){
  const counts=[0,0,0,0,0];let total=0;
  function rec(i,m){
    if(i===q){if(!m)return;total++;counts[construct(q,m)]++;return;}
    const l=1<<(i-1),h=1<<(i+q-1),flipped=i%2===0?l:h;
    rec(i+1,m);rec(i+1,m|l|h);rec(i+1,m|flipped);
  }
  rec(1,0);console.log({q,total,counts});
}
```

Results (all exact, zero failures):

| q | nonzero canonical patterns | large | small | middle i≡0 mod4 | middle i≡2 mod4 | exceptions / odd denominator |
|---:|---:|---:|---:|---:|---:|---:|
|3|8|0|6|0|0|2|
|5|80|2|54|9|2|13|
|7|728|8|648|18|54|0|
|11|59048|26|56862|1620|504|36|
|13|531440|80|524880|1620|4536|324|

These exact checks supplement the analytic all-prime proof. They are not its justification.

## 6. Scalar CRT eventual properness and the two exceptional masks

Let P be an auxiliary prime, P>n(n−1)(n−2), and positive integers u_i satisfy
```
u_i≡i mod P,   u_i≡c i mod q,   parity(u_i)=e_i.
```
For a strict half-shift AP witness τ, consider the floor walls a/(n i), 1≤i≤n−1. Consecutive distinct walls have separation at least 1/[n(n−1)(n−2)]: if their label denominators differ, determinant integrality gives ≥1/(n i j), and i j≤(n−1)(n−2); if they agree, the separation is ≥1/(n i). A strict witness lies in an open allowed floor chamber or at an interior safe sector boundary with an adjacent such chamber; throughout that chamber every shifted sector is in {1,...,n−2}, hence strictly safe at interior times. Since P exceeds the reciprocal lower width, some r/P lies in that chamber. The actual time
```
t=1/2 + r/P
```
has phases exactly e_i/2+i r/P, so clears all u_i strictly. This bound uses the correct general chamber gap, not the smaller on-grid prime lemma.

The two exceptional parity masks are handled separately:
* All e_i=0 ⇒ every speed is even, so gcd(n,u_1,...,u_(n−1))≥2. This is the finite-checking gcd clause, not a strict sector witness claim.
* Alternating e_i=i mod2, c≠0 ⇒ the residues u_i modulo n equal λ i, where λ is the unique odd residue congruent c modulo q and a unit modulo n. The direct rational time t=λ^(-1)/n gives phases i/n, all closed-clear. No alignment with 1/2+r/P is required.
* If c=0, all speeds are divisible by q, so the gcd clause applies independently of the parity mask.

Hence the whole scalar CRT lift family is proper in this restricted sense. The underlying shifted-AP theorem is not a theorem about arbitrary initial shifts or arbitrary speeds; neither this transfer nor the earlier finite-mask theorems prove unrestricted Lonely Runner.