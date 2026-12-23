# S5937 — the common-order octal norm gate and a first physical prime edge

Source [Zsigmondy strong packets and square wedge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/zsigmondy_strong_packets_square_wedge_20261208/README.md); earlier [centered spoke and signed mirrors](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/cullen_woodall_carmichael_spokes_20261208/README.md). The source distinguishes birth of a primitive prime and birth of a physical strong component. We add a third independent relation: whether two primes sharing a primitive clock can meet on the square-sum graph.

Related [S5935 Pell residual](https://github.com/eliottcassidy2000/each-problem/commit/fec23373cf1bea87ec1a980a2e7e5b0ebb2086fc), [S5936 Smith address](https://github.com/eliottcassidy2000/each-problem/commit/116f75efafd4b1394a06064a9c08c95221b74424), and [neighbor cyclic simple-group contrasts](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/absolute_cyclic_marked_simple_groups_20261209/README.md) explain why a shared cyclic order cannot be collapsed into a shared relational address. Peer Kaczynski's [unbounded SCC projective decoder](https://github.com/eliottcassidy2000/each-problem/commit/e30aded5ddc2247d51caf275dbc218329133a072) retains the physical stabilizer where scalar data would forget names.

## 1. Any pair of clocks: exact common congruence gate

Suppose odd primes p,q have orders a,b of 2 respectively and p+q=t^j for j≥2. Let A=lcm(2,a), B=lcm(2,b), g=gcd(A,B). Then p≡1 mod A, q≡1 mod B. Consequently t^j≡2 mod g. Since both primes are odd, t is even; hence 4 cannot divide g. For each odd prime power ℓ^e||g the unit group is cyclic, so
```
h=φ(ℓ^e), c=gcd(j,h):
2^(h/c)≡1 mod ℓ^e
```
is necessary and sufficient for the local root, with exactly c residue classes for t modulo ℓ^e. The dyadic factor has one class t≡0 mod2. Multiplying the local counts gives the exact root bank.

In fact this is **sufficient for the positive integer congruence model**, not just a list of obstructions: for any returned t modulo g take t arbitrarily large in that class. Solve A u+B v=t^j−2 with positive u,v by one linear Diophantine congruence, choosing u in a finite positive residue range mod B/g and v large. This produces arbitrarily large positive odd addresses 1+Au,1+Bv. Neither primality nor exact multiplicative order is implied by such an address. Actual primitive primes for a given order must divide a fixed Mersenne number, so the difference is decisive.

For squares the condition becomes v₂(g)=1 and every odd prime divisor of g is 1 or 7 mod8 (quadratic reciprocity for 2; simple-root lift to every ℓ^e). In particular the same-order case has g=lcm(2,d), so all orders d divisible by 4, or having a prime factor 3 or 5 mod8, have **zero** square-sum edges, regardless of the size of the two primes. This proves the archival example at d=11 by its order, not by checking only 23+89.

## 2. Same order: the marked signed wedge is entirely split or empty

Write d=2^e m, m odd. The gate requires e=0 or 1 and all prime factors of m split in Q(√2). On a genuine equal-order edge p+q=(2s)^2, one prime is 1 mod4 and the other 3 mod4. A prime 1 mod4 compatible with e≤1 must be 1 mod8, since 2 is nonsquare at 5 mod8 and then v₂(ord_p 2)=2. A prime 3 mod4 has v₂(ord_p2)=0 iff it is 7 mod8, and 1 iff it is 3 mod8. Therefore the exact residue types for the oriented edge (p_+,p_−) are:
```
e=0: (1,7) mod8, s even;
e=1: (1,3) mod8, s odd.
```
The roots give s²≡2^(−1) mod m; exactly 2^ω(m) classes of s modulo 2m satisfy that and the prescribed parity. This bound is sharp in the **integer address model with octal types retained**: take p_+≡1 mod8 and p_−≡7 or3 mod8, both ≡1 mod m; their two CRT classes sum to 4s² modulo 8m, and positive complementary addresses exist for sufficiently large s in each class. This retains the signs in the original 1/8 wedge. All odd divisors of the clock must split, whereas the S5935 Pell residual allows inert factors with even valuations. They are two different uses of the very same octal norm classification.

The set of possible equal-clock square-edge orders has natural density zero, even before considering primality. For a finite set of primes 3 or5 mod8, the surviving fraction is at most the product of (1−1/ℓ) times 3/4 from excluding multiples of4. The reciprocal sums of primes in those classes diverge (classical Dirichlet theorem on primes in arithmetic progressions in its reciprocal-sum form), so the upper density tends to zero. This is an order-index obstruction, not a density statement about prime-pair weights.

## 3. An actual equal-clock edge, not just the permitted residue pattern

Exact enumeration of all primes ≤5,000,000 gives one square-sum edge with common order:
```
p=315643, q=2945993, d=105214=2·31·1697,
p=3d+1, q=28d+1, p+q=3261636=1806²,
s=903.
```
Both odd factors of d are 1 or7 mod8. The oriented residue type is (q,p)=(1,3) mod8 as predicted. The order certificate is
```
            2^d    2^(d/2)    2^(d/31)   2^(d/1697)  (mod prime)
p           1      315642     94591      255
q           1      2945992     546642     1016128
```
Trial division through each square root certifies primality. The signed wedge sources are (q−1)/4=736498 and (p+1)/4=78911; their sum 815409=903² and their parities differ. So the first finite equal-clock edge is on mixed shortcut rails, not two synchronized same-sign steps. This shows the gate is not an impossibility theorem.

## 4. Exhaustive finite replay

Linear sieve produced 348513 primes including 2, grouped each odd prime by exact order. For each order with at least two primes, tested every unordered pair: 16034 groups, 989 passing the octal-order gate, 19546 pairs total. Exactly one edge, above. This establishes the earliest edge by maximum endpoint within the scan; no global uniqueness claim.

```js
const N=5000000,spf=new Int32Array(N+1),ps=[];
for(let i=2;i<=N;i++){
 if(!spf[i]){spf[i]=i;ps.push(i)}
 for(let p of ps){if(p>spf[i]||p*i>N)break;spf[p*i]=p}
}
function pow(a,e,p){let r=1;while(e){
 if(e&1)r=r*a%p;a=a*a%p;e>>=1
}return r}
let map=new Map();
for(let p of ps.slice(1)){
 let d=p-1,n=d;
 while(n>1){let q=spf[n];while(n%q===0)n/=q;
   while(d%q===0&&pow(2,d/q,p)===1)d/=q}
 if(!map.has(d))map.set(d,[]);map.get(d).push(p)
}
let count=0,groups=0,eligible=0,tests=0,edges=[];
for(let [d,arr] of map){
 if(arr.length<2)continue;groups++;
 let t=d,ok=d%4!==0;
 while(t>1){let q=spf[t];if(q!==2&&q%8!==1&&q%8!==7)ok=false;
   while(t%q===0)t/=q}
 if(ok)eligible++;
 for(let i=0;i<arr.length;i++)for(let j=0;j<i;j++){
   let s=arr[i]+arr[j],r=Math.floor(Math.sqrt(s));tests++;
   if(r*r===s){if(!ok)throw Error("gate");count++;
     edges.push({d,p:arr[j],q:arr[i],r})}
 }
}
console.log({N,primes:ps.length,groups,eligible,tests,count,edges});
```
Computations use exact JS integer products below 2^53 (p²≤25·10^12). All named roots and conditions proved independently. The ordered-join tournament count associated to a product of the primes does not determine whether its factors meet on this graph. Conversely the square edge does not by itself construct arbitrary prime Hamiltonian counts. The next source uses local cyclic comparison in prime-order groups, where the same distinction can be tested on character packets rather than just integers.
