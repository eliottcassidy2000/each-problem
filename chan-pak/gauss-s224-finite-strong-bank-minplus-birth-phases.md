# S224 transfer — exact prime-power birth phase and converse census for a bounded strong carrier

Status: proved finite-bank min-plus theorem and all-k physical ordered-component example from the audited order-eight inventory. Not the unrestricted global birth order at large k.

Sources:
- [S224 birth recursion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session224_first_occurrence_20261107/proof/PROOF.md), [audited birth ledger](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session224_first_occurrence_20261107/census/birth_fibers.csv).
- [S223 Moon-chain conditional fiber](https://github.com/eliottcassidy2000/each-problem/commit/6ec8b2c754df20698fc4efadbc16559a1482383a) keeps the number of physical carry blocks and converse types, not just H.
- [S221 growth pressure](https://github.com/eliottcassidy2000/each-problem/commit/b6b0490effc8bd92fa6953cbc570635f615d661e) concerns noncommuting positive continuants, in contrast to additive cost here.
- [Hadamard matched prefix](https://github.com/eliottcassidy2000/each-problem/commit/c25474383932d47c78ddd7cedf1b725224fbe7fd) asks how to preserve formal continuation without losing distinct heights. Here critical words at equal scalar count have exact multiplicity and eventual residue classes.

## 1. General finite bank

Fix an odd prime p and finitely many allowed positive exponents j. For each j take all allowed minimal strong components with H=p^j, common order c_j, ordinary multiplicity a_j>0 and self-converse multiplicity s_j. Other larger components at that j cannot contribute to an optimal ordered SCC word. All such words are literal tournaments with no singleton SCC. Empty word b(0)=0 is an auxiliary boundary.

Let p^k birth cost restricted to the bank be b(k)=min sum c_j over ordered words with sum j=k. Let lambda=min c_j/j=C/D in lowest terms; assign nonnegative integer defects d_j=D c_j-Cj. Critical letters have d_j=0. Let g be the gcd of critical exponents. For each residue r mod g reachable by words, let delta_r be the minimum sum d_j over *noncritical* exponents with sum j=r mod g (empty permitted at r=0). If r cannot be reached, its cost is infinite forever.

**Theorem.** For every reachable r, and all sufficiently large k in that residue,
 b(k)=(Ck+delta_r)/D.

Moreover the minimizing words are exactly those whose noncritical ordered subsequence has defect delta_r and residue r; their remaining exponents are critical. For proof, subtract Ck from D times total cost to get the defect. The minimum residue defect yields a lower bound. Every minimizing noncritical sequence has bounded length (each d_j>=1), so only finitely many exist. After removing one such sequence, all sufficiently large remaining multiples of g are representable by critical exponents: divide by g and use the standard numerical semigroup argument (finite gcd-one generating set, minimal residue representatives mod one generator, add that generator). This proves both equality and the classification.

Let A(z)=sum over critical j of a_j z^j. For each minimal-defect noncritical exponent sequence w=(j_1,...,j_m), weight a_w=product a_j and size |w|=sum j. There are m+1 slots for arbitrary words of critical letters, with generating function 1/(1-A(z)) per slot. Thus the eventual ordinary birth multiplicities on residue r are coefficients of

 G_r(z)=sum_w a_w z^|w|/(1-A(z))^(m+1).

All w in this finite sum have size r mod g. A sum over ordered subsequences, not unordered partitions, distinguishes actual SCC words. The denominator identifies a precise finite-state obstruction at each residue. With rho in (0,1] the positive solution A(rho)=1, and m_r the maximum noncritical sequence length in the sum, the eventual multiplicity is Theta(k^m_r rho^-k) along r. Indeed after replacing z^g by y the critical polynomial has gcd-one support, and its unique smallest-modulus zero of 1-A is simple positive (strict triangle inequality at other phases). The positive numerators prevent cancellation. If the critical bank is a single unique letter the root is 1 and the degree is still correct. This is a finite-bank phenomenon, not an assertion that increasingly large strong components cease improving unrestricted birth costs.

The source palindrome formula gives the restricted self-converse multiplicity at k by summing N((k-j)/2)s_j over centers j including empty j=0, exact when k-j even and 2b((k-j)/2)+c_j=b(k). Hence even optimal words need not give a self-converse class.

## 2. Actual order-eight 3-power SCC bank

Use every nontrivial strong component of order <=8, with H a power of 3. The maximum H at order <=8 is 661 in S224's audited birth ledger, so allowed exponents are j=1,...,5 only (3^6=729). Their minimal birth orders, ordinary and self-converse counts are

 j       1  2  3  4  5
 c_j     3  5  6  7  8
 a_j     1  2  2 11 30
 s_j     1  2  0  1  0

These are all strong: for each j<=5 every factorization into two or more smaller positive exponents has cost strictly above the observed birth order from the same table. This is a check of the inherited census, not a rerun of it. All strong components larger than the listed minimum for a given j may be discarded from the optimum.

Minimum ratio is 8/5, critical j=5 only, and defects (7,9,6,3,0) for j=1..5. Direct check of the finite noncritical residue problem gives

 r  delta_r  optimal noncritical multisets
 0     0     empty
 1     7     {1}
 2     9     {2}, {3,4}, {4,4,4}
 3     6     {3}, {4,4}
 4     3     {4}

Proof of minimality: each defect <=9 may use one exponent 1,2,3, or up to three 4's (with one 3 and one 4 also allowed); list sums with cost <=9 and compare residue. Every minimum can already use the singleton exponent r (or empty for r=0), so the exact cost law holds even for small k, not merely eventually.

Let k=5q+r, R(q)=30^q for q>=0 and zero otherwise. Then for k>=0 (empty convention at k=0) minimal restricted order is (8k+delta_r)/5, and class count N is

 r=0: R(q)
 r=1: (q+1)R(q)
 r=2: 2(q+1)R(q)+22q(q+1)R(q-1)+1331 binom(q+1,3)R(q-2)
 r=3: 2(q+1)R(q)+121 binom(q+1,2)R(q-1)
 r=4: 11(q+1)R(q).

Count by choosing positions of noncritical letters and their actual class types. In particular 3^7 has 164 classes at order 13 in this bounded bank; 3^12 has 10,691 at order 21. These need not be birth classes in the unrestricted spectrum since order>8 strong components may lower cost or add ties.

The self-converse counts S, with zero in all unlisted parity cases, are:

 r=0, q even: R(q/2)
 r=1, q even: R(q/2)
 r=2, q even: 2R(q/2)+11(q/2)R(q/2-1)
 r=3, q odd: 11(q+1)/2 R((q-1)/2)
 r=4, q even: R(q/2).

The central critical letter j=5 can never be self-converse because s_5=0. Similarly no central j=3 is possible. A palindromic exponent word must have at most one odd multiplicity; the center type must itself be self-converse. Applying these facts to the five minimal noncritical multisets proves the formula. Thus restricted optimal self-converse words occur exactly at k≡0,1,2,4,8 mod10 (k>0). This is a literal structural birth phase. Ordinary class entropy rate in k is log(30)/5, while on the allowed residues self-converse rate is half, so the proportion tends to zero exponentially even in those residues where there is a nonzero center. Pairwise converse count is (N-S)/2.

## 3. Independent recurrence replay

```js
const cost=[0,3,5,6,7,8],A=[0n,1n,2n,2n,11n,30n],C=[1n,1n,2n,0n,1n,0n];
let b=[0],N=[1n],S=[1n],ds=[0,7,9,6,3];
function choose(n,k){if(n<k||n<0)return 0n;let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v;}
const pow=q=>q<0?0n:30n**BigInt(q);
function f(k){let q=Math.floor(k/5),r=k%5,n=0n,s=0n;
 if(r===0){n=pow(q);if(!(q%2))s=pow(q/2);}
 if(r===1){n=BigInt(q+1)*pow(q);if(!(q%2))s=pow(q/2);}
 if(r===2){n=2n*BigInt(q+1)*pow(q)+22n*BigInt(q*(q+1))*pow(q-1)+1331n*choose(q+1,3)*pow(q-2);if(!(q%2))s=2n*pow(q/2)+(q>=2?11n*BigInt(q/2)*pow((q-2)/2):0n);}
 if(r===3){n=2n*BigInt(q+1)*pow(q)+121n*choose(q+1,2)*pow(q-1);if(q%2)s=11n*BigInt((q+1)/2)*pow((q-1)/2);}
 if(r===4){n=11n*BigInt(q+1)*pow(q);if(!(q%2))s=pow(q/2);}
 return [(8*k+ds[r])/5,n,s];
}
for(let k=1;k<=100;k++){
 b[k]=Infinity;N[k]=0n;
 for(let j=1;j<=Math.min(5,k);j++){
  let v=cost[j]+b[k-j];if(v<b[k]){b[k]=v;N[k]=0n;}
  if(v===b[k])N[k]+=A[j]*N[k-j];
 }
 S[k]=0n;
 for(let j=0;j<=5;j++){if(k<j||(k-j)%2)continue;let l=(k-j)/2;if(2*b[l]+cost[j]===b[k])S[k]+=N[l]*C[j];}
 let [x,y,z]=f(k);if(x!==b[k]||y!==N[k]||z!==S[k])throw [k,x,y,z,b[k],N[k],S[k]];
}
console.log("100 exact tests");
```

Next: as the allowed strong order grows, track how the critical slope and residue defect graph change. To turn this into an unrestricted theorem one must bound the efficiency of all future strong components; repeated finite-bank closure alone cannot certify that.
