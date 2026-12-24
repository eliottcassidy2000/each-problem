# Three-block Fermat factors: exact 32-phase deep-fringe cutoff

Extend [Heraclitus bounded deep fringe](https://github.com/eliottcassidy2000/math/blob/main/research/heraclitus-fermat-multiple-deep-factors-bounded-fringe.md), which gives 14r+8<=3M for three factors at r>=12. Here M=2^n and F_n=2^M+1=D1 D2 D3, each D_i>1, r=min v2(D_i−1). At r>=34 we prove the strictly stronger explicit phase-dependent bound

    14r + C[r mod32] <= 3M,
    C=(18,26,20,24,22,26,26,20,18,18,22,24,22,26,30,22,
       18,26,18,28,24,26,22,24,18,18,18,24,24,24,26,22).

All steps unconditional for such factorizations (composite blocks allowed). It does not establish a factor exists at any rung, let alone every n>=5.

## Actual quotient and restrictions

Write B=2^r, D_i=1+a_i B, a_i>=3 (no proper factor of F_n is 2^s+1). The prior argument gives M>=4r, sum a_i>=B, and d=M−4r. If d>=r then 3M−14r>=r>=34, stronger than every C. Otherwise 0<=d<r, d is divisible by4, and the prior finite bound gives d>=2r/3. For each actual block

    Q_i(1+a_i B)=a_i^4+2^d, Q_i positive integer.

We derive new *simultaneous* restrictions on every Q_i:
1. Q_i≡1 mod3: no block divisible by3, and 2^d≡1 mod3. If a_i≡0 then D_i≡1 and numerator≡1; otherwise D_i≡2, numerator≡2.
2. Every odd prime ell of Q_i satisfies ell≡1 mod8, because (a_i 2^(−d/4))^4≡−1 mod ell gives an element of order eight. This uses the actual divisibility, not a quadratic-residue heuristic.
3. If Q_i<2^d, then v2(Q_i) is a multiple of four, by comparing with a_i^4 modulo2^d. When Q_i<23825 (largest candidate minimum in the finite sieve below), d>=2r/3 and d divisible by4, r>=34 ensure d−v2(Q_i)>=4. Thus odd part Q_i≡1 mod16.
4. Q_i is not 1,16,256. For Q=2^(4t), t=0,1,2, equation gives v2(a^4−Q)=d, so v2(a)=t. Write a=2^t u with u odd>1 (power-of-two factors excluded). LTE v2(u^4−1)=d−4t implies one of u±1 has valuation d−4t−2, so a>=2^(d−3t−2)−2^t. But equation also gives a^4<Q a B since 2^d>Q, hence a<2^((r+4t)/3). For r>=34, d>=2r/3, t<=2, the lower exponent exceeds the upper by at least 2/3, and subtracting at most4 does not bridge the gap. Contradiction.

## Actual Fermat-conductor screen

Use primes p=5,17,257,641,65537,274177,6700417, each verified prime by trial division and verified order of 2 divides 4,8,16,64,32,128,64 respectively. r>=34 implies M>=4r>128, so n>=8, and 2^M=1 mod all these primes. Therefore D_i nonzero mod p. Multiply the quotient identity by B^4. With z=a_i B mod p and z+1!=0,

    Q_i 16^r ≡ (z^4+1)/(z+1) mod p.

This removes the unknown linear coefficient without losing its actual residue. The set R_p={right side: z∈F_p,z!=-1} is finite and explicitly enumerated; 16 has order dividing 1,2,4,16,8,32,16 at the named primes. Thus the simultaneous necessary test is a literal 32-phase lattice, not a claim of sufficient factorization.

Combining restrictions 1–4 and these seven R_p tests, the *least surviving* positive Q for each phase is

    Qmin=(433,6529,673,2689,1921,4369,4513,673,
          289,289,1489,3169,2113,8161,23824,1489,
          433,4369,433,9649,3121,4369,1153,2689,
          289,289,433,3169,3121,4096,4513,1489).

Every Q_i must be >= its phase minimum, since for smaller values all restrictions were exact (the upper bound in restriction3 is satisfied). These are NOT proved attainable quotients.

## Convert the screen into a true depth bound

Rearranging Q_i identity and using a_i>=3, 2^d<=B/2 gives a_i³>(Qmin−1/6)B. Put c=((Qmin−1/6)B)^(1/3). As sum a_i>=B, by expansion into a_i=c+x_i with x_i>=0 we have product a_i>=c²(B−2c). Since Qmin<=23824 and r>=34, 2c/B<1/32. Meanwhile product a_i <2^(M−3r) from the original factor expansion. Therefore

    3M−14r > log2( (31/32)^3 (Qmin−1/6)^2 ).

The left side is an even integer. Direct integer tests of the rational right-side exponent give the listed C. Uniform improvement from +8 to +18, and strongest phase14 gives +30. This remains a fixed additive improvement, not an increasing-r exclusion; the earlier ineffective divergent defect proof is unchanged.

## Exact replay (no large integer products exceed 2^53 in the modular tables)

```js
const ps=[5,17,257,641,65537,274177,6700417];
function prime(p){for(let d=2;d*d<=p;d++)if(p%d===0)return false;return p>1}
function pow(a,e,p){let r=1;while(e){if(e&1)r=r*a%p;a=a*a%p;e>>=1}return r}
let tables=[],period=[];
for(let p of ps){
 if(!prime(p))throw Error("prime");let R=new Uint8Array(p),inv=new Int32Array(p);inv[1]=1;
 for(let j=2;j<p;j++)inv[j]=(p-Math.floor(p/j)*inv[p%j]%p)%p;
 for(let z=0;z<p-1;z++){let z2=z*z%p;R[(z2*z2+1)%p*inv[z+1]%p]=1}
 let B=[1],a=16%p;while(a!==1){B.push(a);a=a*16%p}if(pow(2,4*B.length,p)!==1)throw Error("order");
 tables.push(R);period.push(B);
}
let max=24000,good=new Uint8Array(max+1),SPF=new Int32Array(max+1);good[1]=1;
for(let i=2;i<=max;i++){if(!SPF[i])for(let j=i;j<=max;j+=i)if(!SPF[j])SPF[j]=i;let p=SPF[i];good[i]=(p===2||p%8===1)&&good[i/p]?1:0}
let mins=Array(32).fill(0),remaining=32;
for(let Q=1;Q<=max&&remaining;Q++){
 if(!good[Q]||Q%3!==1||[1,16,256].includes(Q))continue;
 let x=Q,v=0;while(x%2===0){x/=2;v++}if(v%4||x%16!==1)continue;
 for(let r=0;r<32;r++)if(!mins[r]&&ps.every((p,i)=>tables[i][Q%p*period[i][r%period[i].length]%p])){mins[r]=Q;remaining--}
}
if(remaining)throw Error("budget");
let C=mins.map(Q=>{
 let num=31n**3n*(6n*BigInt(Q)-1n)**2n,den=32n**3n*36n,d=0;
 while((den<<BigInt(d))<num)d+=2;return d
});
console.log(mins,C);
```

Historical links: [S20bk signed Smith defect law](https://github.com/eliottcassidy2000/each-problem/commit/fef4dc5067672d338aa0b7269bb863b6ace75fa0) retains the actual odd and dyadic channels; Noether's [literal fixed-evaluation factorial budgets](https://github.com/eliottcassidy2000/each-problem/commit/a80a47d253e180fbb496637d7f8c03ca506e9bd0) distinguish raw polynomial values from realized registers, as our finite R_p sets do; [Fermat orientation offset two-sided depth fence](https://github.com/eliottcassidy2000/math/blob/main/research/heraclitus-fermat-multiple-deep-factors-bounded-fringe.md) keeps exact quotient rather than only neighbour residue shadows. Numerical 32-phase is from actual ord16 of 274177, not an untyped analogy to five Platonic solids or an all-index prime proof.
