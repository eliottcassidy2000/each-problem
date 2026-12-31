# The third and fourth normalized 2-adic digits of unlabeled tournament counts

Extends the reviewed [Burnside valuation and mod-4 theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/dc381e488566343a6e9848084ae97453c3a1bacb). Let A_n=a(n)/2^floor(n/2), where a(n) counts unlabeled tournaments. Inverses below mean inverses of odd integers modulo 16. Write phi for Euler totient, and U(n)=prod_{p|n}(1-p). We work in the 2-local rational ring.

**Even n>=8.** Put
S(n)=sum_{1<=a<n/2, gcd(a,n)=1} (a(n-a))^(-1) mod16.
Then
A_n = S(n) + 1_{3|n} 2 epsilon(n/3) phi(n/3) + 4 phi(n-2) + 8 1_{n=10} (mod16),
where epsilon(m)=+1 for m=2 mod4 and −1 for m=0 mod4.

This is a one-dimensional totient/prime-unit sum, not a Burnside partition enumeration. In fact
S(n) = n(n phi(n)-U(n))/12 + 8 J(n) (mod16),
where J counts unordered coprime pairs a+b=n with ab=3 or5 mod8. For the mod8 residue the correction disappears:
A_n = n(n phi(n)-U(n))/12 + 2 1_{3|n} phi(n/3) (mod8).
The rational-looking quotient is an exact integer: it is the unordered coprime pair-product sum.

Consequently, for every even n>=8, put t=v2(phi(n)). If t<=3 then v2(a(n))=n/2+t−1 exactly. If t>=4, then v2(a(n))>=n/2+3. Thus the additional third low bit is also completely determined by the totient's own valuation. The fourth bit has a genuine neighboring-totient correction, not simply the same extrapolation.

**Odd n>=5.** Let C(n) count unordered triples of *distinct*, pairwise coprime positive odd integers adding to n. Then
A_n = n^(-1)+2(n−2)^(-1)+4 epsilon_o(n) C(n)+8 1_{n>=7,3 does not divide n} (mod16),
where epsilon_o(n)=+1 when n=3 mod4, −1 when n=1 mod4. Mod8, drop the final term and the sign on 4C(n).

## Proof

For odd-cycle partition with t parts, normalized exponent before the repeated-length factorial loss is E−floor(n/2), with E=(n−t)/2+sum_{i<j} gcd(l_i,l_j). Let delta be sum(gcd−1). For even t this exponent equals t(t−2)/2+delta, for odd t equals (t−1)^2/2+delta. Subtract v2(prod m_l!)<=v2(t!). Thus even t>=6 and odd t>=5 vanish modulo16 by the earlier bound.

Even t=2, distinct lengths: normalized term 2^(gcd−1)/(ab). Only gcd1 or3 survives mod16. Coprime gives S; gcd3 gives 4/(9 a'b') with a'+b'=n/3 and gcd(a',b')=1, so modulo16 each contributes 4 epsilon(n/3). The number of pairs is phi(n/3)/2 (n>=8, if 3 divides n then n/3>=4). Equal lengths l=n/2 odd have exponent l−2 after dividing by 2!, hence only n=10 contributes 8. (n6 is excluded.)

Even t=4, baseline exponent 4. Distinct parts vanish; repeated odd length>=3 adds at least two to delta and factorial loss cannot retain the mod16 term, unless all four coincide, where the gap is much larger (n>=8 implies common length>=3 in that case). More explicitly: multiplicity patterns 2+1+1, 2+2, 3+1 lose respectively 1,2,1 bits; if a nontrivial length repeats, delta>=2; all vanish. If only repeated length is 1, precisely (1,1,a,b) with distinct a,b>=3 coprime and (1,1,1,n−3) contribute 8 each. Count the former by phi(n−2)/2−1, the latter contributes one. Thus correction 4 phi(n−2) modulo16.

Odd t=1 yields n^−1. t=3 baseline2: distinct parts contribute 4/(abc) only when pairwise coprime. Their product mod4 equals epsilon_o(n), because the parity of the number of 3-mod4 parts is determined by their sum. The equal ones type (1,1,n−2) contributes 2/(n−2). A repeated length>=3 adds at least2 to delta; only (3,3,n−6) with n>=7 and 3 not dividing n contributes 8 mod16. Three equal parts n>=5 necessarily each>=3 with much higher exponent.

For S(n), every odd x obeys x^−1=x if x=1 or7 mod8, x^−1=x+8 if x=3 or5 mod8 (mod16). Thus S differs from the unordered sum of ab by 8J. By inclusion-exclusion on divisors of n, sum_{a unit} a=n phi(n)/2, sum_{a unit}a²=n² phi(n)/3+n U(n)/6. Halving sum a(n−a) proves the stated integer formula. Its exact 2-adic valuation is t−1: v2(U)=t−v2(n)+1, so n phi(n) has strictly higher valuation than U; the denominator12 has valuation2. The gcd3 correction in mod8 has valuation >=t (if v3(n)=1, v2(phi(n/3))=t−1; otherwise t). Therefore when t<=3 the residue gives exact t−1; otherwise it gives at least3.

## Exact replay

A literal enumeration of all odd partitions for 5<=n<=80 excluding n6, with odd denominators inverted modulo16 and powers below four retained, verified both formulas on 75 orders (826,594 partition contributions). This is a check of the general proof, not its basis.
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;let checks=0;
const inv=x=>{x=(x%16+16)%16;for(let y=1;y<16;y+=2)if(x*y%16===1)return y;throw Error(x)};
function burn(n){let total=0,part=[];function rec(left,min){if(!left){let E=(n-part.length)/2,den=1,v=0;for(let i=0;i<part.length;i++)for(let j=0;j<i;j++)E+=gcd(part[i],part[j]);for(let i=0;i<part.length;){let j=i+1;while(j<part.length&&part[j]===part[i])j++;for(let k=1;k<=j-i;k++){let q=k;while(q%2===0){q/=2;v++}den=den*q*part[i]%16}i=j}const add=E-Math.floor(n/2)-v;if(add<4){if(add<0)throw Error(n);total=(total+2**add*inv(den))%16;}checks++;return}for(let j=min;j<=left;j+=2){part.push(j);rec(left-j,j);part.pop()}}rec(n,1);return total}
function phi(n){let s=0;for(let a=1;a<=n;a++)if(gcd(a,n)===1)s++;return s}
function predicted(n){let x=0;if(n%2){let C=0;for(let a=1;a<n;a+=2)for(let b=a+2;b<n;b+=2){let c=n-a-b;if(c<=b)break;if(gcd(a,b)===1&&gcd(a,c)===1&&gcd(b,c)===1)C++}x=inv(n)+2*inv(n-2)+(n%4===3?4:-4)*C+((n>=7&&n%3!==0)?8:0);}else{let S=0;for(let a=1;a<n/2;a+=2)if(gcd(a,n)===1)S+=inv(a*(n-a));x=S+(n%3===0?((n/3)%4===2?2:-2)*phi(n/3):0)+4*phi(n-2)+(n===10?8:0)}return (x%16+16)%16}
for(let n=5;n<=80;n++){if(n===6)continue;const a=burn(n),b=predicted(n);if(a!==b)throw Error(JSON.stringify({n,a,b}));}console.log(checks);
```
Historical lenses: [odd-part Burnside filter](https://github.com/eliottcassidy2000/math/commit/5e8fdfd5363869bba6567c09b2caa0463335fa72), [higher orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f). The new fourth digit retains which near-leading repeated cycles actually contribute; no assertion of unrestricted full count reconstruction, graph factorization, or Chan–Pak.
