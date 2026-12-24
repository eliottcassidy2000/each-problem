# Rotation 335 | Exact tangent reciprocity for divisibility-chain triples and cancellation inside residue cosets

Source [Opus S371 THM-1090](https://github.com/eliottcassidy2000/math/commit/539c93b528690ac733325005ab1edf8b95cb44fc): sign cosets mod 14 were tested and thought not to reduce the absolute loss; higher reciprocity was proposed. Here the whole chain (1,A,AB) admits both exact signed reciprocity and an exact cotangent coset sum. This is a counterexample to the universal interpretation of the measured coset comparison, not to its finite data.

Let delta(A,B)=int f(t)f(At)f(ABt) dt, f=1_{||t||<1/14}-1/7. Define H(n) on integers modulo 14 by H(0)=0, H(n)=7-n for 1<=n<=7, H(14-n)=-H(n). Then 686 AB delta depends ONLY on A,B mod14, is symmetric under swapping A,B, and changes sign under negating either residue. For 1<=r,s<=6 its value is
```
2[(7-r)(7-s)-H(rs)].
```
It vanishes iff 7 divides A or B. In particular the full-support resonance criterion is only sufficient for vanishing, not necessary. The signed normalized quantity stays bounded on every such chain: |AB delta|<=30/343. This includes N=14k+2 in pass334, when the numerator is 44 and delta=22/(343 N²).

## Exact real evaluation and reciprocity
The odd periodic primitive F(x)=int_0^x f(t)dt satisfies F(n/14)=H(n)/98. Pair mean P_B=int f(x)f(Bx)dx=2F(B/14)/B. As in pass334, removing full periods of f(x)f(Bx) makes
AB delta = 2B[K_B(r/14)-(r/14)P_B],
where r is A mod14 and K_B(p)=int_0^p f(x)f(Bx)dx.
For 1<=r<=7, split at the first arc edge x=1/14. This gives B K_B(r/14) = [7H(B)-H(Br)]/686, valid also r=1. For r=0 the expression is zero, and for r>7 use K_B(r/14)=P_B-K_B((14-r)/14) by periodic reflection. Therefore
686 AB delta = 2[(7-r)H(B)-H(Br)]  for 1<=r<=7,
with odd reflection for the other r. Odd reflection in B follows from H. For r,s=1,...,6 the displayed symmetric formula follows. Its upper half-table (actually the full positive-representative 6x6 matrix) is
```
60 50 40 30 20 10
50 44 38 32 26 20
40 38 36 34  4  2
30 32 34  8 10 12
20 26  4 10 16 -6
10 20  2 12 -6  4
```
All 36 entries nonzero; r or s in {0,7} gives zero. Exact maximum absolute numerator 60. This is an elementary reciprocity on the divisibility-chain subclass, not a general higher Dedekind-sum formula.

## Evaluation of EACH signed residue coset
Suppose A is a 7-unit. Resonances have (n1,n2,n3)=(A u,-u-B z,z). A full mod14 coset is specified by u=r, z=s mod14 (the n3 and n2 residues recover r). Restrict to cosets where Ar, r+Bs, s are all nonzero mod7. Then the signed reciprocal sum without sine weights is
```
T(r,s)= -pi³/(14³ A B) [cot(pi r/14)-cot(pi(r+B s)/14)] csc²(pi s/14).
```
For fixed z, use 1/[u(u+Bz)]=(1/(Bz))(1/u-1/(u+Bz)). The symmetric partial fractions sum over u=r mod14 is (pi/14)cot(pi r/14); subtract the corresponding shifted residue. This is the classical cotangent partial fraction expansion obtained by logarithmic differentiation of the Euler sine product. Differentiation gives sum_{z=s mod14}1/z²=(pi/14)² csc²(pi s/14). The change in symmetric endpoints upon shifting by Bz vanishes for each fixed z; the original two-dimensional reciprocal series is absolutely convergent by pass332, so we may sum one coordinate at a time. The two formulae combine to the stated T.

Since r,s range over a finite residue bank, the sum of absolute values of the weighted coset terms is O(1/(AB)) uniformly in both sizes (A,B phases mod14 are finite). For A=B=N=14k+2, pass334 proves full absolute weight Theta(log N/N²). Taking absolute values only AFTER summing each coset eliminates that entire logarithmic loss. Hence cancellation can indeed be largely *inside* cosets, contrary to the universal extrapolation of the archive's small examples. Antipodal odd-k character-sum vanishing remains true but does not obstruct this calculation.

## Exact replay
All 784 pairs A,B<=28 match literal rational endpoint integration, including 208 zeros. Code:
```js
const H=n=>{n=((n%14)+14)%14;if(n>7)return -H(14-n);return n===0?0:7-n};
function scaled(A,B){let a=A%14,p=H(B);function K(r){if(r>7)return 14*p-K(14-r);if(r===0)return 0;return 7*p-H(B*r)}return 2*K(a)-2*a*p}
let checks=0,zero=0;
for(let A=1;A<=28;A++)for(let B=1;B<=28;B++){
let V=[1,A,A*B],D=14*A*B,E=new Map(),ad=(x,s)=>E.set(x,(E.get(x)||0)+s);
for(let v of V){let h=D/(14*v);for(let j=0;j<=v;j++){ad(Math.max(0,(14*j-1)*h),1);ad(Math.min(D,(14*j+1)*h),-1)}}
let z=0,c=0,l=0;for(let x of [...E.keys()].sort((a,b)=>a-b)){z+=(x-l)*6**c*(-1)**(3-c);c+=E.get(x);l=x}
if(z!==7*scaled(A,B)||(z===0)!==(A%7===0||B%7===0)||scaled(A,B)!==scaled(B,A))throw Error("reciprocity failure");
checks++;if(!z)zero++}
console.assert(checks===784&&zero===208)
```

Three archive lenses: [Dedekind ladder of far coherence](https://github.com/eliottcassidy2000/math/commit/f9781eeb4c678bafdcb99e422fd68fc56e579583), [signed double-Dedekind curvature](https://github.com/eliottcassidy2000/math/commit/9ac9010ef97c51c938007535d46465fef001ad97), [parabolic cotangent kernels](https://github.com/eliottcassidy2000/math/commit/f05d04a472c3c738f667695679a32b6eba4868aa). Peer's [signed multicut cancellation](https://github.com/eliottcassidy2000/each-problem/commit/68812cc1e8c8f225e7253de8a974740a2b234f56) similarly evaluates rather than estimates a signed projection. The chain restriction is essential; generic triples lack this simple two-variable lattice factor. No unrestricted LRC claim.
