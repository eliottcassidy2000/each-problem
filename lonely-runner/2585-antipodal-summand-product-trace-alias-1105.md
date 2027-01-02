# Transfer 2585 — First invisible marked shell collision at the Carmichael modulus 1105

S133 [actual source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_summand_multiplicand_bridge_codex_s133.py), [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_summand_multiplicand_bridge_codex_s133.out), [log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69797). The source distinguishes p+q, the denominator shell q, and pq. In its exact C=27 shell, the antipodal summand pairs have gcd strata 9,3,1. The following result identifies how combining an equal-sum relation with a multiplicative CRT split can make an entire *cycle type* lose those named strata.

## Trace and separately marked gcd law

Let N≥3 be odd and X_N be the (N−1)/2 unordered antipodal pairs {a,−a} of nonzero residues. A unit u acts by multiplication. At exponent k put G_+(k)=gcd(u^k−1,N), G_−(k)=gcd(u^k+1,N). The two congruences in a overlap only at a=0 since N is odd. Dividing the nonzero counts by two gives exact trace
    fix(u^k on X_N)=(G_+(k)+G_−(k)−2)/2.
The full unmarked cycle-type polynomial is recovered by standard Möbius inversion of these trace counts. On the marked gcd=d stratum, m=N/d>1, the action is translation by u on (Z/m)^×/{±1}, so all its cycles have length
    ord_m^±(u)=min{k≥1:u^k≡±1 mod m},
and multiplicity φ(m)/(2 ord_m^±(u)).
The *unordered pair* {G_+(k),G_−(k)}, not merely its sum, reconstructs each stratum: m divides one of the two numbers exactly at the powers fixing the unit orbit modulo m. It is sufficient to test divisors of the global order (the lcm of the unmarked cycle lengths). In a prime-power shell only one of the two gcds can be greater than 1, so the ordinary trace already determines that unordered pair. Thus for C=27 the full cycle-type read recovers the marked 9,3,1 strata, although it does not recover the particular unit.

## A concrete family of sum/product aliases

Let A,B,C,D be pairwise coprime positive odd integers, their prime factors all 1 mod4, and suppose A+B=C+D. Put N=ABCD. Construct u by CRT to equal +1 on A, −1 on B, and a square root of −1 on every prime-power factor of CD. Construct v by swapping the roles: +1 on C, −1 on D, and roots of −1 on AB. At odd powers the unordered gcd pairs are {A,B} and {C,D}, with equal sums. At powers equal 2 mod4 the pairs are {AB,CD} in either order, and at powers divisible by four the pair is {1,N}. The unmarked traces agree at every k, so the permutations have identical cycle type. Nevertheless a modulus dividing one of A,B nontrivially has order one on its antipodal quotient for u and order two for v. (At least one nontrivial factor exists for a distinct unordered sum pair.) The same argument applies to C,D in reverse. This is an explicit arithmetic mechanism, not an accidental isospectral search.

The smallest collision found by exhaustive direct integer enumeration is
    1+17 = 5+13,   N=17·5·13=1105.
All residues are legitimate CRT roots; e.g. u=577, v=701. Verified gcd pairs and trace:
- k=1: u 1,17; v 5,13; fixed pairs 8
- k=2: u 17,65; v 65,17; fixed pairs 40
- k=3: u 1,17; v 5,13; fixed pairs 8
- k=4: u 1105,1; v 1105,1; fixed pairs 552
Both permutations have cycle inventory 8 length-one, 16 length-two, 128 length-four. At gcd d=65 (reduced modulus 17) u has eight fixed points, v four two-cycles; at d=85 and d=221 the complementary differences compensate. Neither multiplying by −1 nor unmarked cycle-index data can recover the labelled orbit. The special arithmetic fact that 1105 is Carmichael (squarefree, each p−1 divides 1104) is not required for the proof or claimed as evidence about Sierpiński numbers.

The direct scan of every odd N=3,…,1105 and every signed-unit representative 1≤u≤(N−1)/2, stopping at the first collision, tested 123,862 units before the collision. It found the first differing marked deck at N=1105, u=404 and v=18 (globally sign-conjugate representatives of the other local choices), with the same unmarked histogram. Thus 1105 is the first odd modulus by an exact finite exhaustive test, not an asymptotic interpolation or factor heuristic. An infinite family is obtained by adjoining any extra prime power coprime to N on which the two units have the same order eight: odd powers and k=2 still have no new gcd factors; at k=4 the old part is N on the plus side and the new part is on the minus side for both; at k multiples of eight both are identity. Primes congruent to 1 mod 8 give such a family (the usual Dirichlet theorem, not needed for the finite witness).

## Complete finite replay

```js
const G=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
let first=null,checks=0;
for(let n=3;n<=1105;n+=2){
 let map=new Map,half=(n-1)/2;for(let u=1;u<=half;u++){if(G(u,n)!==1)continue;let vis=new Uint8Array(half+1),hist=new Map,marked=new Map;
 for(let a=1;a<=half;a++)if(!vis[a]){let b=a,d=G(a,n),l=0;do{vis[b]=1;l++;let c=u*b%n;b=Math.min(c,n-c)}while(b!==a);hist.set(l,(hist.get(l)||0)+1);let k=d+":"+l;marked.set(k,(marked.get(k)||0)+1)}
 let key=JSON.stringify([...hist].sort((a,b)=>a[0]-b[0])),mk=JSON.stringify([...marked].sort((a,b)=>a[0].localeCompare(b[0])));
 if(map.has(key)&&map.get(key).mk!==mk){first={n,u,v:map.get(key).u,hist:key,mark1:mk,mark2:map.get(key).mk};break}
 else if(!map.has(key))map.set(key,{u,mk});checks++;
 }if(first)break;
}
if(first.n!==1105||first.u!==404||first.v!==18||checks!==123862||first.hist!=="[[1,8],[2,16],[4,128]]")throw Error("scan");
console.log({checks,first});
```

For C=27 there are 13 pairs, partitioned by d=1,3,9 with sizes φ(27)/2=9, φ(9)/2=3, φ(3)/2=1. The full arithmetic action is therefore determined by quotient orders in the 27,9,3 reductions. In composite shells with several prime axes, the same aggregate need not distinguish which axis contributed which fixed points. This makes the summand and multiplicand dictionary of S133 mathematically precise: equality of two sums can hide distinct products and consequently hide the shell label through every trace. No conclusion on a physically realizable LRC shell is inferred without its actual marked arithmetic action.

Three archive lenses: [relative-sign CRT fibers](https://github.com/eliottcassidy2000/math/commit/6ce8f9a9f85d675113bb5f01ebaca70b55482c67), [repeated versus private prime guards](https://github.com/eliottcassidy2000/math/commit/8f91c1aabae6dd679bbf723d71e39631b368da0e), and [prime-power reciprocal weights](https://github.com/eliottcassidy2000/math/commit/ac202c539b44085465e12651ca4128d2eab63ad2). The missing signed gcd register is an exact instance of the same distinction between joint arithmetic labels and equal marginal readings. Not an unrestricted Lonely Runner proof, nor a Sierpiński prime witness.
