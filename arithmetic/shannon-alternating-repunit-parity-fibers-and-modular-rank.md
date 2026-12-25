# Alternating-repunit fiber parity: a sharp Mersenne collision and all-prime operator rank

**Theorems (all parameters).** For b≥2,r≥1, M=b^r+1, let F_m(t) be the weighted residue fibers of the archive alternating-repunit binomial lanes, i.e. the cyclic convolution power of the binary-digit word bank. At m=2^q:
- exactly 2^r fibers are odd, except when b+1 is a power of two, b odd, r odd, and 2^q≥b+1;
- in that exceptional case exactly 2^r−2 fibers are odd. The only collision is the alternating complementary binary digit pair 101...1 and 010...0.

For every prime p and every m≥1 the circulant convolution by F_m over F_p has rank
  M−min(mr,p^v_p(M))  if p=2 or M is even,
  M                   otherwise.
This captures the precise loss of a modular register, not the absolute sizes of all integer fibers or any proof of Collatz/Chan–Pak/π. Cursor 295/5413.

Source: [even alternating-repunit threshold and binary spectrum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_alternating_repunit_even_binary_threshold/README.md). Compare the [prime-power section indicator transfer](https://github.com/eliottcassidy2000/each-problem/commit/01f9a95dd55ed3043dd59dad83eb87588ae4433c). The present result concerns a cyclic convolution operator, not the Newton degree of a pointwise section.

## 1. Frobenius reduction and exact collision test

Let A={Σ epsilon_i b^i: epsilon_i∈{0,1}, 0≤i<r}. Its cardinality is 2^r and its span is S=(b^r−1)/(b−1)<M. In the cyclic group algebra let P(z)=∏_(i=0)^(r−1)(1+z^(b^i)). The generating polynomial of the integer fibers is P(z)^m mod(z^M−1). Frobenius over F2 gives P(z)^(2^q)=Σ_(x∈A) z^(2^q x) mod(z^M−1). Thus its nonzero parity support is precisely the set of residues having an odd number of binary preimages.

For even b, M is odd: multiplication by 2^q is a bijection mod M, so no collisions. For odd b and even r, v2(M)=1 because b^r≡1 mod8. Collision differences would be at least M/2>S (b≥3), so none occur.

For odd b and odd r write L=(b^r+1)/(b+1)=b^(r−1)−b^(r−2)+...−b+1, an odd integer. Then gcd(M,2^q)=2^min(q,v2(b+1)). Collision differences are positive multiples of M/gcd(M,2^q), which is L times the integer (b+1)/2^min(q,v2(b+1)). Since S<2L for all b≥3, a collision is only possible when that multiplier equals one: b+1 a power of two and q≥log_2(b+1). In that case the only possible positive difference is L. Balanced radix digits −1,0,1 are unique: the leading nonzero difference between two candidate coefficient lists would dominate the sum of absolute smaller-place differences (at most 2(b^j−1)/(b−1)<b^j). Thus the displayed alternating expansion of L is unique. Since all its coefficients are ±1, the ordered pair of binary words is unique as well: the positive digit positions belong solely to the larger word, the negative places solely to the smaller. The two words collide and cancel mod2; every other fiber remains singly represented. This proves the exact count, including r=1 where the exception leaves no odd fibers.

This pinpoints the special moduli b+1∈{4,8,16,32,...}, echoing signed dyadic wedges and Mersenne radices without conflating them with prime values of b.

## 2. All-prime convolution rank

Over F_p place Q=z^M−1. Multiplication by P^m in F_p[z]/(Q) has nullity deg gcd(P^m,Q), by writing Q=gcd·Q_1 and using the coprimality of P^m/gcd with Q_1. Since gcd(b,M)=1, each factor 1+z^(b^i) has at most the same single root amongst M-th roots: z=−1 if M even (any p), or z=1 in characteristic two. Indeed the exponent b^i induces a bijection of the M-th root group, and if −1 belongs to it then b is odd when M even, so −1 maps to itself. If p is odd and M odd, −1 is not in the group and the gcd is one.

If p divides M then p does not divide b; each factor has a simple root at the indicated point, hence P^m has multiplicity mr. Meanwhile Q=(z^(M/p^v)−1)^(p^v) has multiplicity p^v. The gcd degree is min(mr,p^v). If p does not divide M, Q is squarefree, so even when p divides b the same degree formula holds (p^v=1). No other root contributes. This proves the formula. Equivalently one conductor component is nilpotent and all other components are invertible; no assertion about integer Smith factors follows solely from these field ranks.

In particular a single losing modular character does not determine the parity support: even radix always gives mod2 nullity 1, whereas the parity word can have 2^r odd entries. In odd Mersenne radix and odd r there is a sharp transition in the parity support after the collision. The rank and the physical preimage collision are different observers.

## 3. Replay and archive joins

The first replay directly maps all 2^r binary words under 2^q for b=2..42,r=1..11,q=0..12: 5863 panels including 228 exceptional collisions, each exactly the predicted pair. The second constructs actual residue convolutions and takes polynomial gcds: 750 exact field-rank checks. These are independent finite checks; the preceding proof covers all parameters.

- [March 22 Kind-Pasteur factorial web](https://github.com/eliottcassidy2000/math/commit/0e64888570b0421dcec5614925b5e88cc4bf46fc): factorial and binomial descriptions have different useful reductions; Frobenius here removes the binomial weights exactly at a power of two, not asymptotically.
- [July 5 Klein one-window CRT peel](https://github.com/eliottcassidy2000/math/commit/5d9fc48308356f1d00b5459cdc7e50bae8e77638): primitivity and modulus decomposition control when an apparent extra branch is real; here the gcd completely locates the possible physical collision.
- [July 20 Klein composition tower degree distinction](https://github.com/eliottcassidy2000/math/commit/5c4194f8a0f20a4febfb2048afa1e567ca566a96): iteration can preserve a marked collision while changing the degree; no geometric equivalence is inferred.
- Peer [opposed-contact subset-sum grammar](https://github.com/eliottcassidy2000/each-problem/commit/11da26a3895df73a9aa36e3632140604769c2640) prices actual near-pair collisions and [arbitrary separation](https://github.com/eliottcassidy2000/each-problem/commit/0590e17622aa43b89bcd17d131756b0e938cdbc7) retains binary reversal. The exceptional alternating pair here has exactly one known collision across every size. Whether extra nontransitive ports could preserve an integer inverse rather than parity remains open.

```js
let checks=0,exceptions=0;for(let b=2;b<=42;b++)for(let r=1;r<=11;r++){let B=BigInt(b),M=B**BigInt(r)+1n,A=[0n],pow=1n;for(let i=0;i<r;i++){A=A.concat(A.map(x=>x+pow));pow*=B}let L=(M)/(B+1n);for(let q=0;q<=12;q++){let t=1n<<BigInt(q),S=new Set(),seen=new Map(),pairs=[];for(let x of A){let y=t*x%M;if(S.has(y))S.delete(y);else S.add(y);if(seen.has(y))pairs.push([seen.get(y),x]);else seen.set(y,x)}let special=(b>2&&b%2===1&&r%2===1&&(BigInt(b+1)&BigInt(b))===0n&&t>=BigInt(b+1));let expected=A.length-(special?2:0);if(S.size!==expected||pairs.length!==(special?1:0)||(special&&pairs[0][1]-pairs[0][0]!==L))throw Error("parity");checks++;if(special)exceptions++}}console.log({checks,exceptions})
```

```js
function trim(a){while(a.length&&a.at(-1)===0)a.pop();return a}function rem(a,b,p){let v=1;while(v*b.at(-1)%p!==1)v++;while(a.length>=b.length){let j=a.length-b.length,k=a.at(-1)*v%p;for(let i=0;i<b.length;i++)a[i+j]=(a[i+j]+p*p-k*b[i])%p;trim(a)}return a}function gcd(a,b,p){while(b.length)[a,b]=[b,rem(a,b,p)];return a}
let checks=0;for(let b=2;b<=6;b++)for(let r=1;r<=3;r++)for(let p of [2,3,5,7,11])for(let m=1;m<=10;m++){let M=b**r+1,pol=Array(M).fill(0);pol[0]=1;for(let j=0;j<m;j++)for(let i=0;i<r;i++){let g=pol.slice(),k=b**i;for(let l=0;l<M;l++)g[(l+k)%M]=(g[(l+k)%M]+pol[l])%p;pol=g}let Q=Array(M+1).fill(0);Q[0]=p-1;Q[M]=1;let d=gcd(Q,trim(pol),p).length-1,v=1;while(M%(v*p)===0)v*=p;let expect=p===2||M%2===0?Math.min(m*r,v):0;if(d!==expect)throw Error("rank");checks++}console.log(checks)
```
