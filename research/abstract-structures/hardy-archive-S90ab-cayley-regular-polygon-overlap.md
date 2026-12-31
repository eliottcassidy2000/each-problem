# S90ab transfer: sharp regular-polygon overlap in the Cayley atomic-address set

Archive 686/5413, source index 499, opus S90ab [0772e821](https://github.com/eliottcassidy2000/math/commit/0772e821642acd0aa1d878ec293c8ca7a6d64293). Full source script and output read. The source's integer-label circle address is mathematically definite, but its physical bond/strain interpretations are not used. The corrected Cayley transform is Q(e^{iθ})=i cot(θ/2), not −i cot(θ/2); z=−1 maps to zero. The cotangent points are not equally spaced on the line.

## Exact maximum overlap and uniqueness

For integer Z≥1 define y_Z=2/(Z+1), x_Z=1−y_Z, and point exp(2πi x_Z). This is the archive's integer-address circle. A regular n-gon with rotation offset r in the y-coordinate consists of points satisfying ny≡t (mod 1), t=nr mod1. Fix n≥2. The maximum number of integer-address points on ANY rotated regular n-gon is
`τ(2n)−1`.
The unrotated polygon attains it, and for n≥3 the maximizing rotation coset is unique.

For t=0, write a=Z+1≥2. Membership means a|2n; every such divisor gives a different point, excluding a=1, proving the stated count. If t is irrational there are no members. For rational t=p/q reduced with 1≤p<q, q≥2, membership means 2n/a=j+p/q. Equivalently a=2nq/d, where d≡p mod q, d|2n. Since gcd(d,q)=1 and a≥2 (automatically because q≥2 and d≤2n), this is an exact bijection. Thus the rotated count is literally the divisor residue-class count
`#{d|2n: d≡p (mod q)}`.
There is no approximation or equidistribution in this identity.

Since 1 and 2 are divisors in different residue classes, a nonzero phase can never exceed τ(2n)−1. To tie it must exclude exactly one of 1 and 2 and include all other divisors. If an odd divisor d>1 exists, both d and 2d must belong to the selected class (both differ from 1 and 2), which implies p≡2p mod q and contradicts coprimality. Hence 2n is a power of 2. For 2n≥8, the divisors 4 and 8 both included similarly contradict coprimality. This proves uniqueness for n≥3. At n=2, the unrotated diameter and t=1/3 tie, giving exactly the two antipodal address pairs (Z=1,3) and (Z=2,11).

### Exact polygon threshold

A full regular triangle occurs at Z=1,2,5, namely y=1,2/3,1/3. There is no fully contained regular n-gon for n≥4: the maximum y among its n points is strictly > (n−1)/n ≥3/4. Of the possible y=2/a, a≥2, only 1 exceeds 2/3. The second-largest point would then be (n−1)/n>2/3 but <1, impossible. This gives a genuine 2→3 cutoff, not a claim that actual molecular geometry is encoded by atomic numbers.

### Numeric echoes with exact structure

For n=3,4,5,6,7,8,9,10,11,12 the maximum overlaps are 3,3,3,5,3,4,5,5,3,7. In the archive's 3→5 geometry, the regular hexagon has exactly five integer addresses, while the pentagon and heptagon each have three. In the 80→2000 calibration, n=80,2000 give τ(160)−1=11 and τ(4000)−1=23 respectively, because 80=2^4·5 and 2000=2^4·5^3. This is a divisor phenomenon, not an assertion about Cassidy's transcendental epsilon or Hardy's discrepancy conjecture.

## A separate exact cotangent discriminant

The corrected Cayley observation gives t_k=cot(πk/n), k=1,…,n−1. The monic polynomial
`P_n(t)=((t+i)^n−(t−i)^n)/(2in)`
has exactly these distinct roots. Its derivative at t_k has absolute value csc^(n−2)(πk/n), since (n−1)πk/n=kπ−πk/n. The product of sin(πk/n)=n/2^(n−1) follows by evaluating (z^n−1)/(z−1) at z=1 and taking absolute values. It follows that
`disc(P_n)=(2^(n−1)/n)^(n−2)`.
The integral polynomial n P_n has discriminant (n·2^(n−1))^(n−2). This is an exact all-n statement about the cotangent carrier, not a geometric bond-energy model.

## Exact finite cross-check of the counting theorem

386,461 reduced rational offset tests (2≤n≤128, denominators ≤100), independently derived by directly enumerating 58,970 eligible integer addresses. All matched divisor residue counts; all n≥3 had unique maxima within the entire tested bank, while n=2 had exactly the two predicted cosets.

```javascript
let checks=0,addr=0;const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let n=2;n<=128;n++){
 const D=[];for(let d=1;d<=2*n;d++)if((2*n)%d===0)D.push(d);
 const H=new Map();
 for(let a=2;a<=200*n;a++){
  const r=(2*n)%a,g=gcd(r,a),p=r/g,q=a/g;
  if(q<=100){const key=p+"/"+q;H.set(key,(H.get(key)??0)+1);addr++}
 }
 if(H.get("0/1")!==D.length-1)throw Error("zero");
 for(let q=2;q<=100;q++)for(let p=1;p<q;p++)if(gcd(p,q)===1){
  let d=D.filter(x=>x%q===p).length;
  if((H.get(p+"/"+q)??0)!==d)throw Error("count");
  if(n>=3&&d>=D.length-1)throw Error("uniqueness");checks++;
 }
}
console.log(checks,addr);
```

Three archive lenses: [partial signature under marked CRT](https://github.com/eliottcassidy2000/math/commit/fd5a9aabebbc96bdbe9b54e65dfe64bc793ac3d2), [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872), and [the radius-versus-pair-distance split](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611). [Nemenyi's three-register cyclic orbit theorem](https://github.com/eliottcassidy2000/each-problem/commit/8c901e2952d67ea074be27fc2c855dbbecc40b67) supplies the related distinction between a rotated geometric carrier and a joint reflection label. Next explore exact overlap of two shifted address palettes, or average and maximum gaps for arbitrary rotations: direct divisor counting controls exact contact, not approximate arc clearance.
