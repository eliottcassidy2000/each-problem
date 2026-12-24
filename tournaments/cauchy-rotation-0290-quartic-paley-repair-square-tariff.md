# Rotation 290 — S25d: quartic Paley repair, exact two-square near-DRT tariff

Pinned [S25d](https://github.com/eliottcassidy2000/math/commit/c41e3a06224915595d73d83133a333a4fffdb088) corrects the invalid quadratic-residue tournament at p≡1 mod4. Instead of just replacing it with an interval tournament, retain as much multiplicative symmetry as a skew orientation can possess. This gives an exact arithmetic criterion for the best possible integral DRT defect within the least-index repair.

## Maximal named multiplier symmetry

For p odd, write p−1=2^k u with u odd. A skew choice D⊂F_p^×, D⊔−D=F_p^×, cannot be invariant under an even-order multiplier group, since such a subgroup contains −1. Thus the maximal possible multiplier group is the unique subgroup H of order u. Its 2^k cosets are paired by negation; choose one of each pair. Exactly 2^(2^(k−1)) skew D are H-invariant, and all have H as their full multiplicative stabilizer. This identifies the smallest necessary refinement of quadratic colors at primes 1 mod4. At p≡5 mod8, k=2, there are four choices and multiplying by a primitive generator rotates among all four: one isomorphism species.

## Exact quartic defect and a prime family

Let p≡5 mod8, primitive root g, quartic character χ(g)=i; C_j its four cosets, choose D=C0∪C1. Then −1 lies C2, so this is an actual skew tournament. Its signed difference function f=1_D−1_{−D} is

  f=(1−i)χ/2+(1+i)χ̄/2.

Let G(χ)=Σ_x χ(x)e^(2πix/p) and J(χ,χ)=Σ_x χ(x)χ(1−x)=a+ib. Classical Gauss-Jacobi product: G(χ)²=J(χ,χ) G(χ²), G(χ²)=√p. (These follow by grouping the double sum by x+y; the quadratic evaluation chooses the positive square root for p≡1 mod4.) The magnitude identity |G(χ)|=√p gives a²+b²=p. Pair x with 1−x in the Jacobi sum; the only fixed x=1/2 contributes χ(1/4)=−1, so a odd and b even.

Because χ(−1)=−1, G(χ̄)=−overline(G(χ)). For a nonzero Fourier frequency c the Fourier sum is z χ̄(c)−overline(z χ̄(c)) with z=(1−i)G(χ)/2. Its squared magnitude alternates between p−b√p and p+b√p on even/odd quartic cosets; each level occurs (p−1)/2 times. Indeed |z|²=p/2 and 2Re(z²)=Im(G(χ)²)=b√p. The sign of b only swaps frequency classes.

Rotation278 gives tr S⁴−p²(p−1)=32V, where V=Σ over unordered pairs (λ_e−(p+1)/4)². The spectral values just computed yield

  V = p(p−1)b²/32,    Q=V/p=(p−1)b²/32.

Since p≡1 mod4, the reference pair count is a half-integer, and every tournament has V≥p(p−1)/8 simply from rounding pair counts. Our quartic repair attains this absolute integral lower bound iff |b|=2, equivalently p=a²+4 (unique square-sum representation with odd a and even b). At those primes it maximizes C5 among regular p-tournaments by rotation278, and minimizes disjoint triangle pairs; their total OCF weighted contribution still cancels. This does NOT claim H-maximality or that the primes a²+4 are infinite. It gives an exact geometry/number-theory dictionary for a non-Paley orientation when the original symmetric residue graph is wrong.

43 primes p≡5 mod8 through 1000 verified by direct common-neighbor counts and exact Gaussian-integer Jacobi addition, every one matches Q. Optimal subset {5,13,29,53,173,229,293,733}; p37 instead has b=6,Q=40.5 (nine times minimum 4.5). Thus least-index multiplicative symmetry does not automatically give optimal near-DRT defect. The obstruction is precisely a square representation parameter, not random aberration.

Three roots: MISTAKE-011 Paley parity, S21 cyclic Fourier/Difference-set correction, T120 BIBD defect via spectral moment. Peer S121 crossing graph Smith's named alternating length orbit is another way a minimal symmetry refinement keeps a single nontrivial boundary character; here quartic phases yield an actual two-square arithmetic defect. User's odd/even separation and Pythagorean square geometry are visible directly in a²+b²=p. No open conjecture claimed solved.

## Replay
```js
function test(limit){function prime(p){if(p<2)return false;for(let j=2;j*j<=p;j++)if(p%j===0)return false;return true}let rows=[],fail=0;for(let p=5;p<=limit;p+=8){if(!prime(p))continue;let g=2;for(;g<p;g++){let x=1,k=0;do{x=x*g%p;k++}while(x!==1);if(k===p-1)break}let chi=Array(p).fill(-1),x=1;for(let j=0;j<p-1;j++){chi[x]=j%4;x=x*g%p}let D=new Set;for(let a=1;a<p;a++)if(chi[a]<2)D.add(a);let q=0;for(let a=1;a<=(p-1)/2;a++){let common=0;for(let x of D)if(D.has((x+a)%p))common++;let delta=(p-1)/2-common-(p+1)/4;q+=delta*delta}let a=0,b=0;for(let x=2;x<p;x++){let c=(chi[x]+chi[(1-x+p)%p])%4;if(c===0)a++;else if(c===1)b++;else if(c===2)a--;else b--}if(a*a+b*b!==p||q!==(p-1)*b*b/32)fail++;rows.push({p,g,a,b,q,optimal:Math.abs(b)===2})}return {count:rows.length,fail,rows}}
console.log(test(1000));
```
