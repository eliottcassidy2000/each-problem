# Transfer 726 — Sylvester's exact p-adic clocks close the historical Mersenne intersection

Source [S116m14](https://github.com/eliottcassidy2000/math/commit/b1beaba755dbad891e2ad28e1a9e372257635a0e) observes the Sylvester recurrence, Egyptian fraction identity, and pairwise coprime encoding. Its assertion that the Mersenne intersection is exactly {3,7} had been left unproved in the [historical correction](https://github.com/eliottcassidy2000/math/blob/efc4edd7f5cd04225245fb3fe9608650141f8fc2/07-reflections/sylvester-mersenne-lossless.md). Also the x²−2 orbit containing 7 starts at **3**, not at the Lucas–Lehmer seed 4. We can now prove both exact intersections, and a stronger prime-adic odometer theorem for the entire tail. All arguments concern integer values and actual residues, not a prime-infinitude conjecture.

## 1. Exact valuation and digit law for f(x)=x²−x+1

Let p be any prime, x in Z_p with s=v_p(x−1)≥1 finite. Write u=(x−1)/p^s, a unit. Then f(x)−x=(x−1)²; f preserves s and indeed the ball x+p^(2s)Z_p. At every positive integer m,

    v_p(f^m(x)−x) = 2s+v_p(m),
    [ f^m(x)−x ] / p^(2s+v_p(m))
       ≡ u² [m/p^v_p(m)] mod p.

Here f^m is an iterate, not a power. Thus even the leading displacement digit is known, and the step's unit coefficient is a square.

Proof: for F=f^(p^k), F'(x)≡1 mod p; at p=2 the stronger mod4 holds because each intermediate x is odd and f'(x)=2x−1. Suppose δ=F(x)−x has valuation r=2s+k≥2. At integers 0≤j≤p, Taylor expansion and induction give

    F^j(x)−x ≡ jδ + binom(j,2)(F'(x)−1)δ mod p^(r+2).

The quadratic Taylor remainder is divisible by p^(2r), hence by p^(r+2), and second powers of the derivative defect contribute at least p^(r+2). For j=p the second term vanishes modulo p^(r+2): for odd p its binomial coefficient is divisible by p, and for p=2 the derivative defect is divisible by 4. Hence F^p(x)−x≡pδ mod p^(r+2), proving the valuation increases exactly one and the normalized leading unit is unchanged. The initial unit is u². Finally for m=p^k j, p∤j, apply the first-order version modulo p^(r+1) to get the stated digit. The proof is uniform, including p=2 and p=3.

It follows for all integers i,j≥0 that

    v_p(f^i(x)−f^j(x))=2s+v_p(i−j).

So n↦f^n(x) extends continuously to a scaled isometry of Z_p onto x+p^(2s)Z_p. Surjectivity follows at each precision from the exact distinctness of p^k successive iterates modulo p^(2s+k); their number equals the entire ball's residue stock. The extension conjugates addition of 1 to f, since positive integer iterates are dense and the polynomial is continuous. An index digit can be decoded successively: after matching the first k digits, the p choices for the next digit shift the next residue by p^(2s+k) u² times that digit. There is one and only one matching lift.

## 2. Exact global intersections

Use a₁=2, a_(n+1)=f(a_n). Since a₂=3=f(−1), a_n=f^(n−1)(−1) for n≥2. At x=−1 and p=2 we have s=1. Therefore

    v₂(a_n+1) = 2+v₂(n−1), n≥2.

This is the missing global bound in the old finite observation. If a_n=2^k−1, then 2^k=a_n+1≤4(n−1). But a₄+1=44>12 and the recurrence gives a_n+1>4(n−1) at every n≥4 (its increment (a_n−1)² is >4). Thus the intersection with ALL Mersenne numbers, not just Mersenne primes, is exactly {3,7}. Similarly a_n≡3 mod4 for n≥2, excluding every Fermat number beyond F₀=3.

For dyadic Lucas indices L_(2^k), k≥1, let b_k=L_(2^k). The recurrence b_(k+1)=b_k²−2 starts at b₁=3; b₂=7. For k≥2, b_k≡7 mod8 (if x≡7 mod8 then x²−2≡7 mod8), and v₂(b_k+1)=k+1 by (b_k²−2)+1=(b_k−1)(b_k+1), with v₂(b_k−1)=1. It also holds at k=1. If a_n=b_k, then k+1=2+v₂(n−1), so 2^k≤2(n−1). Hence b_k≤L_(2(n−1)). Already a₄=43>L₆=18, and from n=4 onward f(a_n)>3a_n while L_(2n)<3L_(2n−2) by the even-index Lucas recurrence L_(m+2)=3L_m−L_(m−2). Therefore no n≥4 can match. The exact intersection of the Sylvester ladder with this DYADIC Lucas ladder is {3,7}. This does not assert an intersection theorem for arbitrary Lucas indices or the classical Lucas–Lehmer sequence seeded by 4.

## 3. Every past Sylvester prime supplies a new independent odometer

The Sylvester terms are pairwise coprime (a_(n+1)=1+∏_(i≤n)a_i), so for each prime p ever occurring in one, there is a unique index i(p) and e_p=v_p(a_i)>0. Then

    a_(i+1)−1=a_i(a_i−1),
    v_p(a_(i+1)−1)=e_p.

The local theorem gives, for every j,k≥i+1,

    v_p(a_j−1)=e_p,
    v_p(a_j−a_k)=2e_p+v_p(j−k).

Thus the tail at p is an entire profinite ball B_p=a_(i+1)+p^(2e_p)Z_p, not simply the coarser condition 1 mod p^e. At precision p^q with q≥2e_p its exact period is p^(q−2e_p) and every residue in that ball occurs once per period. For q≤2e_p it is constant. The local leading displacement digit is the square of the normalized unit of a_(i+1)−1, even though the whole recurrence involves distinct prime factors at earlier times.

For any finite bank of such primes, after all have entered the local balls, the full joint period is the PRODUCT of the individual prime-power periods and every tuple of permitted residues occurs exactly once, by CRT on the index. No independence assumption about factoring any Sylvester number is required.

The same physical clock is retained by the Egyptian remainder R_n=1/(a_(n+1)−1). For n,m≥i(p), regard p^e R_n as a p-adic unit. Then

    v_p(p^e R_n−p^e R_m)=e_p+v_p(n−m),

since v_p(a_(n+1)−1)=v_p(a_(m+1)−1)=e_p. The reciprocal observer merely changes scale by one valuation copy. It does not destroy the index clock at an already visited prime.

## 4. Full profinite limiting carrier — a product of balls with no rational point

Let P be the set of all primes dividing at least one Sylvester term. It is infinite because the terms are >1 and pairwise coprime. In the compact product space ∏_(p∈P) Z_p, the set of all limit points of the sequence as n→∞ is exactly

    B = ∏_(p∈P) B_p.

For inclusion, each fixed coordinate is in the appropriate closed ball after its entry time. Conversely any basic open cylinder meeting this product specifies only finitely many primes and precisions; by the previous CRT period it is visited at arbitrarily large indices. Thus the intersection of the closures of all tails is exactly B. The coordinatewise f action is conjugate to n↦n+1 on ∏_(p∈P) Z_p by the scaled local isometries with respective phase origins. On B the orbit has the product of the normalized local Haar measures as its empirical limiting law (finite cylinder densities follow from the exact periods).

In the ambient product Haar measure, B has measure zero since the product of p^(−2e_p) over infinitely many distinct primes is zero. It is closed and has empty interior (a basic cylinder leaves infinitely many coordinates unrestricted, whose balls are proper). And it contains **no diagonally embedded rational number**: if rational r lies in all B_p then r≡1 mod infinitely many distinct p, forcing r=1; but 1 is excluded by the exact valuation e_p at every coordinate. This is a literal arithmetic limiting boundary with no rational point, not an appeal to Vitali nonmeasurability.

## 5. Direct replay

72,192 local valuation and leading-digit checks at p∈{2,3,5,7,11,13,17,19,23,29,31,43,139}, s=1..3, unit seeds x=1+p^s u for u=1..min(4,p−1), times1..512, using modular BigInt arithmetic. Also 99,999 exact Sylvester dyadic checks through a_100000 modulo 2^64, sufficient to read all stated valuations.

```js
const f=(x,M)=>(x*x-x+1n)%M;
function val(x,p){x=x<0n?-x:x;if(!x)return Infinity;let v=0;while(x%p===0n){x/=p;v++}return v}
let tests=0;
for(let pn of [2,3,5,7,11,13,17,19,23,29,31,43,139]){
 let p=BigInt(pn);
 for(let s=1;s<=3;s++)for(let u=1;u<=Math.min(4,pn-1);u++){
  let x=1n+p**BigInt(s)*BigInt(u),M=p**BigInt(2*s+12),z=x;
  for(let j=1;j<=512;j++){
   z=f(z,M);let v=val(z-x,p);if(v!==2*s+val(BigInt(j),p))throw Error("valuation");
   let a=((z-x)/p**BigInt(v)%p+p)%p,d=BigInt(j)/p**BigInt(val(BigInt(j),p))*BigInt(u)**2n%p;
   if(a!==d)throw Error("digit");tests++;
  }
 }
}
let M=1n<<64n,a=2n;
for(let n=1;n<=100000;n++){if(n>1&&val(a+1n,2n)!==2+val(BigInt(n-1),2n))throw Error("Sylvester");a=f(a,M)}
console.log(tests,99999);
```

## 6. Archive lenses and peer comparison

- [The recursive mindset — Phi6 and the Egyptian fraction](https://github.com/eliottcassidy2000/math/blob/efc4edd7f5cd04225245fb3fe9608650141f8fc2/07-reflections/the-recursive-mindset-phi6-iteration-is-sylvester-the-observers-one-is-the-apex-egyptian-fraction-opus-20260630.md) already connects the exact positive iteration with its reciprocal remainder. The valuation theorem specifies which actual index bits the remainder retains.
- [Separate Lucas and Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) distinguishes clocks; the new dyadic intersection proof is based on their incompatible height budgets, not a shared initial term.
- [Rule 30 odometer regrading](https://github.com/eliottcassidy2000/math/blob/efc4edd7f5cd04225245fb3fe9608650141f8fc2/01-canon/theorems/THM-3503-rule30-odometer-ultrametric-regrading-and-orbit-closure-dimensions.md) motivates retaining an explicit scaled isometry and actual orbit closure rather than assuming a finite-state equivalence.
- The peer's [periodic macro-clock odd-part construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798275421013849) uses literal 3-power phase orbits; here each factor prime gives its own exact odometer and all are coupled by a common CRT index. This is stronger than merely seeing equal local periods, but is for a different dynamical system.
- The [previous Lucas norm-grid transfer](https://github.com/eliottcassidy2000/each-problem/commit/bbefffd10f29dc9140a522b3c2be1627f1c5e410) supplied two simultaneous norm rails; here the local derivative is tangent to identity and the index carries the prime-power precision. Neither implies an infinitude or cutoff of prime rungs.

Open: primes not dividing any Sylvester term and their orbit dynamics, archimedean prime-factor distribution, and the global intersection with non-dyadic Lucas indices. The historical Mersenne-value intersection is now closed; the Lucas–Lehmer seed typo remains explicitly corrected.
