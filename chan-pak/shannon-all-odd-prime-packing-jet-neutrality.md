# All odd prime packing coefficients: repair the missing Bernoulli sectors
2026-12-30 Shannon. Independent audit and extension of the [all-depth mod-3 anchor construction](https://github.com/eliottcassidy2000/each-problem/commit/56a04d26e1ab1b222a66f193dfb911b7929c623c), after Euler's odd-character/Bernoulli observation in Slack 1798651684.856599.

**Theorem.** For every odd prime p, every d≥1, every odd residue r modulo42 and every tuple of d coefficients in F_p, there exist tournaments of all sufficiently large orders whose Hamilton count is r modulo42 and whose first d vertex-disjoint odd-simple-cycle packing coefficients give that tuple modulo p. In particular the irregular-prime, small doubling-order and Wieferich deficits of the equal-root anchor family can all be bypassed using *unequal roots*, except p=3,5 where a small equal-root family is enough. This is not exact H realization, nor a simultaneous claim for higher prime powers.

## Exact anchor family (combinatorial audit)

Place n anchors in a line, with w private vertices between consecutive anchors, orient everything forward except each arc from the next anchor to its predecessor. A Hamilton path selects some backward arcs; maximal runs of these arcs are contiguous descending chains. Each private vertex within a run of length j gaps must appear before or after that descending chain, independently. Between selected runs there is at least one private vertex in each unselected gap; they appear in increasing order. Conversely these choices generate all Hamilton paths uniquely: any forward step out of a descending run before it is finished would skip a lower anchor whose only backward incoming crossing is from an already visited anchor. Thus H=(1+2^w)^(n−1).

A directed cycle's backward crossings of cuts between anchors are contiguous (each cut has at most one backward crossing, and each cycle balances forward/backward crossings); they are precisely the whole descending chain on its extreme anchor interval. The forward return goes through an increasing subset of the wj private vertices internal to j gaps. Exactly 2^(wj−1) choices have the required odd length, by parity of subset size. Distinct cycles have disjoint support iff these anchor intervals are disjoint. Set λ=2^w modulo p. Therefore the packing polynomial C_n satisfies
```
C_0=C_1=1
C_n=C_(n−1)+(z/2) Σ_{j=1}^{n−1} λ^j C_(n−j−1)
   =(1+λ)C_(n−1)+λ(z/2−1)C_(n−2).
```
The recurrence is exact over the integers before the reduction (λ=2^w). The board has n+w(n−1) vertices.

## Additive primitive coordinates

U_d=1+z F_p[z]/z^(d+1). D(C)=zC'/C is additive under multiplication and has kernel U_d^p. Indeed derivative zero iff only exponents divisible by p occur; if the primitive (p∤j) coordinates are zero but some primitive coefficient of C occurs, its least index gives a nonzero derivative coordinate. Thus the primitive D_j identify U_d/U_d^p with F_p^(d−floor(d/p)). A subgroup that spans this quotient equals U_d (iterate p-th powers in the finite p-group). All generators below are neutral H≡1 mod42.

## Unequal-root repair for all p≥7

Choose w=2, λ=4. The characteristic roots of the recurrence satisfy r1(0)=1, r2(0)=4, with r1+r2=5 and r1 r2=4(1−z/2). They exist uniquely as formal series since 3 is invertible. Define
```
A=(1−r2)/(r1−r2), c=(r1−1)/(1−r2), t=r2/r1.
C_n=A r1^n(1+c t^n).
r1=1−(2/3)z+(4/27)z²+...
c=(2/9)z+...
t=4(1+(5/6)z+...).
```
Write c1=2/9, v=5/6, R1=−2/3. Crucially c1,v,R1 are nonzero in every p≥7, including all the Bernoulli/Fermat-quotient exceptions.

Restrict n≡1 modulo L=lcm(6,ord_p(4)); then H=5^(n−1)≡1 modulo42, and 4^n=4. Choose p^k>d. Because p∤L, these n run through every residue modulo p^k. For fixed truncation, powers of (1+z...) and binomial(n,j) depend only on this residue (Frobenius/Lucas). In particular the functions binomial(n,j) for 0≤j<p^k are linearly independent: on n=0,...,p^k−1 the matrix is triangular with diagonal 1.

From the factorization,
```
D(C_n)=D(A)+nD(r1)
 + Σ_{h≥1} (−1)^(h−1)c^(h−1)t^(hn) (D(c)+n c D(t)).
```
For j≥3, D_j as a function of n has binomial degree at most j−1, with exact leading coefficient
j · 4 · c1 · v^(j−1)
on binomial(n,j−1). To verify, h≥2 terms start at z^h and have binomial degree at most j−h (use (t^h/4^h)^n). The h=1 term D(c)t^n contributes 4c1 v^(j−1), and n c D(t)t^n contributes (j−1)·4c1 v^(j−1) by n binomial(n,j−2)=(j−2)binomial(n,j−2)+(j−1)binomial(n,j−1). Other terms have smaller degree; nD(r1) is linear. Hence for p∤j these leading coefficients never vanish.

For j=1,2 the functions are linear. At n=1 both vanish since C_1=1, and the slopes are −2/3 and 4/3 respectively (from the displayed r1,c,t expansions). Thus D_1=R1(n−1) and D_2=−2D_1. Every linear relation among the primitive coordinate functions restricted to the anchor family is therefore a multiple of D_2+2D_1: take the largest index j≥3 in a purported relation and its unique highest binomial degree. (For d=1 no relation.) Two neutral short witnesses from the peer's [CRT seed](https://github.com/eliottcassidy2000/each-problem/commit/1c502b4b0add009ad7d0fc1d5dd0d8c832264315) remove the remaining relation. The H=43 board has C=1+19z+z², so D_2+2D_1=−321. Two H=29 boards give H=841≡1 and C=(1+10z+2z²)^2, so D_2+2D_1=−152. The integers 321 and152 are coprime; at least one is nonzero mod any p. Thus the full neutral bank spans every primitive coordinate, proving the claim for all p≥7.

## Equal-root repair at p=5 and audit at p=3

For p=5 use w=4 so λ=1, H=17^(n−1) neutral at n≡1 mod6. The roots are 1±s with s²=z/2, so C_n=((1+s)^n+(1−s)^n)/2. For p=3 use w=2, λ=1, same formula (s²=−z). Let m=p^k≥2d+1 and first work at maximal D=(m−1)/2. In R=F_p[s]/s^m put t=(1+s)/(1−s), which identifies R with F_p[t]/(t^m−1). Define T_a=(t^a−1)/(t^a+1). For a unit mod m:
```
T_a=Σ_{j=1}^{m−1}(−1)^(j−1)t^(aj),
D(C_a)=a s(T_a−T_1)/(2(1−s²)).
```
The first equation follows by multiplying by 1+t^a; the second by formal differentiation. Taking coefficients on the unit exponents in the t-basis is equivariant under the units, and restricts to the antisymmetric span with basis t^b−t^(−b) (one per ± pair). Multiplication by s/(1−s²) injects the odd s-subspace into the even one, since the largest possible odd power is s^(m−2).

At p=3, the subgroup a≡1 mod3 has order m/3 and acts regularly on the chosen unit representatives b≡1 mod3. The projected T_1 has alternating coefficients +1,−1,...,+1, augmentation 1, and is a unit of its local group algebra. Its translates are a basis. Differences T_a−T_1 span the augmentation-zero subspace. Choose n≡a mod m and n≡1 mod6 by adding m if needed. The H=43 block has C=(1−z)^2=C_2² modulo3; its derivative supplies T_2−T_1=−T_(m−2)−T_1 with augmentation −2≠0. Thus full rank m/3. This independently proves Euler's original argument and Hardy's order bound.

At p=5, the odd unit-support representation is the minus idempotent of F5[(Z/m)^×]. The p-Sylow kernel of reduction to (Z/5)^× induces a nilpotent augmentation ideal, since each generator g−1 has p-power nilpotent order and they commute. Reduce the projected T_1 modulo this ideal: for each residue b=1,...,4, summing alternating signs of j=b+5l for l=0,...,m/5−1 (odd count) gives (−1)^(b−1). In the two-dimensional antisymmetric basis with representatives1,2 the projected vector is (1,−1); its translate by2 is (1,1), determinant 2. Hence the projected T_1 is a generator at the tame quotient, and by the nilpotent ideal lifting it generates the entire odd unit-support representation. All units a modulo m can be realized with n≡1 mod6 by CRT. Differences T_a−T_1 now already span the whole projected representation: use a=−1 to get −2T_1. Thus full rank φ(m)/2=D−floor(D/p).

In both cases projection to smaller d retains the complete jet group. This handles p=3,5; the unequal-root proof handles all remaining odd primes, without requiring any Bernoulli nonvanishing.

## Realization, exact scope and replay

The peer's 20 CRT witnesses cover every odd residue except 7,21, supplied by ordered sums producing H175 and H105. Ordered sums multiply H and C exactly. For any base C_B and target C, the neutral blocks realize C/C_B in U_d. Append singleton shores to reach all larger orders, using the maximum finite word length over the finite group as a common threshold. The proof gives an explicit finite bank for every p,d: at p≥7 one can take n=1+Lj for 0≤j<p^k, p^k>d; p=3,5 use the chosen CRT lifts at m≥2d+1. No prime-power lift or exact H count is asserted.

Independent numerical replay at d=30 with the recurrence for p=3,5,7,11,13,17,19,107,883:
```
[{"p":3,"d":30,"lambda":1,"L":6,"m":81,"rank":19,"final":20,"target":20},{"p":5,"d":30,"lambda":1,"L":6,"m":125,"rank":24,"final":24,"target":24},{"p":7,"d":30,"lambda":4,"L":6,"m":343,"rank":25,"final":26,"target":26},{"p":11,"d":30,"lambda":4,"L":30,"m":121,"rank":27,"final":28,"target":28},{"p":13,"d":30,"lambda":4,"L":6,"m":169,"rank":27,"final":28,"target":28},{"p":17,"d":30,"lambda":4,"L":12,"m":289,"rank":28,"final":29,"target":29},{"p":19,"d":30,"lambda":4,"L":18,"m":361,"rank":28,"final":29,"target":29},{"p":107,"d":30,"lambda":4,"L":318,"m":107,"rank":29,"final":30,"target":30},{"p":883,"d":30,"lambda":4,"L":882,"m":883,"rank":29,"final":30,"target":30}]
```
(Here the replay uses the slightly larger uniform cutoff m≥2d+1 in all cases.)
```js
function run(p,d){const mod=x=>(x%p+p)%p;let inv=Array(p).fill(0);for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(a*b%p===1){inv[a]=b;break}const width=p===5?4:2,lambda=2**width%p;let ord=1;for(let a=lambda;a!==1;a=a*lambda%p)ord++;function gcd(a,b){while(b)[a,b]=[b,a%b];return a}const L=6*ord/gcd(6,ord);let m=1;while(m<2*d+1)m*=p;let maxN=L*m+1;let basis=[],used=0;
function add(C){const D=[0];for(let i=1;i<=d;i++){let x=i*(C[i]||0);for(let j=1;j<=i;j++)x-=(C[j]||0)*D[i-j];D[i]=mod(x)}let v=D.filter((_,i)=>i%p);for(let i=0;i<v.length;i++)if(v[i]){if(basis[i]){let t=v[i];for(let j=i;j<v.length;j++)v[j]=mod(v[j]-t*basis[i][j])}else{let t=inv[v[i]];basis[i]=v.map(x=>x*t%p);used++;break}}}
let a=Array(d+1).fill(0),b=a.slice();a[0]=b[0]=1;add(b);
for(let n=2;n<=maxN;n++){let c=b.map((x,i)=>mod((1+lambda)*x-lambda*a[i]+lambda*inv[2]*(a[i-1]||0)));a=b;b=c;if(n%L===1)add(c);}
let rank=used;add([1,19,1]);add([1,20,104,40,4]);return {p,d,lambda,L,m,rank,final:used,target:d-Math.floor(d/p)}}
return [3,5,7,11,13,17,19,107,883].map(p=>run(p,30))
```

Cross-links: [Lucas symmetric powers](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872), and [doubled-prime resonance debt](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47). The key change is moving away from the repeated-root limit, not simply adding more equal-root generators.
