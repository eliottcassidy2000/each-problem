# Five normalized binary bits of actual unrooted A000568

This extends the [three-bit S257 formula](https://github.com/eliottcassidy2000/each-problem/commit/8062615e29149697b9c1a6e769c9a83e816c2615). Write V_n for ordinary unlabeled tournaments and w=floor(n/2). All odd denominators are inverted in Z/32Z. The following formulas hold at every odd n≥5 and even n≥8.

For odd n define T_0(n) the unordered DISTINCT odd triples summing to n with all pairwise gcds one, and T_1(n) the distinct triples with precisely one pair gcd 3, other two gcds 1. Put b=n−6. Then

V_n/2^w ≡ 1/n + 2/(n−2) + 4 Σ_{(a,c,d)∈T_0} 1/(acd)
+ 8·1_{b>0,3∤b}/(9b) + 16 |T_1|  (mod 32),

where the term with b is omitted when its condition fails.

For even n, let P_g(n) be the unordered DISTINCT odd pairs summing to n with gcd g, and Q(n) distinct pairwise-coprime odd quadruples summing to n. Let R(n) be the distinct coprime odd pairs a<c with a+c=n−2 and a≥3. Then

V_n/2^w ≡ Σ_{g=1,3,5} 2^(g−1) Σ_{(a,b)∈P_g} 1/(ab)
+8/(3(n−3)) +8 Σ_{(a,c)∈R} 1/(ac)
+16|Q(n)| +16·1_{n=8}+8/25·1_{n=10} (mod32).

These are actual five binary digits of the normalized ordinary count, not a claim of exact valuation if the residue is zero. At odd n the earlier exact valuation remains w. Reducing either formula modulo8 recovers S257.

## Proof by literal partition tariffs

Burnside sums over odd-part partitions λ, term 2^b/z with b=(n−c)/2+Σ_i<j gcd(λ_i,λ_j), z=∏ l^{m_l}m_l!, c=#parts. v₂(z)≤v₂(c!). For odd c≥5 the normalized lower valuation is (1−c)/2+binom(c,2)−v₂(c!)≥5 (at c=5 it is 8−3); for even c≥6 it is −c/2+binom(c,2)−v₂(c!)≥8. The lower bounds increase thereafter. Hence consider only c=1,3 on odd n and c=2,4 on even n.

Odd: c=1 gives 1/n. For c=3 with distinct parts, normalized valuation is Σgcd−1. The sum is odd, so only sums 3 and 5 survive. The former gives 4/(acd); the latter is a unique gcd-three pair giving 16. For exactly two repeated parts a,a,b, valuation a+2gcd(a,b)−2. Only a=1 (the term 2/(n−2)) or a=3 with gcd=1 (the term 8/(9b)) survive. Three equal parts a≥3 have valuation 3a−2≥7.

Even: distinct c=2 has normalized term 2^(gcd−1)/(ab), so only gcd1,3,5 contribute. Equal odd parts a,a have valuation a−2: among even n≥8 only a=5 gives a contribution below 5, equal to 8/25 at n=10. At c=4, the minimum pre-denominator valuation is 4; each gcd increase costs an even number. Distinct parts survive only when pairwise coprime, giving 16. A repeated pair with two other distinct parts has factorial cost one bit, so it survives only at minimal gcds, i.e. (1,1,a,c), gcd(a,c)=1, 3≤a<c, giving 8/(ac). A repeated triple with the other part distinct has factorial cost one and survives only as (1,1,1,n−3), giving 8/(3(n−3)). Two repeated pairs have factorial cost two; the smallest extra gcd charge is two, uniquely (1,1,3,3), giving 16 at n=8. All-four-equal at n≥8 has odd part ≥3 and is too deep. This exhausts the surviving types.

An extra simplification modulo16: products of three odd parts summing to odd n equal +1 mod4 if n≡3, −1 otherwise. Hence the odd distinct coprime sum becomes ±4|T_0| mod16. At even n, |R|+1=φ(n−2)/2 (remove the pair with a=1), so the two repeated-one terms combine to 8·φ(n−2)/2 mod16.

## Independent exact replay

85 normalized counts (n=5…90 excluding 6), 2,140,102 odd partition terms. Direct modular evaluation uses each term's exact valuation and odd denominator inverse, not approximate counts. All match. Examples n=5,…,16 excluding6: 3,25,14,3,30,17,26,31,11,21,4 modulo32 respectively.

```js
console.log((function(){
const gcd=(a,b)=>b?gcd(b,a%b):a,inv=a=>{a=((a%32)+32)%32;for(let i=1;i<32;i+=2)if(a*i%32===1)return i;throw Error("even")};
function actual(n){let sum=0,ct=0;function go(rem,lo,p){if(!rem){ct++;let b=p.reduce((s,v)=>s+(v-1)/2,0),z=1,tw=0,counts={};for(let i=0;i<p.length;i++){for(let j=0;j<i;j++)b+=gcd(p[i],p[j]);z=z*p[i]%32;counts[p[i]]=(counts[p[i]]||0)+1}for(let c of Object.values(counts))for(let j=1;j<=c;j++){let t=j;while(t%2===0){tw++;t/=2}z=z*t%32}let k=b-tw-Math.floor(n/2);if(k<0)throw Error("neg");if(k<5)sum=(sum+(1<<k)*inv(z))%32;return}for(let a=lo;a<=rem;a+=2)go(rem-a,a,[...p,a])}go(n,1,[]);return [sum,ct]}
function pred(n){let s=0;if(n%2){s=inv(n)+2*inv(n-2);let d=n-6;if(d>0&&d%3)s+=8*inv(9*d);for(let a=1;a<n;a+=2)for(let b=a+2;b<n-a;b+=2){let c=n-a-b;if(c<=b)continue;let t=gcd(a,b)+gcd(a,c)+gcd(b,c);if(t===3)s+=4*inv(a*b*c);if(t===5)s+=16}}
else{for(let a=1;a<n/2;a+=2){let b=n-a,g=gcd(a,b);if(g<=5)s+=(1<<(g-1))*inv(a*b)}if(n===10)s+=8*inv(25);s+=8*inv(3*(n-3));for(let a=3;a<(n-2)/2;a+=2){let b=n-2-a;if(gcd(a,b)===1)s+=8*inv(a*b)}if(n===8)s+=16;
for(let a=1;a<n;a+=2)for(let b=a+2;b<n-a;b+=2)for(let c=b+2;c<n-a-b;c+=2){let d=n-a-b-c;if(d<=c)continue;if([gcd(a,b),gcd(a,c),gcd(a,d),gcd(b,c),gcd(b,d),gcd(c,d)].every(x=>x===1))s+=16}}
return s%32}
let checked=0,terms=0,examples=[];for(let n=5;n<=90;n++){if(n===6)continue;let [a,c]=actual(n),b=pred(n);if(a!==b)throw Error([n,a,b]);checked++;terms+=c;if(n<=16)examples.push([n,a])}return {checked,terms,examples}
})())
```

Archive lenses: [prime-cycle polynomial](https://github.com/eliottcassidy2000/math/commit/c67c791457936ca4b64d291ef0e780fe22077cf2), [named 2-adic endpoint register](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), and [Pascal binary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9). The marked-root formulas suppress different partitions and are not the unmarked count. No complete varying-depth binary formula claimed.
