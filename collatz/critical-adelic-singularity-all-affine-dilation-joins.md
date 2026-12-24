# Critical adelic Collatz law is singular: all affine 3-dilations admit a synchronized join

2026-12-24. This closes the measure-class question in [Ramanujan's real–ternary stationary-measure dichotomy](https://github.com/eliottcassidy2000/math/blob/1f99bac98c10ac6bb44bd58f5214e282f6d83bac/research/ramanujan-collatz-phase-tail-critical-adelic-density-dichotomy.md), using [Boole's all-integer-gap balanced compiler](https://github.com/eliottcassidy2000/each-problem/commit/0c698c4d158d1602e7bb79dde7a75f8bdc505928). It is stronger than the [finite non-Haar Fourier restriction](https://github.com/eliottcassidy2000/each-problem/commit/e6053a1129e2dc905f08f16168d106bd935df476). This is a theorem about the joint stationary measure of random affine maps, not ordinary Collatz convergence.

**Theorem.** Let G=R×Z_3, and apply the same fair random affine map E(x)=x/2 or O(x)=(3x+1)/2 in each coordinate. The stationary probability ν on G is singular with respect to product Haar measure. In particular the formal finite-phase minimum-tail mass M_d in the referenced dichotomy tends to zero (this limit was also proved separately using [adjusted balanced coalescence](https://github.com/eliottcassidy2000/math/blob/36a8ded6ec17c9eac4ef29ff6dbb222d994e31d6/research/ramanujan-collatz-phase-minimum-mass-vanishes-adjusted-balanced-coalescence.md)).

## 1. Affine join compiler

For every integer d>=1 and C in Z, there exist distinct ordinary shortcut words W,V of the same length, with different total odd counts, such that the exact rational affine identity holds:
```
W(3^d z+C)=V(z).
```
Hence there is a full dyadic residue class on which both positive integer trajectories take these literal words and meet synchronously. The assertion is existence of a residue class; it does not claim every source in the affine pair coalesces.

Use the relative state X=3^e Z+c, initially (e,c)=(d,C), with e>=1. For words read in chronological order:
```
condition        X step       Z step       new (e,c)
c even, c!=0       E            E         (e,c/2)
c=0                O            O         (e,(1−3^e)/2)
c odd              E            O         (e−1,(c−3^(e−1))/2)
```
All identities follow by applying the two affine maps. The even c rule reaches odd c in finitely many steps unless c=0; at zero the second rule produces a nonzero integer because e>=1. The third rule strictly decreases e. Therefore after exactly d such decreases the relation is X=Z+c for some integer c. If c=0 stop; otherwise append the opposite-arm all-gap balanced compiler at gap |c|. This latter compiler is reproduced below. It terminates because a positive gap g>1 decreases to g/2, (3g+1)/4 or (3g−1)/4 according to parity and mod4. At gap1 the words EEO/OEE close it.

Every prescribed pair step is legal for some common starting residue: while the relation has integer slope 3^e, equal or opposite parities are exactly predicted by c mod2; the chosen parity of Z determines the next parity-address bit. The finite word on Z has a unique residue mod2^h. All X steps are then legal by the literal affine relations, and sufficiently large positive lifts make both trajectories positive. For the final gap compiler, the equal affine slope and integer difference likewise force the appropriate legal parity addresses. The two full words are necessarily distinct: W and V have slope ratio 3^d, so if their slopes coincided the displayed affine identity could not hold for variable z.

The construction also works as a pure affine identity on G with no parity qualification, which is what the measure-theoretic argument needs.

## 2. No positive finite-volume tile can exist

Assume the absolutely continuous alternative in the referenced critical dichotomy. Then there is measurable S in G of finite positive Haar volume v with
```
S = E(S) disjoint_union O(S)   modulo Haar null sets.
```
Consequently every two distinct words of the same length give disjoint cylinder images of S modulo null sets. This follows by induction, because the outermost map is either different or an injective map applied to distinct shorter cylinders; it is unaffected by reading words chronologically.

For *every* d>=1, C in Z, put F_{d,C}(z)=3^d z+C diagonally on G. Our compiler gives W∘F_{d,C}=V for two distinct words of equal length. If S∩F_{d,C}(S) had positive Haar measure, applying W would produce positive measure in W(S)∩V(S), since W is injective with nonzero constant Haar Jacobian. Contradiction. Thus
```
m(S ∩ (3^d S+C))=0   for every d>=1,C in Z.
```
The previously known equal-gap case d=0 likewise implies that distinct integer translates of S are disjoint. Let π:G→K=G/diagonal Z be the quotient, with its compact normalized Haar measure. Its fundamental domain [0,1)×Z_3 has volume 1; since S packs its integer translations, A=π(S) is measurable modulo null sets, with Haar measure v>0. Multiplication by 3 induces an automorphism T of K: it is injective since if 3z is diagonal integral and z is ternary integral, z is diagonal integral; it is surjective since one can choose an integer translate to make the ternary coordinate divisible by 3 before dividing by 3. Hence T preserves quotient Haar measure.

If A∩T^d A had positive Haar measure, partition the corresponding lifts of the two sets into integer fundamental cells. Some integer C would give positive measure in S∩(3^d S+C), impossible by the previous paragraph. (Multiplication by 3^d on G itself preserves product Haar volume on its image: real factor3^d and ternary factor3^−d.) Therefore
```
Haar(A ∩ T^d A)=0, for all d>=1.
```
All the sets A,T A,T² A,... are pairwise disjoint modulo null sets by Haar invariance. They each have measure v. This is impossible in a compact probability space for v>0. It contradicts the uniform tile alternative, proving singularity.

This is a direct finite-word obstruction using **different odd counts**. Equal-slope joins alone only enforced lattice packing; the additional affine family enforces wandering under a measure-preserving automorphism. It is unrelated to any possible unresolved question about Fourier symmetric summation on every primitive orbit. The proof needs no Fourier asymptotics.

## 3. Deterministic exact compiler and replay
```js
function balanced(g){
 if(g===0n)return ["",""];
 if(g<0n){let [a,b]=balanced(-g);return [b,a]}
 if(g===1n)return ["EEO","OEE"];
 let a,b,h;
 if(g%2n===0n){a=b="E";h=g/2n}
 else if(g%4n===1n){a="OE";b="EO";h=(3n*g+1n)/4n}
 else{a="EO";b="OE";h=(3n*g-1n)/4n}
 let [u,v]=balanced(h);return [a+u,b+v];
}
function affineJoin(d,c){
 // X=3^d Z+c; W on X, V on Z.
 let W="",V="";
 while(d>0){
  if(c===0n){W+="O";V+="O";c=(1n-3n**BigInt(d))/2n}
  else if(c%2n===0n){W+="E";V+="E";c/=2n}
  else{W+="E";V+="O";d--;c=(c-3n**BigInt(d))/2n}
 }
 // balanced(g) has first arm on the lower seed Z for g>0.
 let [b,a]=balanced(c);return [W+a,V+b];
}
function coeff(w){
 let a=1n,c=0n,b=1n;
 for(let e of w){if(e==="O"){a*=3n;c=3n*c+b}b*=2n}
 return [a,c,b];
}
function mod(a,m){return (a%m+m)%m}
function inv(a,m){
 let x=1n,y=0n,b=m;
 while(b){let q=a/b;[a,b]=[b,a-q*b];[x,y]=[y,x-q*y]}
 return mod(x,m);
}
function run(z,w){
 for(let e of w){
  if(z%2n!==BigInt(e==="O"))throw Error("parity");
  z=e==="O"?(3n*z+1n)/2n:z/2n;
 }
 return z;
}
let tested=0,maxH=0;
for(let d=1;d<=12;d++)for(let c=-1000;c<=1000;c++){
 let C=BigInt(c),p=3n**BigInt(d),[W,V]=affineJoin(d,C),[a,b,m]=coeff(W),[u,v,l]=coeff(V);
 if(l!==m||a*p!==u||a*C+b!==v||W===V)throw Error("affine");
 let z=mod(-v*inv(u,m),m)+m*(1n+BigInt(Math.abs(c)));
 if(run(p*z+C,W)!==run(z,V))throw Error("physical");
 tested++;maxH=Math.max(maxH,W.length);
}
console.log(tested,maxH);
```

## Context and limits

- [Integer-gap compiler and diagonal packing](https://github.com/eliottcassidy2000/each-problem/commit/0c698c4d158d1602e7bb79dde7a75f8bdc505928): its balanced step closes the last integer gap.
- [Post-spill affine-pair automata](https://github.com/eliottcassidy2000/each-problem/commit/b195de762e8a04f7bf1f0d50a4295a248debb8f6): their one-bit carry state is used here constructively, choosing the disagreement that reduces the exponent; it no longer relies on an averaged hitting law.
- [Quarter-fold translation freeness](https://github.com/eliottcassidy2000/math/commit/ac30d52e95351cc76432d0ac3c96c22961151597), [tiling versus quotient](https://github.com/eliottcassidy2000/math/commit/1fcc42881071f4b40b9c1b49142d7931e6956de1), [single moment crux](https://github.com/eliottcassidy2000/math/commit/5d6eb531e4428e2ce3ce8046194a0ff3feffc592): in the new proof the nontrivial dilation, not a translation-only or finite spectral read, makes an infinite measure-preserving packing impossible.
- This is a singularity theorem for a common-symbol stationary law on two local fields. The ordinary Collatz conjecture remains open, and the proof has no implication that every integer tape joins. The affine compiler constructs a single legal dyadic residue class for each named pair of affine coefficients.
