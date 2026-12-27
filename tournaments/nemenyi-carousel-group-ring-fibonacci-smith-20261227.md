# Transfer 623 — S67f: exact Smith refinement of the group algebra Fibonacci determinant

[Archive S67f](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a) sought a proof of det(I+e_S e_S*)=(1+m^2) F_n^2. This extends to an integral cokernel calculation for every odd n=2m+1, n>=3.

Write g for cyclic shift, h=g^m a generator, A=sum_(i=1)^m g^i, C=2+h+h^-1. Put P(h)=1+h+...+h^(n-1), d=1+m^2, F=F_n. Direct multiplication (or the finite geometric sum at every nontrivial n-th root) gives
`AA* C= I+(n-2)P`.
Indeed g=h^-2; on nontrivial roots the ratio (1-h)(1-h^-1)/[(1-g)(1-g^-1)] equals C^-1, and the constant mode gives 4m^2=1+(n-2)n. C is integral unimodular on the augmentation lattice Lambda: det(I+h)=2 for odd n, det C=4 and its constant eigenvalue is 4.

Identify Lambda with Z[h]/P via multiplication by h-1. Therefore
`Lambda/(I+AA*)Lambda = Z[h]/(P(h),h^2+3h+1)`.
In the quadratic ring R=Z[h]/(h²+3h+1), h is a unit, h+h^-1=-3, and
`P(h)=h^m * (1+sum_(j=1)^m (h^j+h^-j))=(-1)^m F_n h^m`.
The last identity follows by the recurrence trace(h^j)=(-3)trace(h^(j-1))-trace(h^(j-2)), or substituting h=-phi². Hence the augmentation cokernel is exactly (Z/F)^2, with no other factors.

The full cokernel has a three-generator presentation: two augmentation generators of order F and one constant-sum generator u (the class of e0) with relation d u + delta=0. After the augmentation C change, delta corresponds to
`[(n-2)P+1-m² C]/(h-1)` in R/F. Numerator vanishes at h=1, so the Laurent quotient is integral. This follows by taking (I+AA*)e0-d e0, multiplying by C, using the full identity and identifying Lambda through h-1. Write delta=a+bh. The Smith invariants are g0,F,Fd/g0, where g0=gcd(F,d,a,b), by the gcd of 1x1 and 2x2 minors of the triangular three-generator presentation.

This reduces to a closed arithmetic formula: set g0=gcd(F,d) with all factors of 5 removed. Indeed modulo gcd(F,d), (h-1)delta=-d C=0 because P=0 and C=-1; multiplication by h-1 has determinant 5, so delta vanishes on every primary part prime to 5. If 5 divides gcd(F,d), then n is divisible by 5 (Fibonacci recurrence modulo 5). Over F5 the quadratic relation is (h-1)^2. The quotient polynomial delta has derivative at h=1 equal to ((n-2)P''(1)-m² C''(1))/2 ≡ -m² !=0 mod5 (P''(1)=n(n-1)(n-2)/3, C''(1)=2), so at least one coefficient is not divisible by 5. This removes the entire common 5-primary part from g0.

Thus the full group is
`Z/g0 ⊕ Z/F_n ⊕ Z/(F_n(1+m²)/g0)`
(trivial factors omitted). Its size recovers the archived determinant. Examples: n=5 gives Z/5 ⊕ Z/25, n=9 gives Z/17 ⊕ (Z/34)^2, n=15 gives Z/2 ⊕ Z/610 ⊕ Z/15250. Exact Laurent coefficient reduction and three-by-three determinantal divisors checked at all 40 odd n=3,...,81:
```json
[{"n":3,"F":"2","d":"2","a":"0","b":"0","gcd":"2","inv":["2","2","2"]},{"n":5,"F":"5","d":"5","a":"-1","b":"-4","gcd":"5","inv":["1","5","25"]},{"n":9,"F":"34","d":"17","a":"0","b":"-17","gcd":"17","inv":["17","34","34"]},{"n":15,"F":"610","d":"50","a":"-406","b":"-254","gcd":"10","inv":["2","610","15250"]},{"n":25,"F":"75025","d":"145","a":"-30126","b":"-45044","gcd":"5","inv":["1","75025","10878625"]},{"n":27,"F":"196418","d":"170","a":"-136","b":"-34","gcd":"34","inv":["34","196418","982090"]},{"n":35,"F":"9227465","d":"290","a":"-5536711","b":"-3691044","gcd":"5","inv":["1","9227465","2675964850"]},{"n":39,"F":"63245986","d":"362","a":"-25298684","b":"-37947664","gcd":"2","inv":["2","63245986","11447523466"]},{"n":45,"F":"1134903170","d":"485","a":"-453961656","b":"-680941999","gcd":"5","inv":["1","1134903170","550428037450"]},{"n":51,"F":"20365011074","d":"626","a":"-16292009360","b":"-4073002340","gcd":"2","inv":["2","20365011074","6374248466162"]},{"n":55,"F":"139583862445","d":"730","a":"-83750318051","b":"-55833545124","gcd":"5","inv":["1","139583862445","101896219584850"]},{"n":63,"F":"6557470319842","d":"962","a":"-1311494064738","b":"-5245976256066","gcd":"26","inv":["26","6557470319842","242626401834154"]},{"n":65,"F":"17167680177565","d":"1025","a":"-6867072071846","b":"-10300608106744","gcd":"5","inv":["1","17167680177565","17596872182004125"]},{"n":75,"F":"2111485077978050","d":"1370","a":"-1266891046787926","b":"-844594031191494","gcd":"10","inv":["2","2111485077978050","1446367278414964250"]}]
```
The actual n-site operator here is not the Laplacian critical group. Golden recurrence controls the augmentation norm, while the marked constant-sum extension isolates the one exceptional ramified prime 5. The earlier asymptotic factorial normalization rules out interpreting raw log H/n as the quadratic regulator.
