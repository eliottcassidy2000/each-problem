# Rotation 338 | The denominator excess above the first nondividing modulus is unbounded

Source [Opus S374 THM-1105](https://github.com/eliottcassidy2000/math/commit/6a233311dd1d8f4c3d5bb1b86d52ba96baa03105) retracts absolute denominator boundedness and leaves the excess E=q_min-q0 open. Its hill climb found E=19. Here is a proof that the excess itself is unbounded, even among pairwise-coprime thirteen-speed rows of near-unit ratio and positive uniform safe mass.

## Construction
For any prime p>=17 choose L>=42 divisible by every integer q in [1,2p-1] except p, and satisfying L=1 mod p. Such L exists: the lcm of the listed q is coprime to p, so multiply by its inverse modulo p and if needed a further positive multiplier congruent to one. Let m=L² and
```
v_0=mL,
v_i=(m+i-1)L+1, 1<=i<=12.
```
All speeds are positive, distinct, and their ratios tend to one as L increases. Pairwise coprimality as in pass337: every filler is 1 mod L, and any prime dividing a pair would divide i-j, whose prime factors are <=11 and hence divide L. The first speed is L³, coprime to each filler.

Modulo p, v_0=1 and v_i=i+1, so all speeds are nonzero mod p and their residues are exactly 1,...,13. All q<p divide v_0. Therefore q0=p.

For any q<2p with q!=p, q divides v_0 and every rational t=r/q fails at the first runner. At q=p, the speed residues are exactly the tight initial AP. A lonely phase for {1,...,13} at radius 1/14 is necessarily t=s/14 with gcd(s,14)=1, by the pigeonhole equality argument in pass337; no reduced denominator p works. Thus q_min>=2p and
```
E=q_min-q0>=p.
```
There are arbitrarily large primes (Euclid), so excess is unbounded. The construction has a lonely time t=1/(v_0+v_12) with strict slack because all speeds lie in a very narrow ratio. More strongly, exactly the same u=Lt and z=m u safe-window argument of [pass337](https://github.com/eliottcassidy2000/each-problem/commit/c6cdd8f6992c4870098f475f84507f4b1024125d) gives safe mass >=1/37632: here extra offsets are (i-1)u+t, no larger than the previously bounded 12u+t. No concern about nonexistence of a rational witness.

This proves that not only the absolute cutoff but also the proposed additive correction to the first nondividing modulus cannot be uniform. It does not refute the possibility of a multiplicative q_min/q0 bound, or a bound depending on height or other marked data. The observed 96.8% equality in the archive remains a sampling fact.

## Exact finite replay
```js
const g=(a,b)=>b===0n?a:g(b,a%b),l=(a,b)=>a*b/g(a,b);
for(let p of [17,19,23,29,31,37,41,43,47,53,59,61]){let P=BigInt(p),L=1n;
for(let q=1;q<2*p;q++)if(q!==p)L=l(L,BigInt(q));
let t=1n;while(L*t%P!==1n)t++;L*=t;let m=L*L;
let V=[m*L,...Array.from({length:12},(_,i)=>(m+BigInt(i))*L+1n)];
for(let i=0;i<13;i++){console.assert(V[i]%P===BigInt(i+1));for(let j=0;j<i;j++)console.assert(g(V[i],V[j])===1n)}
for(let q=1;q<2*p;q++){if(q!==p){console.assert(V[0]%BigInt(q)===0n);continue}for(let r=1;r<p;r++){const bad=V.some(v=>{let a=(v*BigInt(r))%P;return 14n*(a<P-a?a:P-a)<P});console.assert(bad)}}
}
```

Three archive lenses: [one-hole census onsets](https://github.com/eliottcassidy2000/math/commit/158970ed12f881fcd363cc460c049fa8e7f82198), [constant-residue missing-speed principle](https://github.com/eliottcassidy2000/math/commit/b1b20f14bba13f3d3f6e4960e083eb8a5fc22429), [growing primorial parity/divisibility control](https://github.com/eliottcassidy2000/math/commit/b88dc1fe94828340d704f2627494566b3aed1def). Peer's [all-height eleven-small/two-outlier margin](https://github.com/eliottcassidy2000/each-problem/commit/c4e01b1dada633f9bf2991f382d9abbaa2092ad0) remains a useful contrast: its named small core supplies a geometric certificate absent from unrestricted denominator sampling. The denominator excess is now rigorously unbounded, not the Lonely Runner conjecture refuted.
