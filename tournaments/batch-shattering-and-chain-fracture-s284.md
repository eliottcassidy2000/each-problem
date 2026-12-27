# S284: coupon-collector shattering and chain fracture are asymptotically independent

Source: [S284 marked batch grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session284_structural_births_20261112/extension/PROOF.md). This extends the batch survival theorem by conditioning on **every external signature actually being present**, rather than using only the unconditioned random extension.

## Exact finite joint law
Fix a labelled tournament T on n old vertices whose homogeneous-pair forest J has b path components and m=n−b edges. Add k newborns with independent fair orientations; their q=2^k signatures are independent uniform colors on old vertices. Let Y count old homogeneous edges whose endpoints retain equal signatures. Let S be the event all q signatures occur (the newborn boundary is externally shattered). The exact joint generating polynomial is
```
q^n E[z^Y 1_S] = Σ_(j=0)^q (−1)^j binom(q,j) (q−j)^b (q−j−1+z)^m.
```
To prove it, exclude a named set of j colors. Choose one root color for each path component; each next vertex chooses either its parent's color (weight z) or one of q−j−1 other colors. Multiply over the forest and inclusion-exclude named absent colors. The term j=q is zero since b≥1. This exact formula also works when shattering is impossible (n<q), with zero result. For a specific set of r old edges, all survive under S in exactly q! S(n−r,q) assignments (contract r forest edges), giving conditional factorial moments (m)_r S(n−r,q)/S(n,q), where the latter S denotes a Stirling number.

## Coupon window: exact asymptotic independence, including a rare zero-edge event
Let q→∞ through powers of two and n=q(log q+c+o(1)) with c fixed; log is natural. The parent may vary arbitrarily. Without conditioning, equal-edge choices are independent Bernoulli(1/q), so Y~Bin(m,1/q).

Condition on the literal set of y equal edges. For any j named absent colors, their conditional avoidance probability is exactly
```
((q−j)/q)^b ((q−j−1)/(q−1))^(m−y).
```
The root color choices and the forced-equal/proper-edge choices are uniform. This depends only on y. For each fixed j and uniformly y≤(log q)^2 and every parent,
```
binom(q,j) Pr(j named colors absent | Y=y) → e^(−cj)/j!.
```
Indeed expanding the logarithms, the linear term is −j(b/q+(m−y)/(q−1))=−j(log q+c)+o(1); the total quadratic remainder is O_j(n/q²). Thus finite Bonferroni inclusion-exclusion bounds give Pr(S|Y=y)→exp(−e^(−c)) uniformly on that y range. Markov and E Y≤n/q=O(log q) imply Y lies in the range with probability 1−o(1). Bayes then gives
```
d_TV(Law(Y|S), Bin(m,1/q)) → 0.
```
In particular Pr(S,Y=0)=(1−1/q)^m (exp(−e^(−c))+o(1)), uniformly in the parent, even when Y=0 is rare.

The archive bound for the expected number of homogeneous pairs involving newborns is epsilon=(nk+binom(k,2))/2^(n+k−2). Thus the joint event S and a fully pair-free child differs from S,Y=0 by at most epsilon, negligible relative to (1−1/q)^m≥(1−1/q)^n≈e^(−c)/q. Consequently
```
Pr(S and pair-free child) ~ exp(−e^(−c)) (1−1/q)^m.
```
For bounded starting core b=O(1), this is exp(−c−e^(−c))/q. For m/q→lambda it instead tends to exp(−lambda−e^(−c)). In the first case the shattering threshold still leaves ~log q old homogeneous edges, while the second has a finite survivor clock. This is independent fair labelled arc growth and a named boundary, not maximum VC dimension over all boundaries or uniform unlabelled tournament generation.

## Finite verification
Exhaustively assigned q=2,3,4 colors to paths with n=1..8 and all b=1..n (one path plus b−1 isolated vertices). Compared the coefficient for every y against the direct number of surjective assignments and the unconditional count. All 360 coefficient controls and 747322 assignments agreed. Code:
```js
let checks=0,assignments=0;
for(let n=1;n<=8;n++)for(let q=2;q<=4;q++)for(let b=1;b<=n;b++){
 let m=n-b,counts=Array(m+1).fill(0),all=Array(m+1).fill(0);
 for(let code=0;code<q**n;code++){let a=[],z=code,mask=0;for(let i=0;i<n;i++){a.push(z%q);mask|=1<<(z%q);z=Math.floor(z/q)}
 let y=0;for(let i=0;i<m;i++)if(a[i]===a[i+1])y++;all[y]++;if(mask===2**q-1)counts[y]++;assignments++}
 let choose=(n,k)=>{let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a};
 for(let y=0;y<=m;y++){
  let exact=choose(m,y)*Array.from({length:q+1},(_,j)=>(-1)**j*choose(q,j)*(q-j)**b*(q-j-1)**(m-y)).reduce((a,b)=>a+b,0);
  if(counts[y]!==exact||all[y]!==choose(m,y)*q**b*(q-1)**(m-y))throw Error("fail");checks++;
 }
}
console.log(checks,assignments)
```

## Cross-archive mechanisms
- [Marked adjacency-wheel Poisson/Gumbel window](https://github.com/eliottcassidy2000/math/commit/04bbde21c37d6e10c38125c4feef5eeee085b0c5): retain the named missing coupons and control conditional absence instead of assuming different events independent. Our randomness is the actual independent signature assignment, not primes.
- [Multicolor omission coupling and Moore singleton rigidity](https://github.com/eliottcassidy2000/math/commit/c421de47a945420da72c67d415b6edf5c2ef2674): a missing-color obstruction on a graph requires actual local edges; here the chain forest gives an exact proper-coloring product.
- [Walsh OCF component factorization](https://github.com/eliottcassidy2000/math/commit/3d72ca09cf120fafa1a9e2ad58cc6727ef5e689e): contract the literal chosen forest before averaging its interior. Here the contracted equal edges retain the precise quotient used for surjections.
- Peer [all-component odd-cycle collapse](https://github.com/eliottcassidy2000/each-problem/commit/e88011e2ca59ffa89010b74c39004c1a4773e0b8) similarly corrects a generating function by retaining the marked paths. In our theorem forest acyclicity makes the missing-color product exact.

Chan–Pak and A000568 enumeration remain open; this is a conditional random growth result at a specified boundary.
