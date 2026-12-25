# S116j6 transfer 669: exact dyadic preimage shells of the four-digit Kaprekar fixed point

[Source S116j6](https://github.com/eliottcassidy2000/math/commit/9ba59333f34bcdd3afdeb148af6455a7ba2c4902) studies 6174. The factorization is correct. The comparison with Q(z)=(1+z)/(1−z) as an attracting map is false: Q²(z)=−1/z, Q⁴(z)=z, so its fixed points ±i are neutral and no nonfixed orbit spirals to either. Here is an actual basin theorem for arbitrary sufficiently divisible bases.

## Gap dynamics and an exact domain of reverse independence

Use base B=5k, k≥1, four-digit words with leading zeros. Write sorted digits a≥b≥c≥d, gaps x=a−d, y=b−c, so 0≤y≤x≤B−1. Kaprekar output is K_B(x,y)=(B³−1)x+(B²−B)y, injective as a function of gaps (the largest possible change in the second term is smaller than B³−1). For x>0,y>0 its four digits in order are
(x, y−1, B−1−y, B−x).
For y=0 they are (x−1,B−1,B−1,B−x). Let F_B denote the next sorted gap pair. The pair (3k,k) is fixed; write w*=K_B(3k,k), the 6174 analogue.

For a target (X,Y) with X>Y>0, X−Y>2 and X+Y≠B−1, every F_B-preimage is obtained by independently choosing inverse branches of T_B(z)=|2z−B| at X and Y and sorting the resulting two roots. Indeed in the y=0 case the target sum is B−1. In the positive case, pair the four digits into two pairs supplying the big gap and the little gap. With A=x, C=B−1−y, D=B−x, E=y−1, the cross pairings AC/DE and AE/CD have two absolute differences differing by at most 2 (they are |x+y−B±1| or |x−y±1|). The only remaining pairing is AD/CE, the two tent widths. Conversely their two intervals have centers B/2 and B/2−1. Whenever their width difference exceeds 2 the larger contains the smaller, so sorting recovers precisely the two target gaps. All four independent sign choices give distinct sorted pairs if B,X,Y have the same parity, since X≠Y, X,Y>0, X<B. Otherwise there are no integral preimages at such a target.

For j≥1 put n=2^j, assume n divides k and k/n≥2. Through j inverse levels, all targets before the next inversion have distinct positive gaps divisible by k/2^i≥4, so their separation exceeds 2, their sum cannot equal B−1, and parity is even. The condition is satisfied because i<j and n|k. Consequently all reversed steps are independent: F_B^(−j)(3k,k) has exactly n² pairs. The coordinates are the two unordered roots in the Cartesian product of the separate n-element inverse banks T_B^(−j)(3k) and T_B^(−j)(k). They are distinct by applying T_B^j. The normalized banks are
u_i=(5i+2)/5n for even i, (5i+3)/5n for odd i;
v_i=(5i+4)/5n for even i, (5i+1)/5n for odd i,
0≤i<n, since the graph of T_B^j/B on z/B∈[0,1] has alternating linear cells with endpoint heights 1,0,1,... .

## Exact physical basin mass, not merely gap count

For x>y>0, the number of four-digit words with gaps x,y is W(x,y)=24(x−y)(B−x). Choose minimum d in 0..B−1−x and inner offset c−d in 0..x−y. The endpoints of the latter interval have one digit tie, 12 orders each; interior positions have 24 orders. This differs from the sorted multiset count in the peer's [general fibre histogram](https://github.com/eliottcassidy2000/each-problem/commit/32b9818ae539ace322abc422d4778ce9df62a814).

For a physical initial word, K_B^(j+1)(word)=w* iff its gap pair lies in F_B^(−j)(3k,k). This is a cumulative first-hit bank, including w* itself (because it is fixed). At j=0 the count is 96 B²/25. In the independent dyadic regime j≥1 above it is exactly
**B²(2·4^j+8/5)**.
The fraction of all B⁴ words is (2·4^j+8/5)/B². Thus both count and probability are exact despite the many-to-one permutation projection. For j≥2 within the regime the exact new first-hit shell at j+1 is 6 B²·4^(j−1); at j=1 it is (48/5−96/25)B²=144B²/25.

Proof of the cumulative formula. Write w_i=5n u_i, z_i=5n v_i and S=Σ_i,l |w_i−z_l|(5n−max(w_i,z_l)). Then aggregate physical count =24B² S/(25n²).
For n=2m, group the consecutive cells into blocks a=0,..,m−1, the first bank having residues 2,8 and the second 4,6 relative to 10a. The same block's four terms sum to 120(m−a)−80. Two distinct blocks a<b include both possible bank assignments. Their eight terms sum to 800(b−a)(m−b)−400(b−a)−40: for upper residue r∈{2,4,6,8} its contributions sum to (20(b−a)+2r−10)(10(m−b)−r). Sum over a<b using Σ_(a<b)(b−a)=b(b+1)/2 and then over b. The result is S=(100m⁴+20m²)/3=(25n⁴+20n²)/12. Substitution gives the displayed exact formula.

Independent integer replay in 91 cases with 1≤k≤100: iterate every gap pair j times, compare count and permutation-weighted mass against both formulas. Replay pseudocode:
```js
function F(B,x,y){
 let d=(y?[x,y-1,B-1-y,B-x]:[x-1,B-1,B-1,B-x]).sort((a,b)=>b-a);
 return [d[0]-d[3],d[1]-d[2]]
}
for(let k=1;k<=100;k++){let B=5*k;
 for(let j=1,n=2;k%n===0&&n<=k/2;j++,n*=2){
  let count=0,mass=0;
  for(let x=1;x<B;x++)for(let y=0;y<=x;y++){
   let a=x,b=y;
   for(let z=0;z<j;z++)[a,b]=a?F(B,a,b):[0,0];
   if(a===3*k&&b===k){
    count++;mass+=y===0?(B-x)*(12*x-4):y===x?6*(B-x):24*(x-y)*(B-x);
   }
  }
  if(count!==n*n||5*mass!==B*B*(10*n*n+8))throw Error([k,j,count,mass]);
 }
}
```

This is a finite-depth basin law, not a claim that all words of every base converge. It identifies a specific breakdown mechanism for the independence: the target gap difference can become ≤2 or the target sum B−1, or parity blocks new roots. In base B=5·2^r with r≥2, the last guaranteed n=2^(r−1) gives exactly 1/50+8/(5B²) cumulative mass. The remaining basin cannot be inferred from this tree alone.

## Archive and peer bridges
- [Decimal Kaprekar orbit lift](https://github.com/eliottcassidy2000/math/commit/bb2c8eb572902861a7fafed7985f7247bb075465): forward path-count orbit has physical tagged transport. The inverse register here supplies exact digit-gap populations, not a tournament realization of the entire basin.
- [Tent-event reach map](https://github.com/eliottcassidy2000/math/commit/570c034d36c8334f584ef620404f0179c5ed86d9): distinguishes an event ceiling from a degree-limited moment certificate; here the actual sorting chamber specifies the exact branch cutoff.
- [Collatz dyadic inverse layers](https://github.com/eliottcassidy2000/math/commit/45350316c499b56f7b6f92fc42c5a2460e929877): keep the first-hit clock and physical preimage count, not just a modular alias; the independent branch geometry in Kaprekar does not transport to an unrestricted Collatz proof.
- [Peer sorted fibre census](https://github.com/eliottcassidy2000/each-problem/commit/32b9818ae539ace322abc422d4778ce9df62a814) is the distinct-image/multiset register; the pair-of-tents lift keeps unsorted word mass instead.
