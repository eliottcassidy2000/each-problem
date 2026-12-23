# S47: the entire rational witness deck of a translated consecutive block

**Proved, all k>=5, all q>=2.** The S47 analogy with tournament Mode-A component reduction is valuable but the claim that every primitive, small-prime-blocking comparable packet literally reduces to consecutive/GW tight atoms is not justified. We supply an infinite irreducible-for-those-tests family and completely classify its strict rational witness denominators. This is not a general LRC proof.

Historical [S47 research close](https://github.com/eliottcassidy2000/math/commit/3cb3179e91dc20901e9b916b1ac2c402e9f6762b), [receipt](https://github.com/eliottcassidy2000/math/commit/d0a5264c09dfb5e1f95dcfa2a7e6784cc22e7f36). Three relevant archive predecessors: [THM-079 H=21 actual component reduction](https://github.com/eliottcassidy2000/math/blob/87dd96164d62def9ba30dcefed5be9912a67c1c7/01-canon/theorems/THM-079-h21-component-reduction.md), [THM-557 decorrelated single-block margin](https://github.com/eliottcassidy2000/math/blob/87dd96164d62def9ba30dcefed5be9912a67c1c7/01-canon/theorems/THM-557-lrc-single-block-decorrelated-extremality.md), and [THM-764 signed-pair small-period deck](https://github.com/eliottcassidy2000/math/blob/87dd96164d62def9ba30dcefed5be9912a67c1c7/01-canon/theorems/THM-764-covering-small-period-signed-pair-deck-and-q25-refutation.md). These prove distinct statements; this is a direct all-modulus classifier for consecutive *translated* blocks.

## 1. Exact theorem

For integer c, k>=5, S={c,c+1,...,c+k-1}, say q is good if some integer a has min_j ||a(c+j)/q|| > 1/(k+1). Coprimality of a,q is NOT imposed, so a good grid gives a reduced witness of denominator at most q.

Let z be c mod q in [0,q-1]. Then q is good iff:

    2 <= z <= q-k-1,

except for the six explicit reflected residue cells

    q in {2k+2,2k+3,2k+4}, z in {2,q-k-1}.

For k=13 the anomalous moduli are 28,29,30; every q>=31 has bad class exactly c in {-13,-12,...,0,1} mod q. This includes composite moduli.

**Proof.** If q<=k, the block contains a zero residue. Otherwise avoid zero by taking z in [1,q-k]. At the two outer starts 1,q-k the absolute residues are 1..k. For every real t the k+1 points 0,t,...,kt on a circle have some gap <=1/(k+1); their difference is an actual speed jt. Hence strictness is impossible at these starts.

For the remaining starts, reflection identifies z with q-z-k+1. Write b=min(z,q-z-k+1); then 2<=b<=(q-k+1)/2. A sufficient no-wrap numerator is any integer a satisfying

    X = q/((k+1)b) < a < Y = qk/((k+1)(b+k-1)).

This literally places every product across the block in the strict safe arc. The ratio R=Y/X=kb/(b+k-1) is increasing in b. If X<1, a=1 works because Y>=2qk/((k+1)(q+k-1))>1 (q>k+1). If X>=2, Y-X >=2(k-1)/(k+1)>1, so floor(X)+1 works. If 1<=X<2, take a=2. For b>=3, R>=3k/(k+2)>2, so Y>2. For b=2, Y>2 exactly if q>2(k+1)^2/k=2k+4+2/k; since X>=1 requires q>=2k+2, the only remaining cases are q=2k+2,2k+3,2k+4 and b=2.

It remains to rule out wrap witnesses on the actual positive representatives {2,...,k+1}. At these three moduli the strict threshold requires avoiding 0, ±1 and ±2.

- q=2k+2 or 2k+3: the block has one representative from all nonzero signed pairs except ±1 (including the antipode when even). A unit permutes these signed pairs, so cannot omit both ±1 and ±2. A nonunit has additive order q/gcd(a,q) between 2 and k+1 (or a=0, immediately bad); a speed in the block is that order.
- q=2k+4: the block omits ±1 and the antipode. A unit preserves the antipode, so still cannot omit both ±1 and ±2. A nonunit with gcd>=3 has order <=k+1, and zero occurs; gcd=2 gives a unit multiplication on modulus k+2, where the block is all nonzero residues except 1. Its image cannot omit both +1 and -1, yielding ±2 in the original modulus. QED.

The proof is constructive: no numerical maximization or prime assumption, and all good cases have an unwrapped witness after choosing a signed orientation. 146,754 exact (k,q,z) controls for 5<=k<=35 and q<=4k+10; 4,078,920 numerator checks.

## 2. An infinite failure of a literal atom reduction, not a failure of LRC

Take c=lcm(1,...,N), N>=14, and the thirteen speeds c..c+12. They are primitive (adjacent difference one), bounded ratio tends to one, and every q<=N divides the first speed. Thus every such grid fails, and in particular every small-prime omission gate fails. No scale-separated single speed exists. These packets are not the alleged finite {consecutive from 1, GW} collection after gcd normalization. Nevertheless at t=1/(2c+12), the two endpoint speeds have distance c/(2c+12), and the others are greater. This tends to 1/2; these packets are not tight. The valid S47 goal is a reduction of the *hard near-threshold region*, not all primitive comparable packets.

Moreover define d_k(c) to be the least denominator of a strict witness for c>=2. For q>=2k+5, the theorem says q is bad exactly when it divides *at least one named member* of

    C(c) = {c-1,c,...,c+k}.

For primes q, equivalently q divides P(c)=product_{j=-1}^k(c+j). For composite q it is NOT enough to divide P(c): the physical owner must be one member. The all-denominator question for this family is thus a divisor-board cover with a finite exceptional front bank. This precisely connects to [S45 divisor minimax](https://github.com/eliottcassidy2000/each-problem/commit/b9b338b4a6981c451e6ce4097156af868cb1d63d) and [Riemann's conditional minimum-one witness bank](https://github.com/eliottcassidy2000/each-problem/commit/9a80afa757baaa93d0c6aa8190e416ac29736dca), which must retain the named owner rather than just the number of covering divisors. [Klein's low-margin four-core counterexample](https://github.com/eliottcassidy2000/each-problem/commit/1f6c4424c98daafd48fd308169961ad66e744e2f) separately shows the necessity of more structural data even near low margin.

For fixed k, d_k(c)=O_k(log c): every prime p in [2k+5,T] must divide P(c) if no witness up to T, so by the prime number theorem T <=(k+2+o(1))log c. Conversely c=lcm(1..N) implies d_k(c)>N=(1+o(1))log c; simple rational-witness scanning can be logarithmically slow even as the real-safe margin approaches 1/2. This is a sharp order bound, not a claim for the optimal leading constant or arbitrary speed sets.

## Replay
```js
let cases=0,checks=0;
for(let k=5;k<=35;k++)for(let q=2;q<=4*k+10;q++)for(let c=0;c<q;c++){
 const forced=!(c>=2&&c<=q-k-1);
 const extra=q>=2*k+2&&q<=2*k+4&&(c===2||c===q-k-1);
 let ok=false;
 for(let a=1;a<q&&!ok;a++){
   let mn=q;
   for(let j=0;j<k;j++){const x=a*(c+j)%q;mn=Math.min(mn,x,q-x)}
   if((k+1)*mn>q)ok=true;
   checks++;
 }
 if(ok===(forced||extra))throw Error(JSON.stringify({k,q,c,ok,forced,extra}));
 cases++;
}
console.log({cases,checks});
```
