# Power-of-two tournament counts modulo 64

Write U(n)=A000568(n)/2^floor(n/2). Let Q(n) count unordered quadruples of *distinct pairwise-coprime positive odd parts* summing to n. For k≥6, n=2^k, and M=n/2−1,
```
U(n) ≡ −2^(k−2) + 4φ(M) + 16(1+Q(n)) mod 64.
```
In particular the normalized extra valuation is at least 6 at n=128 and exactly 5 at n=512. This specializes the [general sixth-bit truncation](https://github.com/eliottcassidy2000/math/commit/fa3559a9d75f1500979dea213c054009ff56c174): both new repeated-pair terms cancel at powers of two. What remains from the four-distinct sector is Q mod 4, not just Q parity. This is no asymptotic or infinitude claim.

## An unweighted parity law for the repeated-three sector

For D≥1 put
```
R(D)=#{1≤a<D : a odd, gcd(a,D)=1, 3∤a(2D−a)}.
```
The pair (a,2D−a) is the other two loops in that sector at n=2D+6. The parity of R(D) is one precisely in the following cases:
1. D is an odd prime power with prime congruent to 3 mod 4;
2. D is a power of two at least 4.

If 3|D, the 3-condition is automatic once gcd(a,D)=1. For odd D the count is φ(D)/2, by reflection a↔D−a switching parity, and for even D it is φ(D), which is even. Half the totient is odd exactly at odd prime powers with prime 3 mod 4 (for D>1), from its product formula.

If 3∤D, the modular condition forces a≡D mod 3. For odd D write a=D−6j; the count becomes coprime positive j≤(D−1)/6. Inclusion–exclusion mod 2 yields the sum of floor((D/d)/6) over d|rad(D). For odd R prime to 3, floor(R/6) mod 2 is (R−1)/2 mod 2: check the four residues mod 12. This is the additive version of the character (−1/R). Summing over divisors cancels if there are two or more distinct primes, and for one prime leaves its character bit. At D=1 the count is zero. For even D=2^e V, V odd, write a=D−3j with j odd (automatic from being a unit). The inclusion–exclusion pairs d and 2d for d|rad(V), leaving floor(2^e(V/d)/3)+floor(2^(e−1)(V/d)/3). This is always even at e=1 by the unit residues mod 6. At e≥2 the parity equals one for each such d, since doubling swaps the residues 2 and 4 mod 6. Hence the sum is odd exactly when V=1 and e≥2. The replay checks the parity law for all D≤10,000.

## Evaluating the surviving sectors at n=2^k

The [normalized Burnside rule](https://github.com/eliottcassidy2000/each-problem/commit/44a1bb4ccafbf6756dcf5cd4bd27ca72c17b5362) admits only c=2 and c=4 below valuation 6: for c≥6 the lower bound binom(c,2)−c/2−v₂(c!) is at least 8. For c=2 all unequal odd loops have gcd 1 (n is a power of two), and equal loops are impossible. Modulo 64 this sector is −Σ_(a<n/2 odd)a^(−2)≡−2^(k−2). In general for s≥3 the sum of the inverse squares of odd a<2^(s−1) is 2^(s−2) mod 2^s. Start at s=3; pairing a with a+2^(s−2) changes the inverse square by 2^(s−1) mod 2^s, and summing those changes gives zero for s≥4. The doubled smaller sum proves the induction. Inverse squares have period 2^(s−1), giving the stated sector at s=6.

For c=4 distinct loops, only pairwise-coprime loops survive and their denominator is 1 mod 4 because the number of parts congruent to 3 mod 4 is even. They contribute 16Q(n). Two repeated pairs have normalized valuation at least n/2 and four equal loops are impossible. For a single repeated length a>1 only a=3 with the other two loops coprime to each other and to 3 can contribute before valuation 6; its contribution is 32R(D), D=n/2−3. Here D≡5 mod 8, so its parity is zero by the parity law, since an odd prime power with prime 3 mod 4 cannot be 5 mod 8.

The (1,1,b,c) sector with b,c>1 distinct has weight 8/(bc) at gcd(b,c)=1 and weight 32 at gcd(b,c)=3. If 3|M the latter multiplicity is φ(M/3)/2, which is even because M/3≡5 mod 8; otherwise there is no contribution. In the coprime sector b+c=n−2≡6 mod 8, and (bc)^(-1) mod 8 is 1 or 5 according as b≡3 or 1 mod 4. The parity of the count of b<M with that latter residue and gcd(b,M)=1 is zero: b=M−2j transforms it to the odd unit j≤(M−1)/2, and inclusion–exclusion gives Σ_(d|rad M) floor((M/d+1)/4) mod 2. On odd residues the floor parity is the character bit for (2/R), so the only possible odd case is a prime power with prime 3 or 5 mod 8; M≡7 mod 8 rules these out. Removing b=1 therefore leaves *odd* parity for the 5-weight. The total coprime split count after removing b=1 is φ(M)/2−1. Finally (1,1,1,n−3) contributes 8/[3(n−3)]≡56 mod 64. Together the coprime and triple-one terms give
```
8[φ(M)/2−1 +4 +7] ≡ 4φ(M)+16 mod 64.
```
This proves the power-of-two congruence.

Fresh archive lenses: [totient supplier parity](https://github.com/eliottcassidy2000/math/commit/9972c5dedc576a725195b49b1f5ea345151f682f) motivates the inclusion–exclusion character split; [dark tournaments and sign](https://github.com/eliottcassidy2000/math/commit/0fddd2f2ac689d426a784b8238c4ab828cdc0432) motivates keeping odd cycle types first; [four-card coprime tags](https://github.com/eliottcassidy2000/math/commit/eddcd52f03d27153d1044b630cc0865b27be10c1) separates a named four-constituent constraint from pair marginals. The prime detector from the previous bit still controls exactly the +3 valuation, but the next two bits genuinely read Q.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const inv=Array.from({length:64},(_,i)=>i%2?Array.from({length:64},(_,j)=>j).find(j=>i*j%64===1):0);
let tests=0;
function bm(n){
 const G=Array.from({length:n+1},()=>new Uint16Array(n+1));
 for(let a=1;a<=n;a+=2)for(let b=a;b<=n;b+=2)G[a][b]=gcd(a,b);
 let sum=0,D=0;
 const add=(p,gap)=>{
  let odd=1;
  for(let i=0;i<p.length;){
   let j=i+1;while(p[j]===p[i])j++;
   for(let d=1;d<=j-i;d++){
    let l=d;while(!(l&1)){gap--;l>>=1;}
    odd=odd*l*p[i]%64;
   }i=j;
  }
  if(gap<6)sum=(sum+2**gap*inv[odd])%64;
 };
 for(let a=1;a<=n-a;a+=2)add([a,n-a],G[a][n-a]-1);
 for(let a=1;4*a<=n;a+=2)for(let b=a;a+3*b<=n;b+=2)for(let c=b;a+b+2*c<=n;c+=2){
  const d=n-a-b-c;
  const g=G[a][b]+G[a][c]+G[a][d]+G[b][c]+G[b][d]+G[c][d];
  if(g===6&&a<b&&b<c&&c<d)D++;
  if(g<11){add([a,b,c,d],g-2);tests++;}
 }
 return [sum,D];
}
const out=[];
for(let k=6;k<=10;k++){
 const n=2**k,M=n/2-1,[actual,D]=bm(n);
 let phi=0;for(let a=1;a<M;a++)if(gcd(a,M)===1)phi++;
 let pred=(-n/4+4*phi+16*(1+D))&63;
 if(actual!==pred)throw Error('congruence');
 out.push({k,D,phi,actual});
}
console.log({tests,out});
```
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;let tests=0;
function flag(D){
 if(!(D&1))return D>=4&&(D&(D-1))===0;
 if(D<3)return false;
 let x=D,p=3;while(p*p<=x&&x%p)p+=2;
 if(x%p)p=x;
 if(p%4!==3)return false;
 while(x%p===0)x/=p;
 return x===1;
}
for(let D=1;D<=10000;D++){
 let R=0;
 for(let a=1;a<D;a+=2){
  const b=2*D-a;
  if(gcd(a,D)===1&&a%3&&b%3)R++;
 }
 if(!!(R%2)!==flag(D))throw Error('D='+D);
 tests++;
}
console.log({tests});
```
