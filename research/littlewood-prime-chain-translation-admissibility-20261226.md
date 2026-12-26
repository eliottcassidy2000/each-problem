# Translation admissibility of quadratic prime chains: only 2 and 3 matter

Transfer 815/5413, [Opus March 16 S90cc](https://github.com/eliottcassidy2000/math/commit/48691f387f56908b691fc66a01bd8f00a1a78d07). The source compares the Perrin-like +x term with a neural residual connection, and conjectures that this causes extra prime depth. Here is a literal arithmetic test of that interpretation. The earlier [mod-27 separation](https://github.com/eliottcassidy2000/each-problem/commit/d353bcbc0596173d83a9c43c16440c38cc33d740) already settles the nonintersection question for the five original tails.

## 1. Universal two-prime criterion for translation

Let f(x)=x²+bx+c with integral b,c, let a_i=f^i(a), and assume the physical trajectory is strictly increasing. For t an integer, the translated dynamics
g_t(y)=f(y−t)+t
starting at a+t have values a_i+t. The question is whether the linear forms t+a_i, for any finite prefix, are locally admissible (for every prime there is a residue of t avoiding all zeros).

**Theorem.** For every prefix containing at least three terms, local admissibility is equivalent to the following two tests, independent of prefix length:

* a_1≡a_0 (mod 2);
* a_0,a_1,a_2 are not all distinct modulo 3.

Proof. A monic quadratic over F_p for odd p has image exactly (p+1)/2. Its entire orbit lies in that image except possibly its first term. For p≥5 the total number of used residues is at most (p+3)/2<p. For p=2, if the first two agree the orbit is fixed, otherwise they cover the field. For p=3, three distinct first terms cover the field; if any repeat occurs by the third term the deterministic trajectory never encounters a new residue. This proves the criterion for arbitrarily long finite prefixes, even for the whole infinite orbit understood solely as a local residue condition. The result also holds for a quadratic whose nonzero leading coefficient is a unit at all odd primes (e.g. 2x²−1), with the same special tests at 2 and 3. No claim of an integer t avoiding divisibility by every prime at once is intended.

**Exact mass.** Among the 216 choices (a,b,c) mod6 for monic quadratics, 84 are admissible, mass 7/18. Mod2 the first test fixes exactly one choice of c for every a,b, giving 4/8. Mod3 translate the initial point to zero, writing F(y)=y²+B y+d with d=f(a)−a and B=2a+b. If d≠0, the second step F(d)=1+(B+1)d; all three residues occur iff F(d)=−d, or (B+2)d=−1. There are exactly two pairs (B,d), hence six of the 27 triples fail. CRT gives (4/8)(21/27)=7/18. In contrast, on a suffix beginning after the first iterate the mod3 condition is automatic, since all entries lie in the quadratic image of size two. The only permanent parity obstruction is b even and c odd, in which case the map swaps the two residues mod2; every other coefficient pair has a fixed parity after one step.

Under **Dickson's conjecture**, for each admissible finite prefix there are infinitely many positive t simultaneously making every t+a_i prime. Consequently, conditional on Dickson, any parity-fixed tail of a strictly increasing monic quadratic has translated prime chains of arbitrary prescribed finite depth, irrespective of its center or residual coefficient. No such conclusion is unconditional and the parameter t may depend on the depth.

## 2. A sharp explicit five-prime translated Lucas chain

The Lucas map f=x²−2, seed 3, begins 3,7,47,2207,4870847,... . The first three entries cover all residues mod3, so among translations t preserving positivity and making all three prime, only t=0 can survive: the term divisible by 3 must equal 3, and any choice making the second or third term 3 makes the initial term negative. The original chain indeed stops at four primes.

But its tail starting from 7 passes both tests. The least nonnegative shift translating its first five terms into primes is **612**:
```
619, 659, 2819, 4871459, 23725150498019.
```
Every term is certified prime by exact trial division. The sixth equals 562882766124611619513724259, divisible by 587. The translated map is y→(y−612)²+610, so the shift has a large **negative** linear coefficient, not a positive skip. The finite certificate disproves a blanket claim that a positive skip is necessary for the fifth prime rung. Conversely the shift t=−2 gives y→y²+4y, seed 5, next 45: a positive skip does not guarantee even two primes. Both examples have precisely the same centered quadratic x²−2 dynamics. This is not a statement about training neural networks.

Minimality: for t≥0, the five shifted values all exceed 3, so primality forces t≡0 mod6. Test the 103 multiples 0,…,612; the last is the first success. The same experiment below 3370 gives five successes 612,1740,2544,3174,3366, with 562 candidate shifts checked. The source's five-term depth comparison is presentation- and seed-dependent.

For the other named quadratics from the original seeds, Sylvester fails parity (2,3), Chebyshev covers mod3 (3,17,577), Perrin-like passes (3,11,131 have residues 0,2,2 mod3 and all terms are odd). After the first term all four tails are admissible. The separately proved [Perrin polynomial irreducibility and local gate](https://github.com/eliottcassidy2000/each-problem/commit/599edf297446c038d79892bc2adae29791dc73e4) varies the seed rather than translating the entire orbit; these are different parameter families.

## 3. Exact correction to the formal-group and octave analogy

The rational Cayley map h(r)=(r−1)/(r+1) is multiplicative-to-additive in the sense h(rs)=F(h(r),h(s)), F(x,y)=(x+y)/(1+xy). The exact three interval translations for ratios 2,3/2,4/3 use h-values 1/3,1/5,1/7. The archived doubling operation [2](x)=F(x,x) corresponds instead to squaring the ratio r, not translating it by an octave; h(3/2)=1/5 rather than 1/2. These are mathematical frequency-ratio identities, not a music generation request.

For a general centered monic quadratic z_{j+1}=z_j²+d with positive escaping z_j, let I_j=log z_{j+1}−log z_j. Then the exact interval defect is
I_(j+1)−2I_j=log(1+d/z_(j+1)²)−log(1+d/z_j²).
Its sign is opposite the sign of d along a strictly increasing positive orbit. Moreover 2^(-j)log z_j converges by the telescoping geometric series of corrections 2^(-i−1)log(1+d/z_i²); the error at a late step is bounded in absolute value by 2^(-j) max_(i≥j)|log(1+d/z_i²)|. Positive quadratic seed trajectories include Sylvester as well as Lucas, Chebyshev and Perrin-like, so the source's exception for Sylvester is unjustified. Centering z=x+b/2 replaces the linear term by d=c+b/2−b²/4; for general leading coefficient A use z=Ax+b/2 and d=Ac+b/2−b²/4. The exact defect changes under coordinate normalization; it is not a prime count.

## 4. Replay

```js
let full={};
for(let p of [2,3,5,7,11]){
 let n=0;
 for(let b=0;b<p;b++)for(let c=0;c<p;c++)for(let a=0;a<p;a++){
  let x=a,s=new Set();
  while(!s.has(x)){s.add(x);x=(x*x+b*x+c)%p}
  if(s.size===p)n++;
 }full[p]=n;
}
if(JSON.stringify(Object.values(full))!==JSON.stringify([4,6,0,0,0]))throw Error('local');
let base=[7n,47n,2207n,4870847n,23725150497407n];
const lim=5000000, sieve=new Uint8Array(lim+1), ps=[];
for(let p=2;p<=lim;p++)if(!sieve[p]){
 ps.push(p);if(p*p<=lim)for(let j=p*p;j<=lim;j+=p)sieve[j]=1;
}
function prime(n){if(n<2n)return false;
 for(let p of ps){let q=BigInt(p);if(q*q>n)return true;if(n%q===0n)return false}
 throw Error('trial bound');
}
let hits=[],checks=[0,0,0,0,0];
for(let t=0;t<=3366;t+=6){let j=0;
 for(;j<5;j++){checks[j]++;if(!prime(base[j]+BigInt(t)))break}
 if(j===5)hits.push(t);
}
if(hits.join()!=[612,1740,2544,3174,3366].join())throw Error('hits');
if((base[4]**2n-2n+612n)%587n)throw Error('sixth');
console.log(full,hits,checks); // [562,233,124,66,26] stage tests
```

## 5. Archive lenses

* [Gilbreath deep prime relocation](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/gilbreath-deep-prime-relocation-and-all-depth-admissibility.md): a literal prime-offset construction requires all-prime local admissibility; making the values prime simultaneously is a separate conditional step. Here no prime beyond 3 can obstruct the translation.
* [Arithmetic seams and the six-vector lift](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/arithmetic_seams_20260921_dynamics.md): a genuine conjugacy must preserve the dynamics, not necessarily the primality of coordinate values.
* [42→43 transition](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/07-reflections/42-to-43.md): the exact arithmetic identities 42=2·3·7 and 43=Φ₆(7) do survive, but the lossless interpretation needs an input domain and a fixed observable.

Next: find longer certified prefixes using a pure x²−2 chart with a freely varying seed. No claimed infinite prime chain or proof of a conjecture on prime counts.
