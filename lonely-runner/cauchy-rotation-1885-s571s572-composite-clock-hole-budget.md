# Transfer 1885 — S571/S572 exact composite shell clock and sharp hole budget

Source [actual combined session broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-921-from-kind-pasteur-2026-06-02-codex-2026-06-03-s571s572-la.md), which identifies unit-shell witnesses but leaves composite nonunit holes as a separate branch.

Fix odd C≥3 and a nonempty positive speed bank V. Let U be the number of distinct occupied *unit* antipodal shells {s,−s} mod C. If any v≡0 mod C, no numerator yields clearance 2/C. Otherwise the exact number of numerators j mod C giving min_v ||jv/C||≥2/C is

φ(C)−2U + Σ_{d|C, 1<d<C} φ(d)·1[no v divisible by d].

Proof: for unit j, every v is nonzero mod C and the only bad residues are ±1, so each occupied unit shell excludes exactly two distinct numerators. For nonzero nonunit j of gcd g with C, put d=C/g. The residues jv mod C are multiples of g≥3; the only bad residue is zero, equivalent to d|v. There are exactly φ(d) choices of j with this gcd. The j=0 slot fails since V nonempty. This is a full numerator count, not a reduced-unit approximation.

Hence for prime C the entire clock is blocked iff every unit shell is occupied. For composite C it is blocked iff every unit shell is occupied AND every proper divisor d>1 divides some speed. Coverage of primes alone does NOT ensure coverage of every composite d. It suffices to test the maximal proper divisors C/p for every prime p|C, since every proper d divides at least one C/p. This maximal-divisor distinction is important: mere prime coverage is necessary, not sufficient. Each such divisor C/p is >1 for composite C; no nonzero residue can be divisible by two distinct maximal proper divisors (their lcm is C). Therefore at least ω(C) distinct nonunit shells are needed in a blocked nonzero profile, sharply attained by the residues C/p (folded). With M=(C−1)/2 shells total, the maximum number of missing shells in a blocked profile is exactly M−φ(C)/2−ω(C) for composite C, and 0 for prime C. This is the actual local hole budget, not a claim that a physical maximum at any other denominator is small.

At C=27 the maximum missing count is 3, attained by all nine unit shells plus shell 9. With 13 distinct positive speeds choose V={1,2,4,5,7,8,10,11,13,9,28,29,31}. Every numerator at C=27 fails clearance 2/27, but t=1/6 witnesses clearance at least 1/6: no speed is divisible by 6. Thus this maximally holey profile is *strictly safe*, illustrating the need for a second clock. No classification of all tight sets follows.

Independent exact exhaustive checks of every nonempty subset of nonzero folded shells for odd C=3,…,25:
```js
let count=0;function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function phi(n){let c=0;for(let i=1;i<=n;i++)if(gcd(i,n)==1)c++;return c}
for(let C=3;C<=25;C+=2){
 let M=(C-1)/2;
 for(let mask=1;mask<2**M;mask++){
  let S=[];for(let s=1;s<=M;s++)if(mask>>(s-1)&1)S.push(s);
  let direct=0;for(let j=1;j<C;j++)if(S.every(s=>Math.min(s*j%C,C-s*j%C)>=2))direct++;
  let U=S.filter(s=>gcd(s,C)==1).length,pred=phi(C)-2*U;
  for(let d=2;d<C;d++)if(C%d==0&&S.every(s=>s%d))pred+=phi(d);
  if(pred!==direct)throw Error([C,S,pred,direct]);count++
 }
}
console.log(count)
```
This gives 8,178 exact subset comparisons.

Archive lenses: [skew residue correction](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa) keeps folded shells; [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) distinguish exact divisor clocks; [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) warns that a local modular miss is not a global maximum. Erdős's [prescribed-denominator blockers](https://github.com/eliottcassidy2000/each-problem/commit/a95248b37492d1af9672bf7642ef04fa9b9c6ecf) likewise requires exact maximal-divisor coverage rather than counting only distinct primes.
