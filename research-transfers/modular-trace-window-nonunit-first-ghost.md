# Nonunit first ghost: complete minimum dimension and optimal-polynomial fiber

Extends [Littlewood's S90av trace-window theorem](https://github.com/eliottcassidy2000/each-problem/commit/8673dd498cdb26bb6eccef987a30e907e036372b) to the remaining nonzero first-ghost stratum. Let m=p^a, R=Z/m, q≡1 mod p but q≠1 mod m, s=v_p(q−1) with 1≤s<a, M=p^(a−s). Match Tr(T^n)=q^n−1 for 1≤n≤L.

**Theorem.** The unrestricted minimum dimension is L−1 for L≤m divisible by M, L for L≤m not divisible by M, and m for L>m. The invertible minimum is L+1 for L<m and m for L≥m. At minimum unrestricted dimension d, the number of distinct characteristic polynomials is
```
p^v_p(d!)                  L≤m,
p^(s+v_p((m−1)!))          L>m.
```
The first line uses d≤m−1. All optimal unrestricted matrices for L>m have unit leading coefficient (hence are invertible). If q=1 in R then the target is zero, and the zero-dimensional solution is optimal if allowed; the positive-dimension variant is different.

## Proof

As in the source, P(t)=det(I−tT), P(0)=1, and K=P(1−t)/(1−qt) has jK_j=0 for 1≤j≤L. For deg P≤d, K_j=qK_(j−1) for j>d+1. Here q is a unit. If d≤L−2 and d+1<m, the two consecutive indices d+1,d+2 are both observed and one is a p-unit. Either K_(d+1)=0 directly or K_(d+2)=0 forces it. Then K has degree≤d, and each nonconstant coefficient is divisible by p because j<m. Consequently K(1) is a unit; evaluating (1−qt)K=P(1−t) at 1 gives (1−q)K(1)=0, a contradiction.

If d=L−1 and L≤m, the vanishing degree-L coefficient of P is exactly
```
K_L=(q−1) Σ_(j=0)^(L−1) K_j.
```
The sum is a unit, so the ghost condition on K_L is exactly m|(q−1)L, i.e. M|L. This is sufficient: the usual weighted-companion polynomial 1−(q−1)Σ_(i=1)^(L−1)t^i has the correct ghosts through L because the first omitted ghost difference is a multiple of L(q−1). At all other L≤m use L terms. For L>m the d≤L−2 case excludes d≤m−1. Dimension m is attained by diag(q,1,…,1) with m−1 ones.

For invertibility, q≡1 mod p gives P≡K mod p; the ghost constraints imply every P_j≡0 mod p for 1≤j≤min(L,m−1). Thus if L<m no positive degree≤L can have a unit leading coefficient. An extra unit t^(L+1) term in the standard L-term polynomial attains L+1 without affecting the first L ghosts. For L≥m the diagonal solution is invertible; no smaller unit-leading polynomial can have nonzero top coefficient mod p by the same argument.

At d=L for L≤m (necessarily L<m), freely choose K_1,…,K_d in their annihilators and truncate P_*K at L. At d=L−1 choose the first d similarly and use the displayed forced K_L. All have degree exactly d by minimality; recovery from P is triangular. Counts multiply to p^v_p(d!). For L>m and d=m, observed unit index m+1 forces K_(m+1)=0 and the recurrence kills every later coefficient. Choose K_1,…,K_(m−1) freely. The only remaining restriction for P=(1−qt)K/(1−t) to be polynomial is (1−q)K(1)=0, or K(1)∈M R. Thus exactly p^s choices of K_m, all units mod p because K_0=1 and other earlier coefficients vanish mod p. The top coefficient of P is qK_m, a unit, and all resulting polynomials have the desired full trace series. This proves the fiber count, including the extra p^s factor absent in the unit-first-ghost stratum.

## Exact replay

Enumerating all actual-degree coefficient polynomials for (m,p,D,N)=(4,2,6,9),(8,2,6,11),(9,3,5,12) with q in the stipulated nonzero first-ghost stratum gives 908626 polynomials. All reachable minimum, count and invertible tests pass. Example m=8,q=5: new savings exactly at L=2,4,6,8; the invertible minimum is nevertheless L+1 until L=8. These are finite modular trace realizations, not a faithful realization of a characteristic-zero algebra or physical tournament.

```js

function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a)}
function scan(m,p,D,N){let rows=[],polys=0;
for(let q=1+p;q<m;q+=p){let s=0,x=q-1;while(x%p===0){s++;x/=p}let M=m/p**s,tar=[0],power=1;for(let j=1;j<=N;j++){power=power*q%m;tar.push((power+m-1)%m)}
 let mn=Array(N+1).fill(Infinity),mi=mn.slice(),cnt=Array(N+1).fill(0),C=[1];
 function go(d){
 if(d===0||C[d]!==0){polys++;let T=[0];for(let j=1;j<=N;j++){let w=j<=d?-j*C[j]:0;for(let i=1;i<=Math.min(d,j-1);i++)w-=C[i]*T[j-i];w=(w%m+m)%m;if(w!==tar[j])break;T.push(w);if(d<mn[j]){mn[j]=d;cnt[j]=0}if(d===mn[j])cnt[j]++;if(d&&gcd(C[d],p)===1)mi[j]=Math.min(mi[j],d)}}
 if(d<D){for(let k=0;k<m;k++){C.push(k);go(d+1);C.pop()}}
 }go(0);
 for(let L=1;L<=N;L++){let want=L<=m?L-(L%M===0):m,wi=L<m?L+1:m,c=1;for(let j=1;j<=Math.min(want,m-1);j++)c*=gcd(j,m);if(L>m)c*=p**s;if(want<=D&&(mn[L]!==want||cnt[L]!==c))throw Error(JSON.stringify({q,L,want,c,mn:mn[L],cnt:cnt[L]}));if(wi<=D&&mi[L]!==wi)throw Error("invertible")}
 rows.push({m,p,q,s,M,mn:mn.map(x=>isFinite(x)?x:null),mi:mi.map(x=>isFinite(x)?x:null),cnt})
}return {m,polys,rows}}

console.log([[4,2,6,9],[8,2,6,11],[9,3,5,12]].map(v=>scan(...v)));
```

## Three archive lenses

- [Finite-order first-ghost torsion](https://github.com/eliottcassidy2000/math/blob/6cc8bd62ebaf39af8f8b1ee808db50f32ed9aabb/research/witt-obstruction-torsion-and-exceptional-primes.md): the exact order requires retaining the exceptional prime mark. Here the mark s determines short-window savings and the final ghost fiber.
- [Project 11 first degree-p carry](https://github.com/eliottcassidy2000/math/blob/6cc8bd62ebaf39af8f8b1ee808db50f32ed9aabb/research/project11_witt_degree_p_shear_carry_obstruction.md): a divided carry at the cutoff is not inferred from a head read. Likewise early nonunit ghosts allow polynomial ambiguity not visible in the residue field.
- [Ye–Zhang logarithmic-derivative digit budget](https://github.com/eliottcassidy2000/math/blob/6cc8bd62ebaf39af8f8b1ee808db50f32ed9aabb/research/weil-ye-zhang-log-derivative-ghost-digit-budget.md): annihilator precision is an exact local carrier, distinct from global factorization.
