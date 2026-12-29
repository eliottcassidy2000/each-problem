# Every primitive-root prime has universal ordinary Collatz predecessor progressions by depth four

Extend [Gauss's one-predecessor classification](https://github.com/eliottcassidy2000/each-problem/commit/9162ea8b58271b595b143fa657eabf26efad2ff6), [Euler's first two-predecessor prime criterion](https://app.slack.com/archives/C0CR5PHT4LR/p1798525251289769), Gauss's [mixed-precision theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/fd73bcfbddd1c4c3f46e2a385f5d5e451289e662), and Euler's [six-coset argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798525315394709). We handle every common exponent-period 3-depth for the prime-only source modulus, by using both low trit precisions exactly. No infinitude assumption on primitive-root primes.

**Theorem.** Let q≥5 be any prime for which 2 is a primitive root. A residue a mod q is depth-r universal if every positive odd 3-unit y is the r-th accelerated ordinary Collatz image of a positive odd 3-unit x≡a mod q. Write A=3(3a+1) mod q. Then:

* No residue is universal at depth one.
* For q not in {13,19,37}, exactly A≠0 are universal at depth two; every residue is universal at depth three.
* At q=13, exactly the six residues with A nonsquare are universal at depth two; at q=19 none are. At q=37, exactly A≠0 with log_2 A not congruent to 4 mod6 are universal at depth two.
* At q=13 and 19, all residues other than A=0 are universal at depth three, and all residues including A=0 are universal at depth four. At q=37 all are universal at depth three.

Thus **every** residue class modulo every prime having primitive root2 is equivalent to the full ordinary Collatz convergence conjecture, using at most four positive odd-unit inverse steps. In particular checking convergence on any such entire progression suffices. This is an exact reduction, not a proof that any progression converges.

## 1. Exact low-trit transport

Normalize the target's residue modulo27 to 1 by choosing τ with 2^τ y≡1 mod27. In the first inverse exponent put l=τ+L; modulo q the normalized target is y'=2^τ y. Since y ranges all residues modulo q at each ternary unit residue, this normalization changes no universality condition. For y' ternary residue1, write z=(2^L y'−1)/3 and x=(2^k z−1)/3. The necessary and sufficient exponent residue bank modulo18 and6 (positive representatives) for both z and x to be 3-units is
```
(L,k)=(2,2),(2,4),(4,3),(4,5),(8,2),(8,6),
      (10,1),(10,5),(14,4),(14,6),(16,1),(16,3).
```
Indeed z mod9=(2^L−1)/3 mod9, and x is unit iff 2^k z≡4 or7 mod9. Both exponents can be increased by common periods to yield positive ancestors of any actual y; division of an odd numerator in the affine inverse preserves oddness, and each exponent is then literal because its output is odd.

Require x≡a mod q. The equation is
```
2^L y' − 1 = A 2^(-k) mod q.
```
If A=0 then y'=0 makes this impossible. For y'=0 and A≠0 choose k mod q−1 to satisfy 2^k=−A, and choose L mod18 so that z is compatible with that k mod6 and x a unit: the twelve-entry bank contains every k residue exactly twice. Since y'=0 the q condition puts no restriction on L, so CRT and positivity follow. One-step impossibility follows by comparing target zero vs nonzero modulo q.

For y'≠0 and A≠0 let d=gcd(q−1,18), e=gcd(q−1,6). In the normalized coordinate, write `i=log_2(y') mod d`, `j=log_2(A) mod e`. Define a finite Boolean coset incidence matrix
```
R_(u,v)=1 iff some w∈F_q\{0,1} has log_2(w)=u mod d,
                                      log_2(w−1)=v mod e.
```
Then an exact two-step bridge exists iff at least one of the twelve safe pairs gives R_(i+L,j−k)=1 (indices reduced). This is literal CRT: L modulo18 combines with a selected log residue modulo q−1 iff they agree modulo d; similarly k modulo6 combines iff they agree modulo e. Thus universality is exactly the condition holding at *all d target rows*, for the one specified j. No independence assumption between the ternary and q clocks.

## 2. All large primes at once

Every matrix entry R is positive for q>12000. For arbitrary multiplicative cosets of indices d≤18, e≤6, the number of w in their translated intersection is at least
```
(q−2−(de−1)√q)/(de).
```
Expand the two coset indicators in their d and e multiplicative characters (extended by zero at zero). The trivial pair contributes q−2. Every other Jacobi sum has absolute value ≤√q: if one character is trivial the sum has magnitude 1; for nontrivial characters with trivial product the change of variable x/(1−x) gives magnitude 1; otherwise factor the product of their additive Gauss sums into the Jacobi sum times the Gauss sum of their product. A nontrivial Gauss sum has squared absolute value q, by character orthogonality (write the double sum using x/z over nonzero z). Thus the lower bound follows by triangle inequality. Since de≤108, q−2>107√q at q>12000. In particular all twelve possible safe pairs have a meeting; one is enough. No assumption that 3 does not divide q−1 or that its 3-adic valuation equals one is needed.

## 3. Complete finite residue replay through the remaining bound

The following integer program enumerates all primes q≤12000 for which the powers of2 fill the nonzero classes, then tests the exact d×e criterion. Results: 543 such primes, 540 with every A≠0 universal, and exceptions
```
q=13: d=e=6; j allowed 1,3,5
q=19: d=18,e=6; no j allowed
q=37: d=18,e=6; j allowed 0,1,2,3,5
```
All j classes tested include every nonzero A through the exact coset reduction, not a sample.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function sieve(n){let a=new Uint8Array(n+1);a.fill(1,2);
 for(let i=2;i*i<=n;i++)if(a[i])for(let j=i*i;j<=n;j+=i)a[j]=0;
 return Array.from(a.keys()).filter(i=>a[i]);}
let safe=[];
for(let l=1;l<=18;l++){
 let znum=2**l%27-1;if(znum%3)continue;
 let z=znum/3%9;if(z%3===0)continue;
 for(let k=1;k<=6;k++){let v=2**k*z%9;if(v===4||v===7)safe.push([l,k]);}
}
let cnt=0,exceptions=[];
for(let q of sieve(12000)){
 if(q<5)continue;let m=q-1,log=new Int32Array(q).fill(-1),x=1;
 for(let i=0;i<m&&log[x]===-1;i++){log[x]=i;x=x*2%q;}
 if(log.some((l,i)=>i>0&&l<0))continue;cnt++;
 let d=gcd(m,18),e=gcd(m,6);
 let R=Array.from({length:d},()=>Array(e).fill(false));
 for(let w=2;w<q;w++)R[log[w]%d][log[w-1]%e]=true;
 let jlist=[];
 for(let j=0;j<e;j++){
   let ok=true;
   for(let i=0;i<d;i++)
    if(!safe.some(([l,k])=>R[(i+l)%d][(j-k+4*e)%e])){ok=false;break;}
   if(ok)jlist.push(j);
 }
 if(jlist.length!==e)exceptions.push([q,jlist]);
}
console.log(cnt,JSON.stringify(exceptions));
```

## 4. Depth three and four

When every A≠0 is universal at depth two, each such class is universal at depth three: first choose any positive odd-unit predecessor of the target, then its two-step ancestor. For the exceptional class A=0 choose a two-step ancestor z≡0 mod q (allowed since 3≠0 mod q). Any positive odd-unit predecessor of z has x≡−1/3 mod q. Thus all classes are universal at depth three. The same monotonicity of exact universal depths applies thereafter.

For the three small exceptional primes check the entire r-step finite residue recurrence. Let P_0(y)={y mod q} for 3-unit y mod3q. For h≥1 use
```
P_h(y mod q3^(h+1)) = union_(k=1..lcm(q−1,2·3^h), x a 3-unit) P_(h−1)(x),
 x=(2^k y−1)/3 mod q3^h, when numerator divisible by3.
```
These are actual possible source residues, since fixed exponents can be increased by the period to guarantee positivity, without changing designated intermediate residues, and exact parity follows from y odd. A class is universal iff it lies in the intersection of P_h(y) over all unit target residues. This finite test is necessary and sufficient, not a sampling estimate. Exact results:
```
q       depth2 count   depth3 count    depth4 count
13          6              12              13
19          0              18              19
37         30              37              37
```
At depth3 the missing residues are 4 mod13 and 6 mod19, precisely A=0. Replay:
```js
function possible(q,r){
 let old=Array.from({length:q*3},(_,x)=>x%3?1n<<BigInt(x%q):0n);
 for(let h=1;h<=r;h++){
   let mod=q*3**(h+1),period=(q-1)*(2*3**h)/gcd(q-1,2*3**h);
   let pw=1,pows=[];
   for(let k=1;k<=period;k++){pw=pw*2%mod;pows.push(pw);}
   let next=Array(mod).fill(0n);
   for(let y=1;y<mod;y++)if(y%3){
     let a=0n;
     for(let p of pows){
       let v=(p*y-1)%mod;if(v<0)v+=mod;
       if(v%3===0){let x=v/3;if(x%3)a|=old[x];}
     }
     next[y]=a;
   }
   old=next;
 }
 let all=(1n<<BigInt(q))-1n;
 for(let y=1;y<old.length;y++)if(y%3)all&=old[y];
 return Array.from({length:q},(_,a)=>a).filter(a=>(all>>BigInt(a))&1n);
}
for(let q of [13,19,37])for(let r of [2,3,4])console.log(q,r,possible(q,r));
```

If every positive odd unit in one class converges, every positive odd unit converges because it is a forward image of a converging integer from that class. Positive odd multiples of3 enter a unit after one accelerated step, and even starts reduce to odd starts. This proves the logical equivalence with ordinary Collatz, for every progression in the theorem. It does not bound actual least ancestors, prove a descent, or settle a single progression's convergence. Higher mixed moduli 3^e q and composite product classes with common exponent periods remain distinct extensions.
