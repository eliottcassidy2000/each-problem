# The seventh normalized Burnside bit: two marked quaternary reads

Let n=2^k, k≥7, M=n/2−1, D=n/2−3. Write U=A000568(n)/2^(n/2), Q for distinct pairwise-coprime odd quadruples of sum n, Q₅ for those whose product is 5 mod 8, and T for distinct odd quadruples of sum n with exactly one pair gcd 3 and the other five gcds 1. Let χ₄,χ₃ be the nontrivial characters on units mod 4 and mod 3. Define E_j(x)=∏_(p|x)(1−χ_j(p)). Then
```
U ≡ −n/4 + 12φ(M)+8E₄(M)+16
    + 16Q + 64(Q₅+T)
    + 16·1_[3|M] φ(M/3)
    + 32K                      (mod 128),
K ≡ 3(φ(D)/2+χ₃(D)E₃(D))     (mod 4).
```
The new feature is a joint product-character and marked gcd-3 correction. Both can be read from tagged pair banks, without listing four-tuples, but not from an untagged two-loop scalar.

## Power-of-two simplification

Use the two- and four-loop truncation modulo 128 (the c≥6 valuation floor is 8). The two-loop term at n is −n/4 by the [power-of-two half-sum rule](https://github.com/eliottcassidy2000/each-problem/commit/90103923ff489a48310166518745963c833afc01). For n−2=2M, the inverse of a(n−2−a) is 1 or 5 modulo 16 as odd a is 3 or 1 mod 4, because the denominator is 1−(a+1)^2 mod 16. Let J count odd coprime a<M of the second type. The substitution a=M−2j and Möbius inversion give J=Σ_(d|rad M) μ(d) floor((M/d+1)/4)=(φ(M)+E₄(M))/4. Consequently C(n−2)≡3φ(M)/2+E₄(M) mod 16. Its coefficient is 8. The triple-one correction to the split a=1 is 8/[3(n−3)]−8/(n−3)≡−48(n−3)≡16 mod 128.

The gcd-3 split of n−2 contributes 32C(2M/3) when present, which is 16φ(M/3) modulo 128 since C(2m)≡φ(m)/2 mod 4 for odd m. The repeated-three sector contributes 32K, where K counts unordered odd coprime a+b=2D with 3 not dividing ab. This is the number of j≤(D−1)/6 coprime to D, by a=D−6j. For units R mod 6, floor((R−1)/6)=(R−3+2χ₃(R))/6. Hence K=(φ(D)+2χ₃(D)E₃(D))/6 exactly. Finally the distinct quadruple denominators are their own inverses mod 8. With all pair gcds 1 the normalized weight starts at 16; the product is either 1 or 5 mod 8, because it is 1 mod 4. With one pair gcd 3 the normalized weight is 64 and the odd denominator is immaterial. These account for the displayed marked correction.

## Pair bank for the marked terms

Extend the [three-matching coprime K4 dictionary](https://github.com/eliottcassidy2000/math/blob/c3c2ca7ad8d08d42a1b0beb7924e39428f9d0a55/research/lagrange-a000568-four-coprime-loops-pair-dictionary.md). For even s and squarefree d, mark the unordered unequal odd coprime pairs of sum s whose product is divisible by d. Write A_d(s) for their count, W_d(s) for the sum of their products, and V_d(s) for the sum of their squared products. The weighted P=Σ_abcd over the coprime quadruples is reconstructed by the same divisor contraction:
```
3P =
 Σ_(s<n/2 even) [Σ_d μ(d) W_d(s) W_d(n−s) − E_s]
 + Σ_d μ(d) (W_d(n/2)^2−V_d(n/2))/2 .
```
Take a bank to be empty at odd or inadmissible s. Here E_s=(s−1)(n−s−1) if both sums are at least 4 and their minus-one values are coprime, else 0. This subtracts the one possible shared length, 1, in the unequal-sum banks. The equal-sum term chooses distinct pairs; such pairs cannot share a length. Each true quadruple has three matchings. Thus P mod 8 (equivalently Q+4Q₅ mod 8) uses W,V mod 16, not an individual quadruple scan.

For T let G_d(s) be the count of the tagged unequal odd pairs of sum s with gcd exactly 3 (instead of 1). Then exactly
```
T = Σ_(s even) Σ_d μ(d) G_d(s) A_d(n−s).
```
The exceptional edge chooses its own matching uniquely, so there is no factor three or equal-sum symmetry correction. The cross product gcd test both enforces the other four edges and prevents any shared vertex length because the exceptional pair has both parts divisible by 3. This is a literal marked-pair observer, not a reduction to the unmarked spectrum. The finite replay verifies both U and T at k=7,…,10.

Archive lenses: [Newton trace echoes](https://github.com/eliottcassidy2000/math/commit/32b4c109a71562ba5247d0a556dc8429f7a4e54f) motivate keeping the squared-product moment; [square-sum moment tower](https://github.com/eliottcassidy2000/math/commit/524f9ee060fef9348ae61c679773bcebf343ee92) separates product and count; [marked insertion](https://github.com/eliottcassidy2000/math/commit/1e448c9e99271956c20b6ac13723919d9aac9056) motivates distinguishing the unique bad edge before counting matchings. No prime-infinitude or Hamilton-spectrum conclusion follows.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function fac(M){let n=M,phi=M,E4=1,E3=1;for(let p=2;p*p<=n;p++)if(n%p===0){phi=phi/p*(p-1);while(n%p===0)n/=p;E4*=p%4===1?0:2;E3*=p%3===1?0:2;}if(n>1){phi=phi/n*(n-1);E4*=n%4===1?0:2;E3*=n%3===1?0:2;}return {phi,E4,E3};}
const out=[];
for(let k=7;k<=10;k++){
 const n=2**k,M=n/2-1,D=n/2-3;
 const G=Array.from({length:n+1},()=>new Uint16Array(n+1));
 for(let i=1;i<n;i+=2)for(let j=i;j<n;j+=2)G[i][j]=gcd(i,j);
 const inv=Array.from({length:128},(_,a)=>a%2?Array.from({length:128},(_,b)=>b).find(b=>a*b%128===1):0);
 let Q=0,Q5=0,T=0,U=0,Tbank=0;
 function add(p,e){let den=1;for(let i=0;i<p.length;){let j=i+1;while(p[i]===p[j])j++;for(let z=1;z<=j-i;z++){let l=z;while(!(l&1)){l>>=1;e--;}den=(den*p[i]*l)&127;}i=j;}if(e<7)U=(U+pow(e)*inv[den])&127;}
 const pow=e=>1<<e;
 for(let a=1;a<n-a;a+=2)add([a,n-a],G[a][n-a]-1);
 for(let a=1;4*a<=n;a+=2)for(let b=a;a+3*b<=n;b+=2)for(let c=b;a+b+2*c<=n;c+=2){
  const d=n-a-b-c,g=G[a][b]+G[a][c]+G[a][d]+G[b][c]+G[b][d]+G[c][d];
  if(a<b&&b<c&&c<d){
   if(g===6){Q++;if((a*b*c*d)%8===5)Q5++;}
   if(g===8)T++;
  }
  if(g<=11)add([a,b,c,d],g-2);
 }
 for(let a=3;a<n;a+=6)for(let b=a+6;a+b<n;b+=6)if(G[a][b]===3){
  for(let c=1;c<n-a-b-c;c+=2){
   const d=n-a-b-c;
   if(G[c][d]===1&&gcd(a*b,c*d)===1)Tbank++;
  }
 }
 const {phi,E4}=fac(M),fD=fac(D),K=3*(fD.phi/2+(D%3===1?1:-1)*fD.E3);
 const pred=(-n/4+12*phi+8*E4+16+16*Q+64*(Q5+T)+(M%3===0?16*fac(M/3).phi:0)+32*K)&127;
 if(U!==pred||T!==Tbank)throw Error('replay');
 out.push({k,U,Q,Q5,T,Kmod4:K&3});
}
console.log(out);
```
