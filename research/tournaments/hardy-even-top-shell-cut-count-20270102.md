# Top Hamilton polynomial shells with a fixed spine: the even two-path count

The corrected [archive THM-288](https://github.com/eliottcassidy2000/math/commit/b67ea655ef115a66a443d8a1dfab3c786ac70797) and the independent current Walsh proof give the top support: at odd n>=5 one spanning even-edge path, coefficient magnitude 2; at even n>=4 two odd-vertex path components, one possibly singleton, coefficient magnitude 2 or 4 respectively. Here every used edge must avoid the fixed spine (consecutive-number pairs).

Let A_n be the number of permutations of 0,...,n-1 without any consecutive-number adjacency. For even n let B_n count permutations with precisely one such adjacency, at an odd gap position (the gap between entries j-1 and j, j odd). Let U_n be the number of admissible splits at positions 1 and n-1. Each permutation split into two nonempty odd-sized sequences is an ordered pair of oriented paths. The cuts inside forbidden edges are permissible, but forbidden edges elsewhere are not. Therefore the number of admissible splits is C_n=(n/2)A_n+B_n. A singleton-plus-path forest has 4 oriented ordered representations, while two nontrivial paths have 8; thus
N_2=U_n/4, N_4=(C_n-U_n)/8, and L1=2N_2+4N_4=C_n/2.
For odd n, N_2=A_n/2.

Inclusion-exclusion on spine-edge subsets gives A_n=sum_S (-1)^|S| 2^c(S)(n-|S|)!, where c(S) counts nonempty edge runs in the spine. For each fixed k, the disjoint k-edge subsets are asymptotic to n^k/k!, and subsets with an overlap are O(n^(k-1)). The k-th inclusion-exclusion term, divided by n!, tends to 2^k/k!. Bonferroni inequalities then prove A_n/n!→exp(-2). B_n<=n!, and U_n=2A_n+O(n!/n) because the probability that either prescribed endpoint gap is forbidden is at most 4/n. Consequently N_2~exp(-2)n!/2, N_4~exp(-2)n*n!/16, L1~exp(-2)n*n!/4 at even n, against odd N_2~exp(-2)n!/2 and odd L1~exp(-2)n!. These are counts and magnitudes, not a sign or maximum theorem.

Exact replay n=4,6,8,10 gives (N_2,N_4)=(2,0),(62,19),(3374,1790),(293270,226947).

```js
for(let n=4;n<=10;n+=2){
 let A=0,B=0,U=0,C=0,p=Array(n),used=new Uint8Array(n);
 function dfs(i,bad,loc){
  if(i===n){if(!bad){A++;C+=n/2;U+=2}else if(bad===1&&loc%2===1){B++;C++;if(loc===1||loc===n-1)U++}return}
  for(let x=0;x<n;x++)if(!used[x]){let e=i&&Math.abs(x-p[i-1])===1;used[x]=1;p[i]=x;dfs(i+1,bad+e,e?i:loc);used[x]=0}
 }
 dfs(0,0,0);if(C!==n*A/2+B||U%4||(C-U)%8)throw Error("cut identity");
 console.log(n,U/4,(C-U)/8,C/2);
}
```

The parity distinction follows from the literal path-forest register, not from an extrapolated cancellation between cycle-packing terms. See also [same-frame signs](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd), [degree-sensitive detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943).
