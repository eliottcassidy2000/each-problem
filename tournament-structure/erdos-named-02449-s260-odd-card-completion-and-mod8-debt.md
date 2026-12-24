# S260 — integral odd-card completion and the first nonlinear deletion debt

[S260](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L43727) asks for contradiction grammar and certificate legality, rather than numerical analogies to H=7/21. This session gives exact universal consistency rules for H-decks, and identifies where a scalar deletion compiler breaks.

## Exact odd-card completion

For a tournament on V, let h(S)=Hamilton-path count of T[S], h(empty)=1. Use the archived odd-cycle-forest (OCF) identity h(S)=sum over vertex-disjoint directed odd-cycle collections contained in S of 2^{number of cycles}, including the empty collection. Write c(A) for the number of directed cycles with support exactly A (odd size >=3); let X_A=product of x_i in the squarefree ring Z[x_i]/(x_i^2). Then

```
F(x)=sum_S h(S) X_S
    = product_i(1+x_i) product_{A odd, |A|>=3}(1+2c(A) X_A).
F(x) F(-x)=1.
```

The identity follows directly because X_A^2=0, and each cycle has odd support. It is also a special case of the archived [squarefree port determinant ratio](https://github.com/eliottcassidy2000/math/blob/ce1e9c0dd7478ab275d7afb8f291e7ea63146217/05-knowledge/results/session316_hinge_and_signed_repairs_20261113/SQUAREFREE_PORTS.md).

Consequently, for every nonempty even S, choose any marked a in S. Coefficient comparison pairs each proper B with its complement, yielding the **division-free** formula

```
h(S)=sum_{a in B proper subset S} (-1)^(|B|+1) h(B) h(S\B).
```

No division by 2 or assumption that the ground-field characteristic is odd. Induct on size to reconstruct all even cards from odd cards; singletons fixed at 1. Odd support c(A) is then recovered by recursively subtracting all proper disjoint packings from h(A) and dividing the residual integer by 2. This also gives a necessary-and-sufficient formal OCF deck test: odd-card residuals must be nonnegative even integers, even cards must obey the paired formula. The criterion is for an abstract multiset of odd support atoms; actual tournament orientation realizability still needs S259b's arc-bit test and cycle multiplicity constraints.

Stronger coding statement: modulo 2^k, the odd-card values h(A) (|A|>=3) are independent arbitrary odd residues in this **abstract** model. Choose c(A) mod 2^{k-1} successively by size using the triangular leading term 2c(A), then choose nonnegative representatives. Every such input has exactly one full-deck residue completion. There are 2^((k−1)(2^{n−1}−n)) formal decks. Thus no smaller subset of odd-card coordinates alone suffices for universal abstract completion. This is not a count of actual tournament isomorphism classes.

## Sharp shallow deletion law

For |S|=n even let D_j=sum_{|J|=j} h(S\J). A packing of r cycles with u unused vertices contributes 2^r binom(u,j) to D_j. Since u≡r mod2 for even n,

```
h(S) = 1−n+D_1 (mod 4).
```

At the next bit let P be parity of the number of unordered pairs of vertex-disjoint odd directed cycles. Let B_3=sum_{|J|=3}(h(S\J)−1)/2 mod2. Then

```
h(S) = 1−n+D_1+4(P+B_3) (mod 8).
```

Proof by packing size: constant terms cancel; r=1 contributes 2(1−u), congruent to 4 binom(u,3) mod8 for odd u (Lucas or four residues mod4); r=2 contributes 4(1−u)=4 mod8 for even u; r>=3 vanish. B_3 reads only single-cycle contributions, exactly their binom(u,3) parity. P is obtainable from odd-card parity data: c(A) mod2 = Boolean Möbius transform of (h(B)−1)/2 mod2 on B subset A, and P=sum_{unordered disjoint A,B} c(A)c(B) mod2. It is genuinely quadratic.

## Finite sharpness on actual tournaments

For every tournament on 3..6 labelled vertices, calculate all H cards with endpoint dynamic programming. Group by the sorted one-deletion scalar deck. Results:

```json
[
  {
    "n": 3,
    "keys": 1,
    "mixed": 1,
    "max": 2,
    "ex": {
      "d": [
        1,
        1,
        1
      ],
      "min": 1,
      "max": 3,
      "lo": 0,
      "hi": 2
    }
  },
  {
    "n": 4,
    "keys": 3,
    "mixed": 0,
    "max": 0,
    "ex": null
  },
  {
    "n": 5,
    "keys": 8,
    "mixed": 1,
    "max": 2,
    "ex": {
      "d": [
        3,
        3,
        5,
        5,
        5
      ],
      "min": 13,
      "max": 15,
      "lo": 41,
      "hi": 40
    }
  },
  {
    "n": 6,
    "keys": 31,
    "mixed": 1,
    "max": 4,
    "ex": {
      "d": [
        5,
        5,
        9,
        9,
        13,
        13
      ],
      "min": 29,
      "max": 33,
      "lo": 154,
      "hi": 145
    }
  }
]
```

For n=6 there is exactly one mixed deletion-deck key: (5,5,9,9,13,13). The parent can have H=29 or H=33. Both score multisets are (1,2,2,3,3,4), both have six directed triangles, both have the same D1=54. Their odd-cycle-pair counts are respectively 1 and 2. Thus score data, one-deletion scalar deck (even with vertex labels after permutation to align the entries), and the entire third-deletion scalar sum still do not determine the next bit. The masks are 154 and 145 with bit i for the lexicographic unordered pair a<b and 1 meaning a→b. Both have h≡1 mod4 but differ mod8. In particular this is stronger than a comparison of just summed one-deletion polynomials. It is not a statement about the entire isomorphism-valued deletion deck.

All 1,031,642 even induced-card identities across labelled tournaments of order2..6 were verified independently by endpoint DP, including both modular laws. The all-order proofs do not rely on this finite replay.

## Archive and peer connections

* [November squarefree port algebra](https://github.com/eliottcassidy2000/math/blob/ce1e9c0dd7478ab275d7afb8f291e7ea63146217/05-knowledge/results/session316_hinge_and_signed_repairs_20261113/SQUAREFREE_PORTS.md): complementary subset product now yields a literal odd-to-even compiler.
* [Odd unread torsion/pair-cycle atlas](https://github.com/eliottcassidy2000/math/blob/ce1e9c0dd7478ab275d7afb8f291e7ea63146217/research/weil-gilbreath-minimal-odd-unread-torsion-pair-cycle.md): a pair cycle can carry odd torsion despite first marginals; here two disjoint odd supports carry the missing binary digit.
* [Chan–Pak contact cost](https://github.com/eliottcassidy2000/math/blob/ce1e9c0dd7478ab275d7afb8f291e7ea63146217/05-knowledge/results/chanpak_minimal_core_grammar_20261122/README.md): vertex addition is an exact weighted cut, while removal parity gives a different exact restriction.
* Peer [second deletion layer](https://github.com/eliottcassidy2000/each-problem/commit/c5e894fd74c218fedd06f0d9a26aae37b3f8e02f) distinguishes weighted profiles with equal first layers. Here an actual one-deletion scalar alias at order six is already explained by the pair-parity bit. Peer [integral norm cycle](https://github.com/eliottcassidy2000/each-problem/commit/a6b942ac9b6e347e268a19838bf7ee98fddd49ff) emphasizes why dividing by the shore size is invalid; our even completion likewise pairs complementary terms BEFORE reduction.

## Replay

```js
let globalChecks=0;
for(let n=2;n<=6;n++){
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 let N=1<<n,pop=Array.from({length:N},(_,s)=>s.toString(2).replace(/0/g,"").length),A=new Int8Array(n*n),dp=new Int32Array(N*n),H=new Int32Array(N),D=new Map();
 for(let m=0;m<2**E.length;m++){
  E.forEach(([a,b],i)=>{A[a*n+b]=(m>>i)&1;A[b*n+a]=1-A[a*n+b]});dp.fill(0);H.fill(0);H[0]=1;
  for(let s=1;s<N;s++){
   for(let j=0;j<n;j++)if(s>>j&1){let t=s^(1<<j),z=0;if(!t)z=1;else for(let k=0;k<n;k++)if(t>>k&1&&A[k*n+j])z+=dp[t*n+k];dp[s*n+j]=z;H[s]+=z}
   if(pop[s]%2!==0)continue;
   let low=s&-s,x=0;for(let b=(s-1)&s;b;b=(b-1)&s)if(b&low)x+=(pop[b]%2?1:-1)*H[b]*H[s^b];
   if(x!==H[s])throw Error("exact recurrence");
   let sum=1-pop[s];for(let j=0;j<n;j++)if(s>>j&1)sum+=H[s^(1<<j)];if((sum-H[s])%4)throw Error("mod4");
   let odd=[];for(let b=s;b;b=(b-1)&s)if(pop[b]>=3&&pop[b]%2){let z=0;for(let c=b;;c=(c-1)&b){z^=((H[c]-1)>>1)&1;if(c===0)break}if(z)odd.push(b)}
   let pair=0;for(let i=0;i<odd.length;i++)for(let j=i+1;j<odd.length;j++)if(!(odd[i]&odd[j]))pair^=1;
   let sum3=0;for(let b=s;b;b=(b-1)&s)if(pop[b]===3)sum3^=((H[s^b]-1)>>1)&1;
   if((H[s]-sum-4*(pair^sum3))%8)throw Error("mod8");globalChecks++;
  }
  let d=Array.from({length:n},(_,v)=>H[N-1^(1<<v)]).sort((a,b)=>a-b).join(),h=H[N-1],e=D.get(d);
  if(!e)D.set(d,{min:h,max:h,lo:m,hi:m});else{if(h<e.min){e.min=h;e.lo=m}if(h>e.max){e.max=h;e.hi=m}}
 }
 console.log(n,D.size,[...D].filter(([d,e])=>e.min!==e.max));
}
console.log(globalChecks);
```

Scope: an exact transfer guard for H-decks, not an H=7/21 proof of the LRC, nor a claim that every formal deck is tournament realizable. 
