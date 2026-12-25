# Transfer 366 — KPS S25c: actual NONHAM pairing, and its nonabelian failure

[Source S25c](https://github.com/eliottcassidy2000/math/commit/8a9dfdf6e8970a23394f79d5a743aeb7a9610ea4) verified a signed non-Hamiltonian split count on several small uniform tournaments and proposed uniform positions imply NONHAM=0. Transfer 364 already disproves the conclusion at order 21. Here is the actual split-size law behind the successful abelian cases, and the full coefficient list for the missing-arc counterexample.

For ordered distinct marked a,b, a split cover is (P,Q), directed paths ending at a and starting at b respectively, covering every site exactly once. Let L_ab(z)=sum z^(|P|-1) over all split covers. Thus M_ab=L_ab(-1). If a→b is absent every such cover has a non-Hamiltonian concatenation (the only failing contact is the join) and the archived NONHAM signed value equals M_ab.

### Literal pairwise cancellation on abelian Cayley boards

Suppose the tournament admits an involutive anti-automorphism rho swapping a,b. Map
  (P,Q) -> (rho(reverse(Q)),rho(reverse(P))).
This is a well-defined involution on the same split-cover set, and the left size changes from j to n-2-j. Therefore L_ab(z)=z^(n-2)L_ab(1/z). For odd n, n-2 is odd and the involution has no fixed point; all antisymmetric functions of the split size cancel, including (-1)^j. This proves the stronger palindrome for arbitrary abelian Cayley tournaments with rho(x)=a+b-x. The archive's suspicion that cancellation needs many-to-many relations is not true for this marked symmetry family.

This does not mean the unsigned NONHAM count vanishes. On the cyclic interval tournament of order 5, steps {1,2}, use P=(0,1,2,4), Q=(3). The arc 4→3 is absent, so the concatenation fails. The anti-reflection x↦2-x gives partner P'=(4), Q'=(3,0,1,2), both paths valid; the two signs are -1,+1. This example explicitly separates signed zero from absence of non-Hamiltonian covers, even at a small uniform tournament.

### Actual missing-arc failure at 21

Use Transfer 364's group labels (x,a)↦x+7a and S={2,4,6,10,11,13,14,15,17,20}. The group acts regularly, so every vertex occurs in every position of a Hamilton path H/21 times. Yet 0→7 is absent, and L_(0,7) has the following coefficients in ascending degree:

```
530343440837,480573510514,484954011216,484574023005,
485203967397,485420974483,485370211477,485316159050,
485292362488,485283543661,485289845268,485306533614,
485346601937,485385551341,485351689992,485177670991,
484472446553,484876817412,480549536714,530115063673
```

They are not palindromic, already the endpoints differ by 228,377,164. Their sum is 9,784,203,961,623, and their alternating sum is 144,266,135. This is precisely NONHAM(0,7), not a scalar M diagonal error. Thus position uniformity neither implies the palindrome nor signed NONHAM vanishing. Replay code (same safe-integer checks as Transfer 364, now retaining each split size):
```js
function semidirect(mask,b){
 let n=21;let mul=(g,h)=> ((g%7+[1,2,4][Math.floor(g/7)]*(h%7))%7)+7*((Math.floor(g/7)+Math.floor(h/7))%3);
 let inv=Array.from({length:n},(_,g)=>Array.from({length:n},(_,h)=>h).find(h=>mul(g,h)===0));
 let pairs=[];for(let g=1;g<n;g++)if(g<inv[g])pairs.push([g,inv[g]]);
 let S=pairs.map((p,i)=>p[mask>>i&1]);let A=Array.from({length:n},(_,g)=>Array.from({length:n},(_,h)=>S.includes(mul(inv[g],h))));
 let U=Array.from({length:n},(_,i)=>i).filter(i=>i!==0&&i!==b),m=U.length,N=1<<m,dp=new Float64Array(N*m);
 function bank(root,rev){dp.fill(0);let sums=new Float64Array(N);sums[0]=1;let ins=U.map(j=>U.reduce((z,i,k)=>z|((rev?A[j][i]:A[i][j])?1<<k:0),0));
 for(let j=0;j<m;j++)dp[(1<<j)*m+j]=+ (rev?A[U[j]][root]:A[root][U[j]]);
 for(let s=1;s<N;s++){let val=0;for(let x=s;x;x&=x-1){let jb=x&-x,j=31-Math.clz32(jb),old=s^jb;if(old){let q=0;for(let y=old&ins[j];y;y&=y-1){let k=31-Math.clz32(y&-y);q+=dp[old*m+k]}if(!Number.isSafeInteger(q))throw Error("overflow");dp[s*m+j]=q}val+=dp[s*m+j]}if(!Number.isSafeInteger(val))throw Error("overflow sum");sums[s]=val}return sums}
 let E=bank(0,true),B=bank(b,false),x=0,bound=0,profile=Array(m+1).fill(0);for(let s=0;s<N;s++){let p=0;for(let q=s;q;q&=q-1)p^=1;let z=E[s]*B[N-1-s];let k=0;for(let q=s;q;q&=q-1)k++;profile[k]+=z;bound+=z;x+=(p?-1:1)*z;if(!Number.isSafeInteger(bound))throw Error("bound overflow")}return {mask,b,S,x,bound,profile}
}
console.log(semidirect(317,7));
```

Three archives: [restricted-sum AP rigidity](https://github.com/eliottcassidy2000/math/commit/dd9b973912a527adc95b4f22797c2b68ca431352) contrasts a genuine equality-case classification against a tempting aggregate inference; [infinite-game recursion rank](https://github.com/eliottcassidy2000/math/commit/5465c58ed70893e24bd4cc6b9d25ea1bda319908) retains the gate not just aggregate count; [cyclotomic cut-and-project](https://github.com/eliottcassidy2000/math/commit/8c85fbb5ab16a90872e2fb9cb498fa6a8af92ec4) is a symmetry analogy rather than a proof of parity. The [peer's marked Cayley-observer correction](https://github.com/eliottcassidy2000/each-problem/commit/77de4c05ac1b8823f825a23c6926de779fb99430) likewise distinguishes marked interface from uniform global information. Remaining question: classify groups and connection sets with all marked L_ab palindromic (stronger than M scalar), rather than trying to prove the now-refuted uniform implication.
