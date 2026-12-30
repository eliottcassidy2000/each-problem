# Transfer 700 (index 5347, kind-pasteur S26): correlated 7/19 prime-power sieve in the exact-pair clock

Read [the audited chronological S26 source](https://github.com/eliottcassidy2000/math/commit/2887ba544e10e5f7067cd41a26618ba7ab0cb9ac), especially THM-5151 (7),(8). Its exact tournament clock with M=TT3 is

    H(r,k)=1620*9280^r*2^(r-k)*3^k+317^r, 0<=k<=r.

The single-prime residue of the archive extends to a correlated two-prime sieve (not a prime-existence result).

For p=7 or 19 divide by 317^r, writing H/317^r=1+1620 B^r A^k with A=3/2, B=18560/317. These are units at both primes. Mod 7, (A,B,1620)=(5,5,3), ord(5)=6 and -1/3=5^4. Thus 7 divides H iff r+k=4 mod6. Mod 19, (A,B,1620)=(11,10,5), ord(11)=3, ord(10)=18, 10^6=11, and -1/5=10*11=15 (check: 5*15=75=-1 mod19). Consequently 19 divides H iff r=1 mod6 and k+(r-1)/6=1 mod3. In particular the simultaneous 7/19 congruence is possible iff r=7 mod18. (At r=1 mod6 the 7 root has k=3 mod6.)

The exact prime-power orders are
    ord_(7^a)(A)=6*7^(a-1),
    ord_(19^b)(A)=3*19^(b-1).
Indeed 3^6-2^6=665 has 7-valuation one and 3^3-2^3=19 has 19-valuation one. The elementary LTE formula or binomial lifting proves these orders for all a,b>=1. At 7 the ratio generates the whole unit group. At 19 its power subgroup consists exactly of the units whose residue lies in the mod-19 order-three subgroup: both sets have size 3*19^(b-1). Thus for every fixed r the roots at 7^a form exactly one residue class modulo its order; at 19^b they form one iff r=1 mod6, otherwise none. Each residue lifts uniquely from one prime-power order to the next (the new order is p times the old one). Their compatibility by CRT depends only on k mod3, because gcd(6*7^(a-1),3*19^(b-1))=3. Hence simultaneous divisibility occurs exactly when r=7 mod18, then in one class modulo 6*7^(a-1)*19^(b-1).

For fixed r the exact periodic density of k marked composite by 7^a or 19^b is
    1/(6*7^(a-1))
    + [r=1 mod6]/(3*19^(b-1))
    - [r=7 mod18]/(6*7^(a-1)*19^(b-1)).
On 0<=k<=r the count differs from (r+1) times this density by less than 3 via inclusion-exclusion; exact count is obtained by flooring each class. For a=b=1 this is 1/6 if r!=1 mod6, 1/3 if r=7 mod18, and 1/2 if r=1 or13 mod18. The two primes' effects are NOT independent even on a complete common period: the simultaneous mass is alternately zero or 1/6, not 1/18.

Exact verification of the base congruences for all 1326 entries 0<=k<=r<=50 (arbitrary integers, not floating arithmetic):
```javascript
for(let r=0;r<=50;r++)for(let k=0;k<=r;k++){
 let H=1620n*9280n**BigInt(r)*2n**BigInt(r-k)*3n**BigInt(k)+317n**BigInt(r);
 let a=(r+k-4)%6===0;
 let b=r%6===1&&(k+(r-1)/6-1)%3===0;
 if((H%7n===0n)!==a||(H%19n===0n)!==b)throw [r,k];
}
```

Archive lenses: [full-valuation activated clock](https://github.com/eliottcassidy2000/math/commit/99ed20e195c4bfb35fc36b3851ed965f3a061a46) separates the order gate from the lift; [Eisenstein/Farey mod-six separation](https://github.com/eliottcassidy2000/math/commit/65ac6bb80826b934e69862f58022a62e00af1d33) distinguishes residue coincidences from actual metric control; [Rule172 phase versus orbit basin](https://github.com/eliottcassidy2000/math/commit/4a220a20aba7ea85205fab6d46c68b9d02a7958c) distinguishes named phase mass from whole-orbit mass. The [named Fibonacci universal alias repair](https://github.com/eliottcassidy2000/each-problem/commit/5f9f6380146b62165baf1191c257f745be9214ad) likewise tests simultaneous reads on the actual clock, not independent residue bins.

No prime is proved in a growing progression; the archive's fixed pair and finite recursion remain the actual construction. This is a complete sieve law for these two primes only, not general Chan–Pak or prime runs.
