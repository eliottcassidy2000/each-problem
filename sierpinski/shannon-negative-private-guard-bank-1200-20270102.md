# Negative exponent private-guard bank
January 2, 2027. Inspired by the signed-order reverse certificate and the existing finite cover obstruction. This is a bound on the number of guards, not a positive prime witness.

For odd k, a finite covering bank is a set of odd primes P such that for every positive exponent n some p in P divides k 2^n+1. (This condition alone need not exclude an isolated prime equal to the actual term.) Let M be the lcm of their orders of 2. For each m>=1 choose a positive n congruent to -m modulo M. Any covering guard then divides k+2^m, since multiplication by 2^m is invertible modulo p. Thus if a list of m produces pairwise coprime k+2^m, every mark demands its own distinct prime in the finite covering bank.

The coprimality graph can be built without constructing both powers: for i<j,
gcd(k+2^i,k+2^j)=gcd(k+2^i,2^(j-i)-1)=gcd(k+2^(i mod (j-i)),2^(j-i)-1).
The first equality uses oddness. Greedy minimum-degree independent sets with several tie-break orders in the conflict graph of marks 1..1200 produced these exact certificates. Only the following simple direct replay is required for validity; no optimality is asserted.

```js
const rows=[[21181,[5,10,16,28,52,60,68,76,100,148,172,196,268,292,316,340,388,412,436,460,508,532,556,580,604,676,700,748,772,796,820,868,940,988,1036,1060,1132]],[22699,[3,8,10,18,26,50,98,146,170,242,278,386,458,530,602,674,746,818,890,962,1106]],[24737,[2,7,9,17,29,65,73,89,113,137,209,233,257,329,353,377,401,449,473,569,593,617,689,713,737,809,833,857,929,953,977,1049,1073,1169,1193]],[55459,[2,3,10,14,20,30,50,86,122,134,170,194,206,230,242,266,302,314,374,386,410,422,458,482,494,554,566,590,602,626,662,674,734,746,770,806,842,854,926,962,986,1022,1106,1130,1142,1166]],[67607,[3,4,9,37,69,85,93,109,181,189,229,253,333,349,389,549,589,693,909,949,1189]]];
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
for(const [k,ms] of rows){
 const vals=ms.map(m=>BigInt(k)+(1n<<BigInt(m)));
 for(let i=0;i<vals.length;i++)for(let j=0;j<i;j++)
   if(gcd(vals[i],vals[j])!==1n)throw Error('collision');
 console.log(k,ms.length);
}
```

Counts: 21181: 37; 22699: 21; 24737: 35; 55459: 46; 67607: 21. All pairs were independently recomputed using the full actual integers. In particular the hypothesis of a finite cover with at most 45 distinct primes for 55459 is impossible. For 24737 this improves the earlier 29-guard lower bound to 35, without requiring a period cutoff or cofactor primality.

## Factorization-free exact finite incidence compiler
For any finite bank of negative marks, a stronger finite optimization is possible. Partition the prime supports of all N_m=k+2^m into classes with identical incidence masks. Keep an integer representative for each class that contains precisely its prime support (multiplicities are irrelevant), with representatives pairwise coprime. On processing a new N, for each old representative B, compute the whole shared support H: begin with gcd(B,N) and repeatedly absorb gcd(B/H,H) until it equals 1. Then H and B/H are coprime, and the first contains exactly the prime factors of B dividing N. Tag the H part with the new mark, retain the old mask for B/H. Remove the shared prime support from N by the same saturation process. After all old representatives, any residual of N is a new class with only this mark. Merge equal masks if desired. Induction proves the mask bank exact, and no prime factorization is used.

One prime per class suffices to hit exactly that mask, by definition. Hence the minimum number of primes meeting all finite negative marks is exactly a finite set-cover number on this bank; it is a lower bound for any finite covering of all positive exponents. A pairwise coprime row is the special case in which no incidence mask hits two selected marks. This optimization could improve the above certificates. It is not a proof that a finite covering exists or does not exist.

Any reverse prime k+2^m itself is mandatory in such a bank. Therefore infinitely many reverse primes for a fixed k would rule out finite coverings (not infinite compositeness mechanisms). Exact trial division for 1<=m<=44 confirms one reverse prime each for the first four k: 268456637 (m=28), 67131563 (m=26), 155809 (m=17), 71843 (m=14), and none for 67607. These are **not** primes of the required form k2^n+1.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/6ce8f9a9f85d675113bb5f01ebaca70b55482c67 (signed CRT fibers)
- https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871 (literal boundary)
- https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0 (named overlap weight)
