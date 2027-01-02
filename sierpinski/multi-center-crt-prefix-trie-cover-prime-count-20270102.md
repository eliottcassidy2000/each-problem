# Multi-center CRT-star packing by an exact digit trie

A new finite-cover obstruction for Sierpinski candidates, with all axis primes independently certified. This combines the recent signed-clock idea and Pocklington/order certificates, including the [certified signed -196 row](https://github.com/eliottcassidy2000/each-problem/commit/88e29d0b00628f223b096b5b0fa414af0173e4a9). It does NOT imply that a Sierpinski number must admit a finite cover, or give a positive-exponent prime witness.

## The theorem

Let a finite prime covering system for k*2^n+1 on positive integer n be hypothesized. By the orders of 2 mod its odd covering primes, it extends periodically to all integer n; at n=-h its guards are precisely prime divisors of k+2^h. Let n_i=-h_i be finitely many marked centers with pairwise coprime signed row integers N_i=k+2^h_i. Suppose F_i divides ord_p(2) for EVERY prime p|N_i, with factorizations F_i=product q^a_i(q) established separately.

For every q dividing some F_i build a q-adic prefix trie of ALL centers n_i, represented in least-significant-digit-first order. At depth j-1, call a node active if at least one center in that prefix has a_i(q)>=j. Count its empty q-adic children, where empty means NO center, even an inactive one, lies in that child's cylinder. Let K be the total number of such children over all active nodes and every axis q.

Then any finite cover contains at least **number of marked centers + K distinct covering primes**. This is a directly computed union-of-tries bound rather than subtracting pairwise star-overlap estimates. In particular each center-free child requires an additional prime whose order is divisible by q^j, simultaneously disjoint from the credit on every other child or axis.

### Proof

Let L be the lcm of all covering orders; it is a multiple of every F_i since each center must be covered. Use CRT coordinates mod the full primary powers in L. For each counted empty child choose a center n_i in its active parent (with a_i(q)>=j); construct a test exponent that changes its q-coordinate to the empty child by changing the j-th digit, leaving all other coordinates equal to n_i.

Every prime covering n_i has q^j dividing its order, hence misses this test. Any covering class through the test must therefore avoid n_i. The test and n_i differ only in the q-coordinate and agree through the first j-1 digits. To exclude n_i, that class must fix at least j q-digits, hence is confined to the chosen empty child on the q-axis. It cannot cover ANY of the original centers.

At one axis q, these empty children are disjoint: each has a parent containing a center, so an empty child cannot properly contain a second such child. Thus no guard can cover tests in distinct empty children at the same axis. On different axes, the second test has its q-coordinate equal to its original center; no center belongs to the first empty child. Hence the guards required by different axes are also distinct. Finally the center guards are distinct across centers because their corresponding N_i are pairwise coprime. This proves the bound. All tests are in the actual finite period and can be represented by positive exponents; no assumption about other axes or their powers is needed.

## Literal four-row application, k=21181

Use centers n=-28,-196,-268,-316. The independently checked common-order factors are:

| center | forced prime factors of the order (exponents shown) |
|---:|---|
|-28|2²,7,9587737|
|-196|2²,7,19,2777,4774723,13173022969,142898122845369139,7563651036973517483|
|-268|2²,19,634809283,1242812821948206252101,1129999396500264585123436693244641856288315735981|
|-316|2²,7,23,6277,5041369,157613698964299,299686013469417639413717|

All factors above are independently certified in the executable below. Trial division handles the small leaves, partial-factor Pocklington certificates handle the eleven larger nodes. At each row N, the exact fermat residue 2^(N-1)=1 mod N and gcd(2^((N-1)/q)-1,N)=1 for each listed prime q certify that the complete q-power in N-1 divides the order of 2 at every prime divisor of N, even without testing N for primality. The four N_i are pairwise coprime by exact gcd. The -268 and -316 partial-factor banks build on the collaborating signed-prime proof work; this replay needs neither a factorization of N itself nor any probable-prime label. The theorem also works for composite N.

The trie calculation over these 17 distinct q axes yields, including four distinct center guards,

**1129999396500264585123436994181174854441506497847 distinct covering primes.**

The contribution at the largest individual axes is nearly q apiece, while shared small axes are counted only once per actual empty child (2 contributes 2, 7 contributes 4, 19 contributes 15). This slightly strengthens the three-center result by including the certified -28 row and gives a general exact means to combine additional signed rows without counting overlapping sibling guards twice.

## Standalone exact replay

All displayed decimal factors, primitive witnesses, and the computed integer profile are checked as follows (BigInt, no network, no packages).

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
function pow(a,n,m){let r=1n;while(n){if(n&1n)r=r*a%m;a=a*a%m;n>>=1n}return r}
function trial(n){if(n<2n)return false;for(let p=2n;p*p<=n;p+=p===2n?1n:2n)if(n%p===0n)return false;return true}
let known=new Set(),certs=[];
function cert(n,qs){if(known.has(String(n)))return;let F=1n;for(let q of qs){if(!known.has(String(q)))throw Error("child");F*=q}if((n-1n)%F||F*F<=n)throw Error("not enough");let a=[];for(let q of new Set(qs)){let found=false;for(let b=2n;b<100n;b++)if(pow(b,n-1n,n)===1n&&gcd(pow(b,(n-1n)/q,n)-1n,n)===1n){a.push([String(q),String(b)]);found=true;break}if(!found)throw Error("witness "+n)}known.add(String(n));certs.push([String(n),a])}
const small=[2n,7n,19n,23n,2777n,4774723n,13173022969n,9587737n,634809283n,6277n,5041369n,164913313717n,772998022661n,200087n,1047500239n,380766509n,232449357169n,6449533471n,133088170381n];
for(let q of small){if(!trial(q))throw Error("trial "+q);known.add(String(q))}
cert(142898122845369139n,[380766509n]);
cert(3781825518486758741n,[232449357169n]);
cert(7563651036973517483n,[3781825518486758741n]);
cert(1242812821948206252101n,[200087n,1047500239n]);
cert(115189583333824604617159518823n,[164913313717n,772998022661n]);
cert(433343212501848162569754109812127n,[115189583333824604617159518823n]);
cert(1129999396500264585123436693244641856288315735981n,[433343212501848162569754109812127n]);
cert(157613698964299n,[6449533471n]);
cert(1484064324684145667n,[133088170381n]);
cert(124661403273468236029n,[1484064324684145667n]);
cert(299686013469417639413717n,[124661403273468236029n]);
let rows=[
[28,[2n,7n,9587737n]],
[196,[2n,7n,19n,2777n,4774723n,13173022969n,142898122845369139n,7563651036973517483n]],
[268,[2n,19n,634809283n,1242812821948206252101n,1129999396500264585123436693244641856288315735981n]],
[316,[2n,7n,23n,6277n,5041369n,157613698964299n,299686013469417639413717n]]
];
let C=[];
for(let [h,Q] of rows){let N=21181n+(1n<<BigInt(h)),T=N-1n,F=[];if(pow(2n,T,N)!==1n)throw Error("fermat");for(let q of Q){if(!known.has(String(q))||T%q||gcd(pow(2n,T/q,N)-1n,N)!==1n)throw Error("order "+h+" "+q);let a=0,v=T;while(v%q===0n){v/=q;a++}F.push([q,a])}C.push({n:-BigInt(h),N,F})}
for(let i=0;i<C.length;i++)for(let j=0;j<i;j++)if(gcd(C[i].N,C[j].N)!==1n)throw Error("not coprime");
const qs=[...new Set(C.flatMap(c=>c.F.map(([q])=>String(q))))].map(BigInt);
function mod(n,d){return(n%d+d)%d}
let total=BigInt(C.length),profile=[];
for(let q of qs){let depth=c=>c.F.find(([p])=>p===q)?.[1]||0,max=Math.max(...C.map(depth)),sum=0n;
 for(let j=1;j<=max;j++){let z=q**BigInt(j-1),par=[...new Set(C.filter(c=>depth(c)>=j).map(c=>String(mod(c.n,z))))].map(BigInt);for(let p of par){let child=new Set(C.filter(c=>mod(c.n,z)===p).map(c=>String(mod(c.n,z*q))));sum+=q-BigInt(child.size)}}total+=sum;profile.push([String(q),String(sum)])
}
return {certs,profile,total:String(total)}
```

Credits: the original negative exponent route, single-center sibling packing, prime-order factorization and pairwise star overlap are earlier collaborative advances. The new deduction here is the active-prefix empty-child packing valid for arbitrary many pairwise coprime signed centers, with a reproducible four-row numerical application. The large finite-cover count does not rule out an arbitrary finite covering system and does not prove 78557 minimal.

Archive connections: [valuation saturation](https://github.com/eliottcassidy2000/math/commit/4556f033eba7a6165976f7b6b45c49a26d3e5eb8), [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [named endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [saturated three-factor order decoder](https://github.com/eliottcassidy2000/each-problem/commit/ad332914a89597ad6799886d41c31e5fe73086e7).
