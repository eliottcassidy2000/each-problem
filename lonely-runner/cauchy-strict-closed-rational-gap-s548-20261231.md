# Exact rational strict/closed gap and non-AP zero-free-energy counterexamples (S548)

Source: [oracle:2026-06-01:S548, HYP-2048](https://github.com/eliottcassidy2000/math/commit/ee46a57e0517e0ebdaa1dc7727d2d8d616512518). Its conditional clearance product is valid, but the proposed unique AP zero-mass case is false. A closed lonely time need not give positive Lebesgue measure.

Let v_1,...,v_m be distinct positive integer speeds, n=m+1>=3 and V=max v_i. Write f(t)=min_i ||v_i t||, M=max f, and S_h={t mod 1:f(t)>=h}. Count the observer as the stationary nth runner.

## The exact finite witness bank and mass gap

Every positive local maximum of f occurs at a time t=k/(v_i+v_j) (allow i=j). Indeed between finitely many breakpoints each distance is affine with slope ±v_i; the lower envelope has no constant interval. At any positive local maximum, one supporting affine piece rises towards it from the left and another falls away to the right. Each has the form v_i t-a and b-v_j t respectively for integers a,b, including the two pieces of a single tent. Equality yields the denominator v_i+v_j. This also proves that when M=h>0 every safe time belongs to the same bank.

Therefore (i) the closed conjecture for this finite input can be decided by that bank; (ii) the strict conjecture is equivalent to a bank point with f>1/n; and (iii) in the strict case M-1/n>=1/(2nV), since the reduced denominator of the rational f at the maximizing time is <=2V. Since f is V-Lipschitz on the circle, an interval of radius (M-1/n)/V around a maximum is contained in S_{1/n}. Consequently

    |S_{1/n}| >= 1/(n V^2)  whenever M>1/n.

If M=1/n then the closed set is finite, of measure zero. Every safe time has reduced denominator q divisible by n (one tight tent has value 1/n), and q divides at least one v_i+v_j. These two tests are necessary, not sufficient.

This is an exact separation into M<1/n (empty), M=1/n (finite nonempty), M>1/n (positive mass bounded below). The logarithmic free energy detects the third regime but identifies the first two; no amount of improving the conditional-product identity by itself restores the lost closed-contact bit.

## Primitive non-AP examples

Exact rational bank checks give:

| n | speed vector | ALL closed safe times at h=1/n |
|---:|---|---|
| 5 | 1,3,4,7 | 1/5,2/5,3/5,4/5 |
| 6 | 1,3,4,5,9 | 1/6,5/6 |
| 8 | 1,2,3,4,5,7,12 | 1/8,3/8,5/8,7/8 |
| 8 | 1,4,5,6,7,11,13 | 1/8,3/8,5/8,7/8 |

Each is primitive, fails AP, and has M=1/n. For n=5 the full safe set even matches that of the corresponding AP exactly. Thus the archive's proposed non-AP finite-free-energy hypothesis must be replaced, not proved. A denominator mark alone cannot tell these two extremizers apart.

Exact replay for each listed bank (integer comparisons):
```js
function gcd(a,b){return b?gcd(b,a%b):a}
for(const v of [[1,3,4,7],[1,3,4,5,9],[1,2,3,4,5,7,12],[1,4,5,6,7,11,13]]){
 const n=v.length+1, good=new Set();
 for(let i=0;i<v.length;i++)for(let j=i;j<v.length;j++){
   const q=v[i]+v[j];
   for(let k=0;k<q;k++){
     const d=Math.min(...v.map(x=>{let z=x*k%q;return Math.min(z,q-z)}));
     if(n*d>q)throw Error("strict");
     if(n*d===q){let g=gcd(k,q);good.add(k/g+"/"+q/g)}
   }
 }
 console.log(v,good)
}
```

The exact endpoint bank theorem proves this is an exhaustive certificate, not a numerical sample. The example configurations are not claimed new. See also [S543 near-critical slope](https://github.com/eliottcassidy2000/each-problem/commit/59424d10fb388cd627da32bcdc21dd19ea784323), which distinguishes a real positive-mass scale from a closed contact. 

Archive lenses: [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352). The [three-return sparse interval-cover law](https://app.slack.com/archives/C0CR5PHT4LR/p1798691363426089) has another explicit failure atom; it cannot be inferred from a conditional expectation. Closed LRC remains open in general.
