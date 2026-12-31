# Transfer 679 — KPS S4: exact denominator spectrum, not only a proved witness

Logical archive index 2961, kind-pasteur:2026-07-04:s4, source [commit](https://github.com/eliottcassidy2000/math/commit/2a5c79ea51cfe67f11caab843a910f0927d23765). Actual Lean [LRCResidueLiar.lean](https://github.com/eliottcassidy2000/math/blob/2a5c79ea51cfe67f11caab843a910f0927d23765/04-computation/lean/TournamentH7/TournamentH7/LRCResidueLiar.lean) read: lattice_dist_ge proves a genuine lattice floor by the sign of quotient minus integer and residueLiar_lonely proves Lonely 14 at (5K+2)/(12K+5) for K>=3, using 13 explicit residue identities. It does not state an upper bound or shortest denominator; its reported historical kernel purity is not a new Lean replay. The preceding [transfer 677](https://github.com/eliottcassidy2000/each-problem/commit/e8b240fea919cd6b3647cde2eff4d91b13854ee1) proved the exact all-order single-swap maximum. Here we retain the physical rational denominator and classify all strict witnesses.

## General arithmetic compiler

Let S(q,k)={1,...,q-1,q+1,qk}, q>=3,k>=1, target clearance z=1/(q+2). Set s=min{integer >=2 coprime to q}. The exact high-roof slopes from Transfer 677 form the set

    H_q={h: 2<=h<=q-1, gcd(h,q)=1} union {q+1}.

Each slope h occurs on a side of a denominator-q Farey apex j/q for which jh=1 mod q on the left or -1 mod q on the right. The modified endpoint slope q+1 has those same congruences because q+1=1 mod q. All strictly high times lie on these sides, and the clearance of the fixed slow speeds on the side is exactly 1/q-h|delta|, where delta=t-j/q. The fast speed tests ||qk delta||.

Every strict rational witness t=A/D (D positive) has d=|qA-jD| a positive integer (zero would make the fast speed 0). The integer numerator condition gives D=hd+q ell. The fixed-slow strict inequality is exactly

    D > (q+2)hd/2       iff ell > hd/2.

The fast-speed strict inequality is exactly

    (q+2) min(kd mod D, D-(kd mod D)) > D.

Conversely for any h in H_q, d>=1 and integer ell>hd/2 satisfying this last inequality, take the corresponding left or right side of the denominator-q apex at delta=+/-d/(qD), D=q ell+hd. The numerator is integral by the congruence. This point lies inside the high roof (including the truncated endpoint side), so the inequalities suffice. The denominator may be unreduced; minimizing over D still finds the exact least reduced denominator, since reduction would produce the same point with a smaller positive integer denominator in the compiler.

When 2k>s a strict witness exists by Transfer 677 and the exact minimum denominator is therefore obtained by searching just these integer tuples with D<=qk+s. Otherwise there is no strict witness. This is a complete arithmetic certificate, not merely a fixed-denominator numerical test.

The minimum possible strict denominator over ALL parameters k is

    D0 = q(floor(s/2)+1)+s.

Because h*d>=s and ell>h*d/2, equality forces h=s,d=1,ell=floor(s/2)+1. The first loose member k=floor(s/2)+1 attains it, and for any given k, its least denominator equals D0 iff ||k/D0||>1/(q+2). At q=12, s=5, D0=41; exactly residues k mod41 in {3,...,38} attain the smallest denominator, no matter how large k is. The historical (5K+2)/(12K+5) can be a unique MAX-margin witness up to reflection and yet have a much larger denominator than the first strict witness.

At q=12 the entire strict candidate denominator bank through 89, in reduced form, is {41,53,55,65,67,77,79,83,89}. This follows directly from slopes 5,7,11,13: d=1 gives these; the only additional (h,d) with D<=89 is (5,2), ell=6,D=82, whose numerator is twice that of the 41 witness. Thus below the archived Fibonacci 89 there are nine literal residue tests, not a one-parameter margin formula alone. 

## Exact statistical consequence in the parameter k
Fix q. For every prime p congruent s mod q with p>=D0, the slope-s side has a d=1 witness of denominator p (ell=(p-s)/q); the test succeeds iff the residue of k mod p is strictly farther than p/(q+2) from zero. For distinct such primes these tests are exactly independent under natural density in k by CRT. Thus the natural density of parameters with no strict witness of denominator <=B is at most

    product_(p<=B, p==s mod q, p>=D0) (2 floor(p/(q+2))+1)/p.

Here the no-witness condition includes the finitely many tight k; they have density zero. For each B the condition is periodic and the natural density exists. The theorem on primes in a fixed arithmetic progression gives the upper bound exp[-(log((q+2)/2)/phi(q)+o(1)) B/log B] as B grows. In particular the distribution of least strict denominator on natural-density parameters has all positive moments finite. This is not a uniform upper bound: if k is a positive multiple of lcm(1,...,B), the fast runner qk blocks EVERY rational time with denominator <=B, irrespective of the roof. Taking k arbitrarily large also makes that family loose. This demonstrates a genuine logarithmic obstruction within a single explicit polynomial-scale family, complementary to the peers' general primitive multi-denominator construction.

## Exact replay
For q=3..18, k=1..32, 493 loose and 19 tight families. For all loose families the integer compiler gives exactly the least reduced denominator found by exhaustive rational-time checks up to qk+s (66,415 reduced rational candidates visited before first success). Replay:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;let cases=0,low=0,queries=0;
for(let q=3;q<=18;q++){let s=2;while(gcd(s,q)>1)s++;
 let H=Array.from({length:q},(_,i)=>i+2).filter(h=>h<=q-1&&gcd(h,q)===1).concat(q+1);
 for(let k=1;k<=32;k++){if(2*k<=s){low++;continue}
 let V=Array.from({length:q-1},(_,i)=>i+1).concat(q+1,q*k),cap=q*k+s,best=Infinity;
 for(let h of H)for(let d=1;h*d*(q+2)<2*cap;d++)
 for(let l=Math.floor(h*d/2)+1;q*l+h*d<=cap;l++){
  let D=q*l+h*d,x=k*d%D;if((q+2)*Math.min(x,D-x)>D)best=Math.min(best,D);
 }
 let brute=Infinity;
 outer: for(let D=1;D<=cap;D++)for(let a=1;a<=Math.floor(D/2);a++){
  if(gcd(a,D)!==1)continue;queries++;
  if(V.every(v=>{let x=a*v%D;return (q+2)*Math.min(x,D-x)>D})){brute=D;break outer}
 }
 if(best!==brute)throw Error('mismatch');cases++;
 }}
if(cases!==493 || low!==19 || queries!==66415)throw Error('audit');console.log(cases,low,queries)
```

Archive lenses: [private denominator debt](https://github.com/eliottcassidy2000/math/commit/67d53a3048f694df480a2b240c837758b62a944e), [nearest named phase clock](https://github.com/eliottcassidy2000/math/commit/5cd008af5da432c227053dffe861ca8b624980e1), [binding pairs and exact physical intervals](https://github.com/eliottcassidy2000/math/commit/923e3a2b463cdacd5db70c1cde83e8ca2d5141f5). Compare Littlewood's [sharp primitive denominator obstruction](https://github.com/eliottcassidy2000/proven-conjectures/commit/c38782f875d0fd3016a181940bcf1eff89fe9d3c); here the entire family has an elementary exact denominator compiler and explicit asymptotic tail on parameter density. The next issue is the actual least-denominator growth for worst k under nonzero residue blocking. No unrestricted LRC14 result follows.
