# S264: full moving-mark state control over EVERY odd modulus

Hadamard archive pass 195. The [S264 controller proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session264_constructive_20261111/control/PROOF.md) left prime 761 open and expressly excluded all prime-power/CRT deductions. **We close both, for the full three-coordinate interface and either exact integer offset sign.** The decisive new idea is a common embedded SL3 over every odd prime, whose distinct simple factors force local control to separate in the product. This is not a claim of ordinary integer-height control.

## Statement and inherited physical law

Let (r,M,q,E) be the inherited actual marked tournament state, with r=±1 exactly. Each F_a, a=3,5, adds three or four vertices and flips r. Set y=r(M,q,E). Its affine map is independent of r:
```
C_a = [ -(a²+1)  -a   1
        -(2a-2)   0   0
        -a        1   0 ],  c=(0,0,-2).
F_a:y ↦ C_a y+c.
```
For every odd m≥1, any actual unit source, either desired sign r*, and any target (M,q,E) mod m, a positive word in F3,F5 produces exactly that sign and all three residues. A shortest word has length≤2m³−1 (for m=1 use sign flip if needed), adding≤8m³−4 vertices. Finite-group inverses are replaced by positive powers INCLUDING the sign register, so formal inverses never claim physical deletion.

## 1. Close both exceptional primes

For p≠2,5,761, inherit S264's F5^(p²−1) pure translation v/10 mod p, v=(1,-8,-13), obtained by projecting onto its simple eigenvalue 1. For the two exceptions, the following explicit positive words (applied left-to-right) have the same pure-affine-power property. Raise each word to p²−1:
| p | word | nonzero translation vector modulo p |
|--:|:--|:--|
|5|3335|(2,4,2)|
|761|33533555|(700,109,165)|

For p5 conjugating vectors by C3, C5 gives (0,2,3), (0,4,4), determinant with first vector 2 mod5. At p761 the corresponding vectors (448,244,292), (445,488,414) give determinant522 mod761. Thus both translations already span after conjugation; all signs fixed. Verification is entirely exact in homogeneous 4×4 matrices (replay below). The repeated root of C5 at 761 is bypassed by a different word, rather than by extrapolating its defective clock.

## 2. All last digits of all prime powers

If an even word G=(L,b) reduces to nonzero pure translation mod p, L≡I mod p. For odd p and k≥1,
```
L^(p^(k-1)) ≡ I mod p^k,
Σ_(j=0)^(p^(k-1)-1) L^j ≡ p^(k-1) I mod p^k.
```
Prove by induction: binomial expansion raises the congruence level of L; factor the longer sum into the prior sum times the p-term geometric sum for the prior power. The latter equals pI modulo the next level, since binom(p,2) is divisible by p. Thus G^(p^(k-1)) is a PURE translation by p^(k-1)b mod p^k. Conjugation transports this top-digit vector by the linear part. S264's old two minors 344,632 have gcd8, so the generic p directions span. The two exceptional checks above supply their own spanning triples. Hence every translation by p^(k-1)x, x∈F_p³, occurs with sign fixed in the local group. Inducting over k already proves all prime powers.

However **separate local words do not automatically glue**. The next two sections resolve this missing constraint.

## 3. The linear group contains SL3(F_p) for every odd p

Write A=C3^(-1)C5. Direct exact multiplication gives
```
A = [2 0 0; 1 1 0; -3 -2 1].
```
The 2-eigenvector is (1,1,-5), and on the 1-primary plane span(e2,e3) the nilpotent part is e2↦−2e3. If d=ord_p(2), A^d=I−2d e3 φ, φ=(-1,1,0). Since d is a divisor of p−1, -2d is nonzero. Its powers supply the entire transvection subgroup I+t e3 φ. Conjugating by C3 gives the entire family I+t e1 ψ, ψ=(0,-1/2,1).

These two families act as elementary opposite row shears on W=span(e3,e1), and fix f=(1,1,1/2). They generate SL(W) fixing f. The third transvection direction/covector can be selected from two charts:
```
C3² e3 = (-10,-4,-3),  φ C3^(-2)=(1,-35/8,5/2),  row(f)=-17/8;
A e1    = (2,1,-3),     ψ A^(-1)=(3/4,3/2,1),     row(f)=11/4.
```
In the first chart the direction has coefficient -4 along f; in the second it has coefficient +1. For every odd p at least one row read on f is nonzero, since gcd(17,11)=1.

Here is the elementary completion argument in the decomposition W⊕F_p f. Let a chosen transvection be I+t(w+cf)(θ+d f*), where c,d≠0 and θ(w)=-cd≠0. Choose a nonzero covector δ on W annihilating w. An SL(W) transvection fixing w, I+s wδ, changes θ by a nonzero multiple of δ. Conjugating the chosen transvection and multiplying by its inverse produces I+t'(w+cf)δ (all rows annihilate the shared direction). Multiply by an available W-only shear I−t'wδ: obtain I+t'cfδ, all row-shears from W into f. Conjugating by SL(W) supplies all such covectors. Dually choose z∈kerθ on W, z≠0. The SL(W) shear I+s zθ fixes θ and changes w by a nonzero multiple of z. Comparing the conjugate and original and canceling the W-only shear gives I+t''d z f*, all shears from f into W. These, together with SL(W), are all elementary generators of SL3. This holds even at p=3,5,11,17,761, with no computational exceptions.

## 4. The CRT gluing theorem, not an independence assumption

Let G_(p^k) be the finite subgroup of C2 × AGL3(Z/p^k) generated by the two signed F letters. Its map to GL3(F_p) has solvable kernel (affine translation p-group, congruence p-group, sign bit). The image lies between SL3(F_p) and GL3(F_p), so it has precisely one nonabelian simple composition factor, PSL3(F_p). The center and determinant factor are abelian.

For completeness, simplicity here is elementary: PSL3 acts faithfully and doubly transitively on projective points (extend two independent reps to a determinant-one basis), hence primitively. The stabilizer of a point has an abelian normal subgroup of all transvections with that point's direction. Their conjugates generate. Any nontrivial normal subgroup N of the faithful primitive action is transitive, so every group element is a product of an element of N and a point stabilizer element. Mod N every conjugate of the indicated abelian group then has the same image; the quotient is abelian. But SL3, and therefore PSL3, is perfect because elementary matrices are commutators of two other elementary matrices. Thus the quotient is trivial. This proves the required simplicity without a group classification.

For distinct primes p<q these simple factors have different orders: q³ divides |PSL3(F_q)|, but cannot divide |PSL3(F_p)| = p³(p³−1)(p²−1)/gcd(3,p−1). The factors p³−1 and p²−1 have gcd p−1<q, and each is less than q³. Distinct factors therefore cannot be identified in a joint quotient.

Let m=∏p_i^k_i and H=G_m, identified as a subdirect product of the local signed groups by CRT. Let K_i denote the projection to the i-th factor of the kernel of all other projections. It is normal locally. The quotient G_(p_i^k_i)/K_i is a quotient of the subdirect product on the other factors: assign to any other-coordinate tuple the coset of its i-coordinate; the difference of two lifts lies in K_i. Every composition factor of a finite subdirect product belongs to the union of the composition factors of its factors (induct on number of factors, by projecting off one factor and observing that the kernel embeds as a normal subgroup of the remaining factor). Hence the quotient just named cannot contain PSL3(F_(p_i)). Necessarily K_i itself contains that composition factor.

Its reduction in GL3(F_(p_i)) is normal and retains this nonabelian simple factor because the reduction kernel is solvable. Its intersection with SL3 surjects onto PSL3 (otherwise its image in SL3 is central, and the determinant quotient is abelian), and indeed that intersection equals SL3 by perfectness. Therefore K_i contains lifts of every SL3 matrix modulo p_i. Choose a joint element g supported only on the i-th component with such a linear part and choose any joint element h whose i-th component is a sign-fixed top-digit translation (available by §2 and surjectivity of the local projection). Their commutator is supported ONLY on i and is exactly the translation by
```
p_i^(k_i−1) (L(g)−I)x.
```
Taking L(g) to be an elementary shear and x the suitable elementary vector produces each elementary top-digit translation independently, with sign fixed. This is the physical gluing mechanism. It does not assert the entire signed affine groups form a direct product.

Now induct on total prime-power depth: solve the target and sign modulo m/p_i with a positive physical word. In the larger modulus the current state agrees on all other primes and on all but the last digit at p_i. Apply the localized top-digit corrections to obtain the requested three coordinates, while retaining the exact sign. Base m=1 uses the sign flip alone. This proves the statement for every odd modulus. Finite-group words (including commutators) admit positive-word replacements at the chosen modulus; shortest-state BFS gives the stated constructive bound. Closing still supplies only modular scalar counts, not every exact integer target.

## 5. Controls

Exact homogeneous replay for exceptional prime words and their p² lifts:
```js
const I=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));
const mod=(x,p)=>(x%p+p)%p;
const mm=(a,b,p)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,x,i)=>mod(s+x*b[i][j],p),0)));
function pw(a,n,p){let b=I(4);while(n){if(n%2)b=mm(b,a,p);a=mm(a,a,p);n=Math.floor(n/2)}return b}
const F=(a,p)=>[[-a*a-1,-a,1,0],[-2*a+2,0,0,0],[-a,1,0,-2],[0,0,0,1]].map(r=>r.map(x=>mod(x,p)));
for(const p of [3,5,7,11,43,79,761]){
 const w=p===5?[3,3,3,5]:p===761?[3,3,5,3,3,5,5,5]:[5];
 const P=p*p,G=w.reduce((g,a)=>mm(F(a,P),g,P),I(4));
 const T=pw(G,p*p-1,P),U=pw(T,p,P),v=T.slice(0,3).map(r=>r[3]%p);
 for(let i=0;i<3;i++){for(let j=0;j<3;j++)if(U[i][j]!==+(i===j))throw Error("linear");if(U[i][3]!==p*v[i])throw Error("translation")}
 console.log(p,v,U.slice(0,3).map(r=>r[3]));
}
```
BFS over the signed affine state action directly reached every state for the following 22 moduli, with the last reported column being maximum distance from signed zero (a formal coordinate control, not a literal zero-sized tournament):
```
[[3,54,10],[5,250,13],[7,686,14],[9,1458,16],[11,2662,16],[13,4394,17],[15,6750,19],[17,9826,18],[19,13718,19],[21,18522,19],[25,31250,20],[27,39366,21],[33,71874,22],[35,85750,22],[39,118638,22],[45,182250,23],[49,235298,24],[51,265302,24],[55,332750,24],[63,500094,25],[75,843750,25],[81,1062882,26]]
```
Total transition checks 7655048. BFS is independent of the CRT proof; it checks finite exact residue reachability, not target height. The source theorem supplies the physical operations and actual unit seed. 

## Archive dictionary and peer extension
* [March opus S200](https://github.com/eliottcassidy2000/math/commit/9a9cdc0d77515fc031b9f64d899375d018c8036b): Z/2 two-sheeted monodromy and Buffon orientation. The sign sheet here is not quotiented away when inverses become positive words; every local translation lies on the fixed sheet.
* [June Klein S53](https://github.com/eliottcassidy2000/math/commit/10d4a82ddd9bf27b3a5cda5a5146b7ed468fd4da): covering-min Farey rung searches miss known structured beaters. The two exceptional-prime words likewise require different shapes, while the all-depth theorem uses group structure rather than a no-hit heuristic.
* [July boxeph S14](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4): chain-coarsened B5 cuts the Bonferroni degree; a local chain is not a global independence claim. Our composition-factor separation is a rigorous alternative to multiplying marginal cover counts, making CRT compatible at actual named coordinates.
* [Euclid S5994](https://github.com/eliottcassidy2000/each-problem/commit/765323cc9f90dfe7fd94bab324a8ba16120a741d): freely varying Euler seam exponents requires retaining an actual order mark. Here p=761's repeated root is handled by an alternative order word, and local residue orders are then glued through a simple-group register. The link is a finite-group method, not an implication about Fermat primes.

Status: full modular state control for every odd modulus is proved in the initialized grammar, with prime-power and CRT gluing. The main Chan–Pak problem still requires an ordinary-height bound or independent constructor.
