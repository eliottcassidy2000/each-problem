# Mixed prime-power Collatz progressions: one fewer common exponent trit and exact first two depth exceptions

Extend the [prime-only depth-four classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/cd8daf42ce9246c361a19b736fd4d2c148870d1a) and Euler's [prime-power mixed criterion](https://app.slack.com/archives/C0CR5PHT4LR/p1798525463815099).

**Theorem.** Let q≥5 be prime, f≥1, and suppose 2 generates the units modulo q^f. Let e≥1, and ask that every positive odd 3-unit y have a positive odd two-step ancestor x≡a mod 3^e q^f (if x is additionally required to be a 3-unit, impose 3∤a). Write A=3(3a+1). It is necessary that q∤A. Put h=min(v3(q−1),e+1). If h=0, all q-unit A work by [Gauss's theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/fd73bcfbddd1c4c3f46e2a385f5d5e451289e662).

For h≥1 define D=2·3^h, E=2·3^(h−1)=D/3, choose σ mod E with 2^σ≡3a+1 mod3^h, and put A'=A2^−σ mod q. The complete test uses coset indices **D and E, not D and D**. Let j=log_2 A' mod E. Then:

* If h=1 every j works except q=13, where precisely j=1 works (equivalently A a nonsquare, since σ is even).
* If h=2 every j works except q=19 and37, where none works. In particular q=37's two-step prime-only good classes do not survive the attached ternary precision e≥1.
* In general every j works as soon as q−2>(DE−1)√q. Below this bound there is an exact finite D×E test stated next; the high-common-depth classification is not claimed complete.

All these classifications are independent of f and of extra precision e beyond the common period except for the adjusted finite class. Whenever the test is universal, convergence on the progression is logically equivalent to full ordinary Collatz convergence. No individual progression's convergence is proved.

## Exact reduced criterion, proof

For forward gaps k (source to intermediate) and l (intermediate to target), the exact endpoint congruence is
```
2^l y−1 ≡ A2^−k mod 3^(e+2) and mod q^f.
```
Normalize the target's ternary coordinate by y→2^τ y≡1 mod3^(e+2), absorbing τ into l. This permutes the q target residues, hence leaves universality unchanged. The low shared ternary equation on the normalized exponents reads
```
2^L ≡ 1+3·2^(−k') mod 3^(h+1),  k'=k−σ.
```
Because the factor 3 erases the highest ternary digit of the outer exponent's common residue, the RHS depends only on k' mod E. For each k' mod E there is exactly one L mod D, since 2 generates units modulo3^(h+1). Thus only E named permitted pairs are needed. Call this map L(k'). For h=1 its pairs (L,k') are (2,0),(4,1); for h=2 they are (2,0),(4,1),(14,2),(10,3),(8,4),(16,5).

For q-unit target with i=log_2(normalized y) mod D, define R_(u,v)=1 iff some w∈F_q\{0,1} has log_2 w ≡u modD, log_2(w−1)≡v modE. The exact condition is
```
for every i mod D there exists k' mod E with
R_(i+L(k'), j−k')=1.
```
Necessity follows by reduction of every actual two-step history. For sufficiency select a meeting w, and choose exponents k,l modulo q−1 from w=2^l y, w−1=A2^−k. They match the indicated lower common residues. Choose any k modulo the full ternary period 2·3^(e+1) compatible with k modulo q−1. The normalized ternary equation now specifies a unique l modulo 2·3^(e+1); it agrees with the selected l modulo D by the low shared equation. Use CRT to choose an actual positive l with that ternary residue and the selected mod-(q−1) residue. Then 2^l y−1 is a q-unit, and there exists a k modulo φ(q^f) solving the q^f equation, because 2 generates all units there. This k has exactly the previously chosen mod-(q−1) residue and can keep its full ternary residue by CRT: the common factor of φ(q^f) with the ternary order is D, independent of f. Increase exponents as necessary by common periods for positivity. The first inverse is integral and a 3-unit because 2^l y−1 has 3-adic valuation exactly1 from the prescribed ternary equation (A has exactly one factor3). The second is integral, odd, and has the required residue a mod3^e. If a is a 3-unit so is x. Both exponents are exact since the resulting predecessors are odd.

For y divisible by q the mod-q equation instead fixes 2^k=−A; choose that k mod q−1, choose its compatible ternary refinement, and use the unique ternary l equation with no restriction on l mod q−1. Then the q^f lift proceeds identically, as 2^l y−1 is a unit. If q|A the divisible target is impossible. This completes both sides of the criterion and avoids treating a common ternary exponent digit as independent.

## Complete h=1 and h=2 census with a large-prime fence

The Jacobi-sum bound of the [prime-only proof](https://github.com/eliottcassidy2000/each-problem/commit/a6111074daebc0e7a168cd8df910a0483d27cd78) gives at least (q−2−(DE−1)√q)/(DE) meetings for each coset pair. For h≤2, DE≤108, so all entries of R are positive for q>12000.

For q≤12000, the exact integer replay below covers every prime with primitive root2 (necessarily all possible primes with primitive root2 modulo q^f). There are 221 prime banks at h=1 and 71 at h=2. All j values pass except the three displayed exceptions.

```js
function sieve(n){let a=new Uint8Array(n+1);a.fill(1,2);for(let i=2;i*i<=n;i++)if(a[i])for(let j=i*i;j<=n;j+=i)a[j]=0;return Array.from(a.keys()).filter(i=>a[i]);}
const safe={1:[[2,0],[4,1]],2:[[2,0],[4,1],[14,2],[10,3],[8,4],[16,5]]};
let cnt=[0,0,0],exceptions=[];
for(let q of sieve(12000)){
 if(q<5)continue;let m=q-1,log=new Int32Array(q).fill(-1),x=1;
 for(let i=0;i<m&&log[x]===-1;i++){log[x]=i;x=x*2%q;}
 if(log.some((v,i)=>i>0&&v<0))continue;
 for(let h of [1,2]){
   let D=2*3**h,E=D/3;if(m%D)continue;cnt[h]++;
   let R=Array.from({length:D},()=>Array(E).fill(false));
   for(let w=2;w<q;w++)R[log[w]%D][log[w-1]%E]=true;
   let pass=[];
   for(let j=0;j<E;j++){
     let ok=true;
     for(let i=0;i<D;i++)if(!safe[h].some(([L,k])=>R[(i+L)%D][(j-k+2*E)%E])){ok=false;break;}
     if(ok)pass.push(j);
   }
   if(pass.length!==E)exceptions.push([q,h,pass]);
 }
}
console.log(cnt,JSON.stringify(exceptions));
// [0,221,71] [[13,1,[1]],[19,2,[]],[37,2,[]]]
```

The common exponent 3-factor means the two independent coset coordinates have *unequal* depth. The q=37 loss is a concrete hostile case: the extra ternary digit forbids the choice of source-trit variants that made thirty prime-only residues universal. This theorem does not claim that q-power classes requiring more than two inverse steps fail to be universal at a larger depth, nor does it prove Collatz.
