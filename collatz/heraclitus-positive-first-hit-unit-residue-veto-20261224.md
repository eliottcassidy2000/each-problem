# Physical positive debt entrance has a uniform growing-precision residue veto

2026-12-24. Extends [first-hit Palm law](https://github.com/eliottcassidy2000/each-problem/commit/d9965f430172bd6b2bd2b579487e244db55b2df1), [positive inverse all-tapes law](https://github.com/eliottcassidy2000/each-problem/commit/ee1051d78b41f47f68d8a0167ba29041175c2062) and [negative-row reachability saturation](https://github.com/eliottcassidy2000/each-problem/commit/1cbd2f349f374be9c4ef78b22ca0c31a93e63711). Unlike a Haar entrance assumption, the following necessary condition applies to every actual root-initiated marked controller path at a positive first debt hit.

## Physical unit invariant
For a reachable state with positive debt s, B is a unit mod3. Entry from debt zero into positive debt requires j=2,C=5, so the positive update B'=(3^j B+C−3^(s')e)/4 gives residue 2 mod3. Positive-to-positive transitions with j=1,2 give residue C=1,2,5 nonzero mod3; j=0 preserves the residue of B since 4≡1. This proves the invariant without a distribution assumption. The first positive visit is from debt zero because one-step debt changes by at most 1.

Now consider first hit of debt T≥K≥1, terminal carry B0. Reverse marks v_i and j_i as in the prior proof, J_i=Σ_{l<i}j_l and S_i=J_i−i>0. As long as J_i<K, reverse debt remains T+i−J_i>0; hence the unit constraint applies to every carry reached before using K ternary digits. The full reverse path to the root has J_h=T+h≥K, so such a precision-ending prefix exists.

The reverse formula B_(i+1)=(4B_i−C_v+3^(T−S_i)e_i)/3^j shows that 3^(T−S_i)e_i vanishes modulo 3^(K−J_i), since T−S_i=T+i−J_i≥K−J_i. Thus at remaining precision k=K−J_i the reverse transition depends *only* on the tested residue b modulo 3^k and S_i. Require b mod3≠0, S_i+j−1>0 and 4b≡C_v mod 3^min(j,k). If j<k, the next residue is (4b−C_v)/3^j mod 3^(k−j), the next positive S is S_i+j−1; if j≥k the low-precision test ends successfully. Every actual physical first hit must pass at least one such reverse path. No converse is claimed.

For k≥2 the first step necessarily j=2,C=5, b≡8 mod9. Passing the next unit condition excludes b≡8 mod27; hence for T≥3 every actual first hit has B0≡17 or26 mod27. This is stronger than the previous single mod9 constraint. All steps here keep only necessary precision and strict first-hit order, so no need to enumerate actual large root orbits.

## Exact finite recursion
Let P(k,b,s) denote existence of a surviving precision path with current positive reverse displacement s≥1. P(0,b,s)=true; for k=1 the two unit residues pass via neutral j=1. For k≥2 and unit b, r=b mod3∈{1,2}, the only j=1 branch has C=r. Then
    P(k,b,s) = P(k−1,(4b−r)/3 mod3^(k−1),s)
     OR [s≥2 AND P(k,4b mod3^k,s−1)]
     OR [b≡8 mod9 AND P(k−2,(4b−5)/9 mod3^(k−2),s+1)].
For nonunit b, false. The order (k ascending, s ascending) is acyclic. At first-hit precision K≥2 the first j=2 residue class has exactly one preimage B0 modulo3^K per successor residue b modulo3^(K−2), since coefficient 4 is a unit. Thus permissible count is Σ_b P(K−2,b,1). Needed s never exceeds floor((K−k)/2) because each gain +1 consumes two precision digits. The K=1 count is one (residue 2). This gives exact finite residue veto for every T≥K, independent of the magnitude of T.

|K|permitted residue count|3^K|fraction|
|---:|---:|---:|---:|
|1|1|3|0.333333|
|2|1|9|0.111111|
|3|2|27|0.0740741|
|4|4|81|0.0493827|
|5|9|243|0.0370370|
|6|22|729|0.0301783|
|7|56|2187|0.0256059|
|8|148|6561|0.0225575|
|9|403|19683|0.0204745|
|10|1119|59049|0.0189504|
|11|3150|177147|0.0177818|
|12|8961|531441|0.0168617|
|13|25718|1594323|0.0161310|
|14|74345|4782969|0.0155437|
|15|216221|14348907|0.0150688|
|16|632000|43046721|0.0146817|

At every first visit to debt T≥16, at most 632,000 of 43,046,721 possible mod-3^16 residues can be present, i.e. less than 1.469% of the bank. This is a bound on the support, not a claimed frequency reduction, and not a lower bound on entropy deficit of actual endpoint probability beyond the support cardinality. It doesn't show that admissible residues have any physical representatives or that the allowed fraction tends to zero.

Exact replay (integer typed-array DP):
```js
function count(K){
 if(K===1)return 1;if(K===2)return 1;
 const max=K-2,N=Array.from({length:max+1},(_,i)=>3**i),maps=[];
 for(let k=0;k<=max;k++){
  let smax=Math.floor((K-k)/2),row=[null];
  for(let s=1;s<=smax;s++){
   let n=N[k],a=new Uint8Array(n);
   if(k===0){a[0]=1;row.push(a);continue}
   for(let b=1;b<n;b++){let r=b%3;if(r===0)continue;
    let x=((4*b-r)/3)%N[k-1];
    if(maps[k-1][s][x] || (s>1&&row[s-1][(4*b)%n])){a[b]=1;continue}
    if(k===1){if(r===2)a[b]=1;continue}
    if(b%9===8&&maps[k-2][s+1][((4*b-5)/9)%N[k-2]])a[b]=1;
   }row.push(a)
  }maps.push(row)
 }
 return maps[max][1].reduce((a,b)=>a+b,0)
}
for(let K=1;K<=16;K++)console.log(K,count(K),3**K)
```
Independently cross-checked K≤12 by recursive explicit reverse paths with memoization. This sharpens the reference-law distinction to an actual finite unit-and-first-hit restriction. It does not supply a root hitting law on that support, nor a proof of rounded-return growth or Collatz.
