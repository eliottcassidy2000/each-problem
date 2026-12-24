# Euler's 641 seam with independently moving exponents (S5994)

Pinned source: [Fermat square-torus Euler seams](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fermat_square_torus_euler_seams_20261209/README.md), which classified the synchronized equation m=a·2^r+1=a^D+2^(Ds), even D. The neighboring [moving Farey seam S5993](https://github.com/eliottcassidy2000/each-problem/commit/e9382da9fa5bc4c680eb312131f3f149629edfef) classified every carry below one million. Here drop the synchronization completely, allowing the odd-power exponent and dyadic exponent to move independently.

**Theorem.** Let a>1 be odd, D≥2 and b,r≥1 arbitrary integers. Suppose

m=a·2^r+1=a^D+2^b.

If m divides any Fermat number, then necessarily (a,D,b,r,m,n)=(5,4,4,7,641,5). The restriction D even and b divisible by D in the archived theorem is unnecessary for this Fermat-divisor conclusion. Indeed odd D≥3 admits no solution at all. If the affine sign is instead −1, no positive proper Fermat divisor is possible in this template. This is a complete exclusion of the relaxed mixed exponent witness class, not of all possible Fermat factors.

## 1. Valuation classification before testing Fermat membership

The defining identity reads a(2^r) = (a^D−1)+2^b, and reducing it mod a gives a | 2^b−1.

If D is odd and ≥3, v2(a^D−1)=v2(a−1). For r<b this forces a≥2^r+1, contrary to a^(D−1)<2^r. For r=b the geometric sum (a^D−1)/(a−1) must be 2^r, but is odd and >1. For r>b the valuation gives a≡1 mod 2^b, contrary to a|2^b−1 and a>1. Thus all three cases fail.

Let D be even, j=v2(D)≥1. The valuation formula v2(a^D−1)=v2(a−1)+v2(a+1)+j−1 implies one neighbor has valuation exactly one and the other valuation v2(a^D−1)−j.

* For r<b and D≥4 this yields r≥j+2 and a≥2^(r−j)−1, while a^(D−1)<2^r. Already at r=j+2 the inequality is impossible (3^(D−1)>2^(j+2), since 3^(D−1)>4D for D≥4), and every subsequent increment more than doubles the left bound.
* For r=b and D≥4 the geometric sum must be a power of two, but if 4|D it contains a²+1>2 of 2-valuation one; otherwise D=2d for odd d>1 it contains the odd factor 1+a²+...+a^(2d−2)>1.
* For r>b put K=2^(b−j), so b≥j+2, a≡±1 mod K, and a≥K−1. Writing c=(2^b−1)/a gives c≡±1 mod K. If b≥2j+1, then K>2^j+1, c≤2^j+(2^j−1)/(K−1)<2^j+1. Thus c=1 and a=2^b−1, whose a^D−1 valuation is b+j>b, contradiction.

Consequently D≥4 must be even, r>b, and

j+2≤b≤2j.

This was the hidden inequality in the synchronized proof: when b=Ds it leaves only j=2,b=4. In the relaxed template b can be smaller than D, so another argument is needed.

## 2. The order mark supplies the missing restriction

For a Fermat divisor m>1, the order of 2 modulo m is exactly 2^(n+1): its 2^n power is −1. Raise a2^r≡−1 mod m to even D and use a^D≡−2^b, obtaining 2^(Dr+b)≡−1 mod m. Hence n=v2(Dr+b).

If j≥3, b≤2j<2^j, so v2(b)<j and n=v2(b). Therefore 2^n≤b. But m=a^D+2^b>2^b+1≥F_n. This is impossible. j=1 was excluded by the incompatible inequalities j+2≤b≤2j. Thus only j=2,b=4 remains, with D=4d (d odd) and a|15, a∈{3,5,15}. The equation is

2^r=a^(D−1)+15/a.

The a=15 case is impossible because the odd exponent D−1≥3 makes 15^(D−1)+1 contain the factor 15+1 and a nontrivial odd quotient.

For a=3, put k=D−1≡3 mod8. If D≥12, then k≥11 and r≥6. Mod64, 3^k≡−5 forces k≡11 mod16 (powers 3^3 and 3^11 distinguish the only two k residues). Mod17, 3^11=7, so 2^r≡12, impossible since 12^8≡−1 mod17 but 2^8≡1. Thus D=4, r=5, m=97, and n=v2(24)=3; 97 does not divide F3.

For a=5, again k=D−1≡3 mod8. If D≥12, r≥8, hence 5^k≡−3 mod256. The order of 5 mod256 is 64 (5^32≡129, 5^64≡1), and 5^35≡−3. Thus k≡35 mod64. **Euler's own factor 641 closes the relaxed seam:** 5^64≡2^64≡1 mod641, yet 5^35+3≡519 and 519^64≡−1. No power of 2 has that residue. This excludes every larger D without a height cutoff. Only D=4, r=7 survives; m=641 and n=v2(32)=5. The usual Euler verification is direct from 2^32≡−1 mod641, or (2^7·5)^4=1≡−2^32.

All modular exclusions here are elementary exact identities; the classical small exponential equations are not claimed to be novel. Their combination with the Fermat order mark closes the independently varying exponents, rather than the original synchronized family alone.

## 3. Square case and signed affine leg

For D=2, r=b gives a=2^b−1. If r<b then r≥3, a≡±1 mod 2^(r−1), a<2^r, and exact valuation r forces a=2^(r−1)±1 (the endpoint 2^r−1 has too high valuation). Substitution gives b=2(r−1). If r>b then b≥3 and the cofactor argument applies with j=1, impossible. For r=b, n=v2(3b)=v2(b) and 2^n≤b, but m>2^b+1. For r<b, n=v2(4r−2)=1 while m>5. Thus no square family yields a Fermat divisor, even when b is not assumed even.

For the variant m=a2^r−1=a^D+2^b, any divisor of a Fermat number of index n≥1 has m≡1 mod4 (the order condition modulo its odd prime factors rules out primes 3 mod4 for n≥1). If r≥2 the affine expression is −1 mod4, impossible. If r=1 then 2a−1<a²≤a^D+2^b. F0=3 has no such candidate either. If a=1 in the original plus template, r=b and the order condition forces the entire Fermat number, never a proper factor.

## Exact controls

630,000 finite independent exponent triples (2≤D≤64, odd 3≤a≤501, 1≤b≤40) were checked by divisibility and the exact power-of-two test. Only the archived D2 families and the two D4 examples occur, with only 641 dividing the Fermat rung selected by the order. This is a control rather than the proof.

```js
const pow=(a,e,m)=>{let r=1;while(e){if(e%2)r=r*a%m;a=a*a%m;e=Math.floor(e/2)}return r};
if(pow(3,11,17)!==7||pow(12,8,17)!==16||pow(5,32,256)!==129||pow(5,64,256)!==1||pow(5,35,256)!==253||pow(5,64,641)!==1||pow(2,64,641)!==1||pow(5,35,641)!==516||pow(519,64,641)!==640)throw Error("modular seam");
let tests=0,hits=[],fer=[];
for(let D=2;D<=64;D++)for(let a=3;a<=501;a+=2){const A=BigInt(a),v=A**BigInt(D);
 for(let b=1;b<=40;b++){tests++;let m=v+(1n<<BigInt(b));if((m-1n)%A)continue;let z=(m-1n)/A;if(z<2n||(z&(z-1n)))continue;
 let r=z.toString(2).length-1,K=BigInt(D*r+b),nn=0;while(!(K&1n)){K>>=1n;nn++}
 if(D>=3)hits.push([D,a,b,r]);
 if(nn<=15){let N=(1n<<BigInt(1<<nn))+1n;if(N%m===0n)fer.push([D,a,b,r,String(m),nn]);}
 }}
console.log(tests,hits,fer);
```

## Structural transfer

The source's two scalar readings were not actually independent: one missing operation-specific mark was the exponent of the order of 2. Restoring that mark removes all high v2(D) sectors at once, even though the original synchronized equation has been relaxed. The remaining two small charts are killed by the older Fermat prime 17 and the Euler factor 641 themselves; this is a concrete recursive constraint on a particular witness family, not a count of five Platonic solids. In the 1/8 multiplication-table wedge language, retaining the signed modular order makes two separately permissible congruences incompatible on a single physical address. The old 20–41–42 factor relation and F=U+S repeated-prime board similarly compare divisor sums with actual multiplicative orders rather than equating them. The recent peer exact contact-rank bound and saturated triangle repair use the same tactic: keep the named multiplicative obstruction before taking a quotient. This result says a successful next Fermat factor construction must change more than either exponent or the affine sign in Euler's recipe.
