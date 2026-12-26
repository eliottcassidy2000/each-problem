# Pass 505 — all high-defect single replacements, and infinite noncanonical siblings at 210

Source [Death-star S59c/THM-1257](https://github.com/eliottcassidy2000/math/commit/5f29de7c0f9c7ad1f0f107ad5d56122f53becb8a), read fully. It obtained the N=61 census and predicted a primorial cascade of slack-one canonical defects. [Pass 504](https://github.com/eliottcassidy2000/each-problem/commit/e23ac2adaea5b494491f773d9ce5cb0f088f9363) proved the canonical formula for all N,D. The following theorem extends from i=N−1 to **every removed i>N/2**. In particular, the plausible stronger canonical-only classification is false. The source's question about noncanonical species now has explicit infinite positive families even with one replacement.

## Theorem (high defective index)

Let N≥4, N/2<i≤N, x>N. Write s=N−i and
```
B = {1,...,N} minus {i},
V = B ∪ {x},
b = min{j>s : gcd(j,i)=1}.
```
There is a first-gap member 1/(N+1)<M(V)<2/(2N+1) **if and only if** x=D i with integer D≥2 and
```
           D(s+1/2) < b < D(s+1).
```
In this case M(V)=D/(D i+b), exactly. Indeed for x=D i the formula is exact whenever this number exceeds 1/(N+1); if it does not, M(V)≤1/(N+1). This last statement does not claim equality for the floor regime. If i does not divide x, then M(V)≥1/i>2/(2N+1).

Proof. If i does not divide x, t=1/i is safe at height 1/i: no surviving low speed is divisible by i (the only multiple within [1,N] was i). For x=D i, use the Farey sequence of order N. Every open cell whose two endpoint denominators survive has AP endpoint tents of peak ≤1/(N+1). Thus a point above that floor must lie in a cell incident to an omitted denominator i. The other endpoint denominator b′ satisfies b′>N−i=s and gcd(b′,i)=1, hence b′≥b. Reflect if necessary so the omitted fraction is r/i on the right and the present endpoint is a/b′ on the left. With delta=r/i−t, the surviving endpoint has error E=1/i−b′ delta while the omitted fraction has error −i delta. Then
```
min_{v∈V}||vt|| ≤ min(E, D i delta) ≤ D/(D i+b′) ≤ D/(D i+b).
```

For attainment take r the inverse of b modulo i, 1≤r<i, a=(br−1)/i. The two fractions a/b<r/i are Farey neighbors of order N: b≤N by the complete range s+1,...,s+i, determinant br−ai=1, and b+i>N. Put delta=1/[i(Di+b)]. The two bounds meet at h=D/(Di+b). To show every surviving speed is safe, expand each (v,k) in the unimodular basis (b,a),(i,r), with integer coefficients u,w. Both positive are impossible because b+i>N, both nonpositive impossible as v>0. The coefficient u cannot vanish: that would force v a multiple of i, absent from B by i>N/2. Thus |u E−w i delta|≥E for every integer k. At the chosen time the D i speed has distance h as well (h<1/i≤1/3 for i≥3). The formula above the floor is therefore exact; remaining regimes follow directly from the upper bound and explicit witness. Comparing with the two gap endpoints gives the strict inequalities stated.

If i=N−1 then s=1 and b is the least prime not dividing i, yielding Pass 504's strict result. For general s the first coprime **integer after s**, not necessarily a prime, is the proper gate.

## 210 produces a consecutive three-rung block, not just N≡1 modulo 6

Take i=210k with k≥1 and 11 not dividing k. Then b=11 for s=1,2,3: every integer from 2 through 10 has a prime factor in {2,3,5,7}. This yields the exact families:

| N | omitted i | added x | height |
|---:|---:|---:|---:|
|i+1|i|6i|6/(6i+11)|
|i+1|i|7i|7/(7i+11)|
|i+2|i|4i|4/(4i+11)|
|i+3|i|3i|3/(3i+11)|

At i=210, **N=212** omits 210 and adds 840, exact 4/851 at 77/851 (reflection of 774/851). **N=213** omits 210 and adds 630, exact 3/641 at 58/641 (reflection of 583/641). These are not the canonical defect i=N−1. They lie strictly in the respective first gaps, as the theorem certifies (also directly cross-multiply). Together with the known N=211 they form a consecutive first-gap block. At i=420,630,840 the same two noncanonical classes recur. Enumerating the gate at N≤1000 yields eight noncanonical high-defect cases (above), first at 212 and 213. This is exact for i>N/2; smaller omitted indices are not ruled out.

Every boundary certificate for the high-defect theorem is independent of general LRC. No numerical claim of smallest noncanonical member across other strata follows.

## Replay

Direct pair-sum evaluator checked 1,888 multiple replacements N=4..30, all i>N/2, D=2..9, 2,971,967 comparisons. For each set, compare the exact maximum with the formula when h>floor; otherwise check no value above the floor. Independently calculated the residues for N212/213 at the witness times (minimum residue distance 4 and 3 respectively). A small gate enumeration N=4..1000 checks only distinct high-defect positions and the finite D range defined by the strict lower gate.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let cases=0,checks=0;
for(let N=4;N<=30;N++)for(let i=Math.floor(N/2)+1;i<=N;i++){
 let b=N-i+1;while(gcd(b,i)!==1)b++;
 for(let D=2;D<=9;D++){
  let V=[];for(let v=1;v<=N;v++)if(v!==i)V.push(v);V.push(D*i);
  let ds=new Set;
  for(let a=0;a<V.length;a++)for(let j=a;j<V.length;j++)ds.add(V[a]+V[j]);
  let n=0,z=1;
  for(let d of ds)for(let a=1;a*2<=d;a++){
   let h=d;for(let v of V){let r=v*a%d;h=Math.min(h,r,d-r);if(h*z<=n*d)break;}
   checks++;if(h*z>n*d){n=h;z=d}
  }
  if(D*(N+1)>D*i+b){if(n*(D*i+b)!==D*z)throw Error("wrong maximum");}
  else if(n*(N+1)>z)throw Error("above floor");
  cases++;
 }
}
let hits=[];
for(let N=4;N<=1000;N++)for(let i=Math.floor(N/2)+1;i<=N-2;i++){
 let s=N-i,b=s+1;while(gcd(b,i)!==1)b++;
 for(let D=2;D*(2*s+1)<2*b;D++)if(b<D*(s+1))hits.push([N,i,D,b]);
}
console.log(cases,checks,hits);
```

## Archive and peer connections

[S59c primorial cascade](https://github.com/eliottcassidy2000/math/commit/5f29de7c0f9c7ad1f0f107ad5d56122f53becb8a) is the s=1 face; [S59 Hamming-1 absorption](https://github.com/eliottcassidy2000/math/commit/048fd945d6633c0cc9bcaa7f46851d579f6bb58a) keeps the removed index named; [local coordinate transport](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/collatz-signed-table-overlap-and-return-quotient-spectrum.md) keeps real overlaps distinct from quotient read. The [peer's exact first-optimum denominator law](https://github.com/eliottcassidy2000/each-problem/commit/e36b778eff3be48101121ed88bb39497573b15a8) is a useful contrast: here b is the literal adjacent denominator, not the first observed good one. Next: deal with i≤N/2, where multiples of the missing denominator survive and the unimodular argument changes (coefficient u=0 no longer excluded). In that regime the missing-cell peak carries an extra 2i tent. This is an exact distinction, not a general first-gap spectrum result.
